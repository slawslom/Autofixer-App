import { StyleSheet, type TextStyle } from "react-native";
import { colors, fonts } from "../../../../ui/theme";

export function getMonthStyle(count: number): TextStyle {
  return { width: `${100 / count}%` };
}

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.muted,
  },
  period: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
    fontVariant: ["tabular-nums"],
  },
  total: {
    fontFamily: fonts.extra,
    fontSize: 27,
    letterSpacing: -1,
    color: colors.ink,
    marginTop: 5,
    fontVariant: ["tabular-nums"],
  },
  unit: {
    fontFamily: fonts.medium,
    fontSize: 14,
    letterSpacing: 0,
    color: colors.muted,
  },
  months: { flexDirection: "row" },
  values: { flexDirection: "row", marginTop: 16, marginBottom: 4 },
  value: {
    flex: 1,
    textAlign: "center",
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
  },
  details: { marginTop: 12, gap: 8 },
  detail: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
  },
  month: {
    textAlign: "center",
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
  },
});
