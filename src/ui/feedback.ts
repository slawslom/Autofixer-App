import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

type Feedback = "selection" | "threshold" | "open" | "close" | "success";
export function feedback(kind: Feedback) {
  const action =
    Platform.OS === "android"
      ? Haptics.performAndroidHapticsAsync(
          {
            selection: Haptics.AndroidHaptics.Segment_Tick,
            threshold: Haptics.AndroidHaptics.Segment_Frequent_Tick,
            open: Haptics.AndroidHaptics.Gesture_Start,
            close: Haptics.AndroidHaptics.Gesture_End,
            success: Haptics.AndroidHaptics.Confirm,
          }[kind],
        )
      : kind === "success"
        ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        : kind === "selection" || kind === "threshold"
          ? Haptics.selectionAsync()
          : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  // Unsupported hardware (including emulators) must never interrupt the interaction.
  void action.catch(() => {});
}
