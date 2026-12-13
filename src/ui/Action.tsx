import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Icon } from "./Icon";
import { colors, fonts } from "./theme";

export function Action({
  label,
  onPress,
  secondary = false,
  icon = "check",
  style,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  icon?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.label, secondary && { color: colors.accentStrong }]}>
        {label}
      </Text>
      <Icon
        name={icon}
        size={19}
        color={secondary ? colors.accentStrong : colors.surface}
      />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    borderRadius: 16,
    backgroundColor: colors.accentStrong,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  secondary: { backgroundColor: colors.accentLight },
  label: {
    flexShrink: 1,
    textAlign: "center",
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.surface,
  },
  pressed: { opacity: 0.78, transform: [{ scale: 0.98 }] },
});
