import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, { type SharedValue } from "react-native-reanimated";
import { useDrawerReveal } from "./useDrawerReveal";

export function DrawerReveal({
  progress,
  stage,
  children,
  style,
}: {
  progress: SharedValue<number>;
  stage: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const revealStyle = useDrawerReveal(progress, stage);
  return <Animated.View style={[style, revealStyle]}>{children}</Animated.View>;
}
