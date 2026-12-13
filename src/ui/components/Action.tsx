import { styles } from "./Action.styles";
import { Pressable, Text, type StyleProp, type ViewStyle } from "react-native";
import { Icon, type IconName } from "./Icon";
import { colors } from "../theme";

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
  icon?: IconName;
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
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>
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
