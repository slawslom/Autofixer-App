import { StyleSheet } from "react-native";
import { colors, fonts } from "../../../../ui/theme";

export const styles = StyleSheet.create({
  carCompact: { height: 80 },
  carRegular: { height: 112 },
  card: {
    flex: 1,
    backgroundColor: colors.vehicleBlue,
    borderRadius: 20,
    overflow: "hidden",
    paddingVertical: 12,
  },
  sand: { backgroundColor: colors.vehicleSand },
  top: {
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  stacked: { flexDirection: "column" },
  nameBlock: { flex: 1 },
  fullWidth: { flex: 0, width: "100%" },
  name: {
    fontFamily: fonts.extra,
    color: colors.ink,
    fontSize: 20,
    letterSpacing: -0.5,
  },
  edition: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.onVehicle,
    marginTop: 2,
    fontVariant: ["tabular-nums"],
  },
  plate: {
    flexShrink: 0,
    fontFamily: fonts.bold,
    fontSize: 12,
    color: colors.onVehicle,
    paddingTop: 4,
    fontVariant: ["tabular-nums"],
  },
  car: { width: "100%", marginVertical: 4 },
  footer: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: 12,
    rowGap: 4,
  },
  mileage: {
    flexShrink: 1,
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
  },
  unit: { fontFamily: fonts.medium, color: colors.onVehicle, fontSize: 13 },
  number: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.onVehicle,
    fontVariant: ["tabular-nums"],
  },
});
