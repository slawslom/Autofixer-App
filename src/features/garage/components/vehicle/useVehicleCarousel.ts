import { useEffect, useState } from "react";
import { usePanGesture } from "react-native-gesture-handler";
import {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { spring } from "../../../../ui/theme";
import { CARD_GAP } from "./VehicleCard.styles";

export function useVehicleCarousel(
  selectedIndex: number,
  count: number,
  onSelect: (index: number) => void,
) {
  const [width, setWidth] = useState(0);
  const stride = width + CARD_GAP;
  const position = useSharedValue(0);
  const start = useSharedValue(0);
  const settledIndex = useSharedValue(selectedIndex);
  const dragging = useSharedValue(false);
  const trackStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() }],
  }));

  useEffect(() => {
    cancelAnimation(position);
    position.set(-selectedIndex * stride);
    settledIndex.set(selectedIndex);
  }, [position, selectedIndex, settledIndex, stride]);

  function snapTo(index: number, velocity = 0) {
    "worklet";
    position.set(
      withSpring(-index * stride, { ...spring, velocity }, (finished) => {
        if (finished && settledIndex.get() !== index) {
          settledIndex.set(index);
          // Selection and its haptic commit together, never for a cancelled preview.
          scheduleOnRN(onSelect, index);
        }
      }),
    );
  }

  const pan = usePanGesture({
    enabled: width > 0 && count > 1,
    activeOffsetX: [-14, 14],
    failOffsetY: [-12, 12],
    maxPointers: 1,
    onActivate: () => {
      "worklet";
      cancelAnimation(position);
      start.set(position.get());
      dragging.set(true);
    },
    onUpdate: (event) => {
      "worklet";
      const raw = start.get() + event.translationX;
      const end = -(count - 1) * stride;
      position.set(
        raw > 0 ? raw * 0.18 : raw < end ? end + (raw - end) * 0.18 : raw,
      );
    },
    onDeactivate: (event) => {
      "worklet";
      dragging.set(false);
      const projected = position.get() + event.velocityX * 0.16;
      const next = event.canceled
        ? settledIndex.get()
        : Math.max(0, Math.min(count - 1, Math.round(-projected / stride)));
      snapTo(next, event.canceled ? 0 : event.velocityX);
    },
    onFinalize: (event) => {
      "worklet";
      if (event.canceled && dragging.get()) {
        dragging.set(false);
        snapTo(settledIndex.get());
      }
    },
  });

  return { width, setWidth, trackStyle, pan, snapTo };
}
