import {
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { type Vehicle, formatNumber } from "./model";
import { carImages } from "./artwork";
import { colors, fonts } from "../../ui/theme";

export function VehiclePoster({
  vehicle,
  index,
  count,
}: {
  vehicle: Vehicle;
  index: number;
  count: number;
}) {
  const { height, fontScale } = useWindowDimensions();
  const largeText = fontScale > 1.3;
  return (
    <View
      style={[styles.card, vehicle.artwork === "sand" && styles.sand]}
      accessible
      accessibilityLabel={`${vehicle.name}, ${vehicle.edition}, ${vehicle.plate}, przebieg ${formatNumber(vehicle.mileage)} kilometrów`}
    >
      <View style={[styles.top, largeText && styles.stacked]}>
        <View style={[styles.nameBlock, largeText && styles.fullWidth]}>
          <Text style={styles.name}>{vehicle.name}</Text>
          <Text style={styles.edition}>{vehicle.edition}</Text>
        </View>
        <Text style={styles.plate}>{vehicle.plate}</Text>
      </View>
      <Image
        source={vehicle.artwork === "sand" ? carImages.sand : carImages.blue}
        style={[styles.car, { height: height < 760 ? 80 : 112 }]}
        resizeMode="contain"
        accessible={false}
      />
      <View style={styles.footer}>
        <Text style={styles.mileage}>
          {formatNumber(vehicle.mileage)}{" "}
          <Text style={styles.unit}>km przebiegu</Text>
        </Text>
        <Text style={styles.number}>
          {index + 1} / {count}
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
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
