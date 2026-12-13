import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { type Vehicle, formatNumber } from "./model";
import { colors, fonts, spring } from "../../ui/theme";

export const carImages = {
  blue: require("../../../assets/car-blue.png"),
  sand: require("../../../assets/car-sand.png"),
};

export function VehicleCard({
  vehicle,
  vehicles,
  selectedIndex,
  onSelect,
}: {
  vehicle: Vehicle;
  vehicles: Vehicle[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const translation = useSharedValue(0);
  const changing = useSharedValue(false);
  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translation.get() }],
    opacity: 1 - Math.min(Math.abs(translation.get()) / 700, 0.4),
  }));

  function commitSelection(index: number) {
    onSelect(index);
    translation.set(
      withSpring(0, { ...spring, reduceMotion: ReduceMotion.System }),
    );
    changing.set(false);
  }

  const pan = usePanGesture({
    activeOffsetX: [-18, 18],
    failOffsetY: [-12, 12],
    maxPointers: 1,
    onUpdate: (event) => {
      "worklet";
      if (changing.get()) return;
      const atEdge =
        (selectedIndex === 0 && event.translationX > 0) ||
        (selectedIndex === vehicles.length - 1 && event.translationX < 0);
      translation.set(event.translationX * (atEdge ? 0.18 : 0.65));
    },
    onDeactivate: (event) => {
      "worklet";
      if (changing.get()) return;
      const direction = event.translationX < 0 ? 1 : -1;
      const next = selectedIndex + direction;
      if (
        !event.canceled &&
        (Math.abs(event.translationX) > 65 ||
          Math.abs(event.velocityX) > 650) &&
        next >= 0 &&
        next < vehicles.length
      ) {
        changing.set(true);
        translation.set(
          withTiming(
            -direction * 70,
            { duration: 100, reduceMotion: ReduceMotion.System },
            (finished) => {
              if (finished) scheduleOnRN(commitSelection, next);
            },
          ),
        );
      } else translation.set(withSpring(0, spring));
    },
  });

  return (
    <View>
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[
            styles.card,
            vehicle.artwork === "sand" && styles.sand,
            cardStyle,
          ]}
          accessibilityLabel={`${vehicle.name}, ${vehicle.edition}, przebieg ${formatNumber(vehicle.mileage)} kilometrów`}
        >
          <View style={styles.top}>
            <View style={styles.nameBlock}>
              <Text style={styles.nickname}>
                {vehicle.nickname.toUpperCase()}
              </Text>
              <Text style={styles.name}>{vehicle.name}</Text>
              <Text style={styles.edition}>{vehicle.edition}</Text>
            </View>
            <View style={styles.plate}>
              <View style={styles.plateBlue} />
              <Text style={styles.plateText}>{vehicle.plate}</Text>
            </View>
          </View>
          <Text style={styles.watermark}>
            {vehicle.name.split(" ").slice(-1)[0]?.toUpperCase()}
          </Text>
          <Image
            source={
              vehicle.artwork === "sand" ? carImages.sand : carImages.blue
            }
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
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(vehicles.length).padStart(2, "0")}
            </Text>
          </View>
        </Animated.View>
      </GestureDetector>
      <View style={styles.selector}>
        <View style={styles.dots}>
          {vehicles.map((item, index) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`Wybierz ${item.name}`}
              accessibilityState={{ selected: selectedIndex === index }}
              onPress={() => {
                if (!changing.get()) onSelect(index);
              }}
              style={styles.dotTouch}
            >
              <View
                style={[
                  styles.dot,
                  selectedIndex === index && styles.dotActive,
                ]}
              />
            </Pressable>
          ))}
        </View>
        <Text style={styles.hint}>Przesuń, żeby zmienić auto ↔</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#E8EDF5",
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 239,
  },
  sand: { backgroundColor: "#EBE7DE" },
  top: {
    padding: 21,
    paddingBottom: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    zIndex: 1,
  },
  nickname: {
    fontFamily: fonts.bold,
    fontSize: 9,
    letterSpacing: 1.8,
    color: "#667382",
    marginBottom: 4,
  },
  nameBlock: { flex: 1 },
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
  plateBlue: { width: 5, backgroundColor: colors.blue, alignSelf: "stretch" },
  plateText: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: "#505C68",
    paddingHorizontal: 7,
    paddingVertical: 5,
    letterSpacing: 0.5,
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
  mileage: { fontSize: 12, fontFamily: fonts.bold, color: "#3E4F61" },
  unit: { fontFamily: fonts.medium, color: "#74808E", fontSize: 10 },
  number: {
    marginLeft: "auto",
    fontSize: 10,
    fontFamily: fonts.semibold,
    letterSpacing: 1,
    color: "#718093",
  },
  selector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dots: { flexDirection: "row" },
  dotTouch: {
    minWidth: 30,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: { width: 6, height: 6, borderRadius: 4, backgroundColor: "#CED1D5" },
  dotActive: { backgroundColor: colors.blue, width: 20 },
  hint: { fontFamily: fonts.medium, fontSize: 10, color: colors.muted },
});
