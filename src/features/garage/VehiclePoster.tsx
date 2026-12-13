import { Image, StyleSheet, Text, View } from "react-native";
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
  return (
    <View
      style={[styles.card, vehicle.artwork === "sand" && styles.sand]}
      accessible
      accessibilityLabel={`${vehicle.name}, ${vehicle.edition}, przebieg ${formatNumber(vehicle.mileage)} kilometrów`}
    >
      <View style={styles.top}>
        <View style={styles.nameBlock}>
          <Text style={styles.nickname}>{vehicle.nickname.toUpperCase()}</Text>
          <Text style={styles.name}>{vehicle.name}</Text>
          <Text style={styles.edition}>{vehicle.edition}</Text>
        </View>
        <View style={styles.plate}>
          <View style={styles.plateBand} />
          <Text style={styles.plateText}>{vehicle.plate}</Text>
        </View>
      </View>
      <Text style={styles.watermark}>
        {vehicle.name.split(" ").slice(-1)[0]?.toUpperCase()}
      </Text>
      <Image
        source={vehicle.artwork === "sand" ? carImages.sand : carImages.blue}
        style={styles.car}
        resizeMode="contain"
        accessible={false}
      />
      <View style={styles.footer}>
        <View style={styles.mileageDot} />
        <Text style={styles.mileage}>
          {formatNumber(vehicle.mileage)}{" "}
          <Text style={styles.unit}>km przebiegu</Text>
        </Text>
        <Text style={styles.number}>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#E9EDF1",
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 239,
  },
  sand: { backgroundColor: "#EDE7DD" },
  top: {
    padding: 21,
    paddingBottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    zIndex: 1,
  },
  nameBlock: { flex: 1 },
  nickname: {
    fontFamily: fonts.bold,
    fontSize: 9,
    letterSpacing: 1.8,
    color: "#667382",
    marginBottom: 4,
  },
  name: {
    fontFamily: fonts.extra,
    color: colors.ink,
    fontSize: 23,
    letterSpacing: -1,
  },
  edition: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: "#67717E",
    marginTop: 3,
    fontVariant: ["tabular-nums"],
  },
  plate: {
    flexShrink: 0,
    flexDirection: "row",
    backgroundColor: "#FFFFFFC9",
    borderRadius: 5,
    alignItems: "center",
    overflow: "hidden",
    marginTop: 2,
  },
  plateBand: { width: 5, backgroundColor: "#3458B8", alignSelf: "stretch" },
  plateText: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: "#505C68",
    paddingHorizontal: 7,
    paddingVertical: 5,
    letterSpacing: 0.5,
    fontVariant: ["tabular-nums"],
  },
  watermark: {
    position: "absolute",
    top: 84,
    left: 16,
    right: 0,
    fontFamily: fonts.extra,
    fontSize: 78,
    letterSpacing: -5,
    color: "#FFFFFF70",
    textAlign: "center",
  },
  car: { height: 139, width: "103%", marginTop: -4, marginLeft: "-1.5%" },
  footer: {
    paddingHorizontal: 22,
    paddingBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  mileageDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#637489",
  },
  mileage: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: "#3E4F61",
    fontVariant: ["tabular-nums"],
  },
  unit: { fontFamily: fonts.medium, color: "#74808E", fontSize: 10 },
  number: {
    marginLeft: "auto",
    fontSize: 10,
    fontFamily: fonts.semibold,
    letterSpacing: 1,
    color: "#718093",
    fontVariant: ["tabular-nums"],
  },
});
