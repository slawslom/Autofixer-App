import { StyleSheet } from "react-native";
import { colors, fonts } from "../theme";

export const styles = StyleSheet.create({
  secondaryLabel: { color: colors.accentStrong },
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
