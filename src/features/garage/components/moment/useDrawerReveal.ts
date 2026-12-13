import {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";

export function useDrawerReveal(progress: SharedValue<number>, stage: number) {
  return useAnimatedStyle(() => {
    const reveal = interpolate(
      progress.get(),
      [stage * 0.12, stage * 0.12 + 0.55],
      [0, 1],
      Extrapolation.CLAMP,
    );
    return { opacity: reveal, transform: [{ translateY: (1 - reveal) * 14 }] };
  });
}
