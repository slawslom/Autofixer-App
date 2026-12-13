import { useCallback, useEffect, useRef } from "react";
import { usePanGesture } from "react-native-gesture-handler";
import {
  cancelAnimation,
  Easing,
  Extrapolation,
  interpolate,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { feedback } from "../../../../ui/feedback";
import { spring } from "../../../../ui/theme";

type DrawerPhase = "opening" | "open" | "dragging" | "interrupted" | "closing";
const DISMISS_DISTANCE = 112;

export function useMomentMotion(
  height: number,
  sheetHeight: number,
  onDismiss: () => void,
) {
  const shown = useRef(false);
  const closing = useRef(false);
  const lastThresholdGesture = useRef<number | undefined>(undefined);
  const interruptionExpiry = useRef<number | undefined>(undefined);
  const phase = useSharedValue<DrawerPhase>("opening");
  const translation = useSharedValue(height);
  const dragStart = useSharedValue(0);
  const thresholdFired = useSharedValue(false);
  const gestureId = useSharedValue(0);
  const interruptedGestureId = useSharedValue<number | undefined>(undefined);
  const contentProgress = useSharedValue(0);
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translation.get() }],
  }));
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translation.get(),
      [0, sheetHeight],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const close = useCallback(
    (releasedGestureId?: number) => {
      // Synchronous RN guard also covers repeated Back / close-button events in one frame.
      if (closing.current) return;
      closing.current = true;
      const currentPhase = phase.get();
      const closingGesture =
        releasedGestureId ??
        (currentPhase === "dragging" ||
        currentPhase === "closing" ||
        currentPhase === "interrupted"
          ? gestureId.get()
          : undefined);
      phase.set("closing");
      if (
        closingGesture === undefined ||
        lastThresholdGesture.current !== closingGesture
      )
        feedback("close");
      cancelAnimation(contentProgress);
      contentProgress.set(
        withTiming(0, { duration: 140, reduceMotion: ReduceMotion.System }),
      );
      translation.set(
        withTiming(
          height,
          {
            duration: 220,
            easing: Easing.in(Easing.cubic),
            reduceMotion: ReduceMotion.System,
          },
          (finished) => {
            if (finished) scheduleOnRN(onDismiss);
          },
        ),
      );
    },
    [contentProgress, gestureId, height, onDismiss, phase, translation],
  );

  function notifyThreshold(id: number) {
    // Drop a queued threshold if Back/close won the race on the RN thread.
    if (
      closing.current ||
      gestureId.get() !== id ||
      lastThresholdGesture.current === id
    )
      return;
    lastThresholdGesture.current = id;
    feedback("threshold");
  }

  function closeFromSystem() {
    // Native Back may cancel the pan first. Keep its identity even when reduced
    // motion finishes the return spring before onRequestClose reaches RN.
    close(interruptedGestureId.get());
  }

  function expireInterruption(id: number) {
    if (closing.current) return;
    if (interruptionExpiry.current !== undefined)
      cancelAnimationFrame(interruptionExpiry.current);
    // Let the native Back event following cancellation reach RN, including with
    // reduced motion, then stop associating future Back presses with this drag.
    interruptionExpiry.current = requestAnimationFrame(() => {
      interruptionExpiry.current = undefined;
      if (interruptedGestureId.get() === id)
        interruptedGestureId.set(undefined);
    });
  }

  function finishReturn(finished?: boolean) {
    "worklet";
    if (
      !finished ||
      (phase.get() !== "opening" && phase.get() !== "interrupted")
    )
      return;
    phase.set("open");
    const interruptedId = interruptedGestureId.get();
    if (interruptedId !== undefined)
      scheduleOnRN(expireInterruption, interruptedId);
  }

  function show() {
    if (shown.current || closing.current) return;
    shown.current = true;
    feedback("open");
    translation.set(
      withSpring(0, spring, (finished) => {
        if (finished && phase.get() === "opening") phase.set("open");
      }),
    );
    contentProgress.set(
      withDelay(
        60,
        withTiming(1, {
          duration: 650,
          easing: Easing.out(Easing.cubic),
          reduceMotion: ReduceMotion.System,
        }),
        ReduceMotion.System,
      ),
    );
  }

  const pan = usePanGesture({
    activeOffsetY: [-12, 12],
    failOffsetX: [-25, 25],
    maxPointers: 1,
    onActivate: () => {
      "worklet";
      if (phase.get() === "closing") return;
      cancelAnimation(translation);
      dragStart.set(translation.get());
      thresholdFired.set(false);
      gestureId.set(gestureId.get() + 1);
      interruptedGestureId.set(undefined);
      phase.set("dragging");
    },
    onUpdate: (event) => {
      "worklet";
      if (phase.get() !== "dragging") return;
      const next = Math.max(-8, dragStart.get() + event.translationY);
      translation.set(next);
      if (event.translationY >= DISMISS_DISTANCE && !thresholdFired.get()) {
        thresholdFired.set(true);
        // One threshold tick for the entire drag, even if the finger crosses back and forth.
        scheduleOnRN(notifyThreshold, gestureId.get());
      }
    },
    onDeactivate: (event) => {
      "worklet";
      if (phase.get() !== "dragging") return;
      if (
        !event.canceled &&
        (event.translationY >= DISMISS_DISTANCE ||
          (event.velocityY > 900 && event.translationY > 12))
      ) {
        phase.set("closing");
        scheduleOnRN(close, gestureId.get());
      } else {
        interruptedGestureId.set(event.canceled ? gestureId.get() : undefined);
        phase.set(event.canceled ? "interrupted" : "opening");
        translation.set(withSpring(0, spring, finishReturn));
      }
    },
    onFinalize: (event) => {
      "worklet";
      if (event.canceled && phase.get() === "dragging") {
        interruptedGestureId.set(gestureId.get());
        phase.set("interrupted");
        translation.set(withSpring(0, spring, finishReturn));
      }
    },
  });

  useEffect(
    () => () => {
      if (interruptionExpiry.current !== undefined)
        cancelAnimationFrame(interruptionExpiry.current);
      cancelAnimation(translation);
      cancelAnimation(contentProgress);
    },
    [contentProgress, translation],
  );

  return {
    close,
    closeFromSystem,
    show,
    pan,
    sheetStyle,
    backdropStyle,
    contentProgress,
  };
}
