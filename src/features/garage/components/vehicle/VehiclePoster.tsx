import { styles } from "./VehiclePoster.styles";
import { Image, Text, useWindowDimensions, View } from "react-native";
import { type Vehicle, formatNumber } from "../../domain/model";
import { carImages } from "../../data/artwork";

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
        style={[
          styles.car,
          height < 760 ? styles.carCompact : styles.carRegular,
        ]}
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
