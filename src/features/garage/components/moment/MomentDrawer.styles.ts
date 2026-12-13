import { StyleSheet } from "react-native";
import type { EdgeInsets } from "react-native-safe-area-context";
import { colors, fonts } from "../../../../ui/theme";

export function getLayoutStyles(insets: EdgeInsets, sheetHeight: number) {
  return {
    overlay: { paddingLeft: insets.left, paddingRight: insets.right },
    sheet: { height: sheetHeight, paddingBottom: Math.max(insets.bottom, 14) },
  };
}

export const styles = StyleSheet.create({
  fill: StyleSheet.absoluteFill,
  pressed: { opacity: 0.5 },
  overlay: { flex: 1, justifyContent: "flex-end" },
  backdrop: { backgroundColor: "#14213280" },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: "hidden",
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  draggable: { paddingTop: 10, paddingHorizontal: 20, paddingBottom: 16 },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#CDD0D0",
    alignSelf: "center",
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  headingBlock: { flex: 1 },
  title: {
    fontFamily: fonts.extra,
    color: colors.ink,
    fontSize: 24,
    letterSpacing: -1,
  },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.muted,
    marginTop: 5,
  },
  close: {
    flexShrink: 0,
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAEAE5",
    borderRadius: 24,
  },
  content: { paddingHorizontal: 20, gap: 20, paddingBottom: 20 },
  tip: { paddingTop: 5 },
  tipEyebrow: { flexDirection: "row", alignItems: "center", gap: 8 },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.accentStrong,
    letterSpacing: 1.4,
    flexShrink: 1,
  },
  tipTitle: {
    fontFamily: fonts.extra,
    color: colors.ink,
    fontSize: 25,
    letterSpacing: -0.8,
    marginTop: 10,
  },
  tipBody: {
    fontFamily: fonts.regular,
    color: colors.muted,
    fontSize: 16,
    lineHeight: 25,
    marginTop: 9,
  },
  illustration: {
    height: 142,
    backgroundColor: "#E8ECDD",
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "center",
  },
  sun: {
    width: 73,
    height: 73,
    backgroundColor: "#F6D99A",
    borderRadius: 40,
    position: "absolute",
    top: 17,
    right: 34,
  },
  road: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: "#D5DDCB",
  },
  car: { width: "89%", alignSelf: "center", height: 118, marginTop: 12 },
  roadDash: {
    position: "absolute",
    bottom: 11,
    width: 38,
    height: 2,
    backgroundColor: "#EFF2E9",
    alignSelf: "center",
  },
  footer: {
    textAlign: "center",
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.muted,
    paddingTop: 2,
  },
});
