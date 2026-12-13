import { StyleSheet } from "react-native";
import { colors, fonts } from "../../../../ui/theme";

export const styles = StyleSheet.create({
  doneIcon: { backgroundColor: colors.greenLight },
  pressed: { opacity: 0.5 },
  flex: { flex: 1 },
  stacked: { flexDirection: "column", alignItems: "stretch" },
  fullWidth: { flex: 0, width: "100%" },
  row: {
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowIcon: {
    width: 41,
    height: 41,
    borderRadius: 13,
    backgroundColor: "#EBECE9",
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
  doneTitle: { color: colors.muted, textDecorationLine: "line-through" },
  rowSubtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.muted,
    marginTop: 5,
    fontVariant: ["tabular-nums"],
  },
  rowAction: {
    minHeight: 48,
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: colors.control,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  pendingAction: { flexDirection: "row", alignItems: "center", gap: 12 },
  actionLabel: {
    flexShrink: 1,
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.ink,
  },
  undo: { fontSize: 14, fontFamily: fonts.bold, color: colors.accentStrong },
});
