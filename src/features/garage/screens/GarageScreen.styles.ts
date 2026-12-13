import { StyleSheet } from "react-native";
import type { EdgeInsets } from "react-native-safe-area-context";
import { colors, fonts } from "../../../ui/theme";

export function getLayoutStyles(insets: EdgeInsets, dockMoment: boolean) {
  return {
    screen: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
    scroll: { paddingBottom: dockMoment ? 20 : insets.bottom + 20 },
    bottom: { paddingBottom: insets.bottom + 8 },
  };
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: 20,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  brandRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    columnGap: 16,
    rowGap: 8,
    padding: 12,
    marginTop: 8,
    backgroundColor: colors.graphite,
    borderRadius: 16,
  },
  garageLabel: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.surface,
    flexShrink: 1,
  },
  intro: { paddingVertical: 14, gap: 4 },
  statusEyebrow: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.muted,
  },
  heading: {
    fontFamily: fonts.extra,
    fontSize: 24,
    color: colors.ink,
    letterSpacing: -0.7,
    fontVariant: ["tabular-nums"],
  },
  section: { marginTop: 24 },
  listTitle: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 17,
    fontVariant: ["tabular-nums"],
  },
  inlineMoment: { marginTop: 24 },
  bottom: {
    paddingTop: 8,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.background,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },
  momentButton: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.control,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
  },
  momentTitle: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.ink,
  },
  pressed: { opacity: 0.7 },
});
