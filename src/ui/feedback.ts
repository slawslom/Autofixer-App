import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

type Feedback = "selection" | "open" | "close" | "success";
export function feedback(kind: Feedback) {
  const action =
    Platform.OS === "android"
      ? Haptics.performAndroidHapticsAsync(
          {
            selection: Haptics.AndroidHaptics.Segment_Tick,
            open: Haptics.AndroidHaptics.Gesture_Start,
            close: Haptics.AndroidHaptics.Gesture_End,
            success: Haptics.AndroidHaptics.Confirm,
          }[kind],
        )
      : kind === "success"
        ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        : kind === "selection"
          ? Haptics.selectionAsync()
          : Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  // Unsupported hardware (including emulators) must never interrupt the interaction.
  void action.catch(() => {});
}
