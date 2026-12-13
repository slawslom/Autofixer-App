import { StyleSheet, type ViewStyle } from "react-native";
import { colors, fonts } from "../../../../ui/theme";

export const CARD_GAP = 12;

export function getCardStyle(width: number): ViewStyle {
  return { width };
}

export function getTrackStyle(count: number, width: number): ViewStyle {
  return { width: count * (width + CARD_GAP) - CARD_GAP };
}

export const styles = StyleSheet.create({
  pressed: { opacity: 0.5 },
  viewport: { overflow: "hidden", borderRadius: 20 },
  track: { flexDirection: "row", gap: CARD_GAP },
  selector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  dots: { flexDirection: "row", gap: 8 },
  selectorStacked: { flexDirection: "column", alignItems: "flex-start" },
  hintStacked: { flex: 0, textAlign: "left", paddingBottom: 8 },
  dotTouch: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 4,
    backgroundColor: colors.control,
  },
  dotActive: { backgroundColor: colors.accent, width: 20 },
  hint: {
    flex: 1,
    textAlign: "right",
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
  },
});
