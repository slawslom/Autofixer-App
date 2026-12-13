import { getCardStyle, getTrackStyle, styles } from "./VehicleCard.styles";
import { useVehicleCarousel } from "./useVehicleCarousel";
import { Pressable, Text, useWindowDimensions, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import type { Vehicle } from "../../domain/model";
import { VehiclePoster } from "./VehiclePoster";

export function VehicleCard({
  vehicles,
  selectedIndex,
  onSelect,
}: {
  vehicles: Vehicle[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const { fontScale } = useWindowDimensions();
  const count = vehicles.length;
  const { width, setWidth, trackStyle, pan, snapTo } = useVehicleCarousel(
    selectedIndex,
    count,
    onSelect,
  );

  return (
    <View>
      <GestureDetector gesture={pan}>
        <View
          style={styles.viewport}
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        >
          {width > 0 && (
            <Animated.View
              style={[styles.track, getTrackStyle(count, width), trackStyle]}
            >
              {vehicles.map((vehicle, index) => (
                <View
                  key={vehicle.id}
                  style={getCardStyle(width)}
                  accessibilityElementsHidden={index !== selectedIndex}
                  importantForAccessibility={
                    index === selectedIndex ? "auto" : "no-hide-descendants"
                  }
                >
                  <VehiclePoster
                    vehicle={vehicle}
                    index={index}
                    count={count}
                  />
                </View>
              ))}
            </Animated.View>
          )}
        </View>
      </GestureDetector>
      <View
        style={[styles.selector, fontScale > 1.3 && styles.selectorStacked]}
      >
        <View style={styles.dots}>
          {vehicles.map((vehicle, index) => (
            <Pressable
              key={vehicle.id}
              accessibilityRole="button"
              accessibilityLabel={`Wybierz ${vehicle.name}`}
              accessibilityState={{ selected: selectedIndex === index }}
              onPress={() => snapTo(index)}
              style={({ pressed }) => [
                styles.dotTouch,
                pressed && styles.pressed,
              ]}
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
        <Text style={[styles.hint, fontScale > 1.3 && styles.hintStacked]}>
          Zmień auto: przesuń lub dotknij kropki
        </Text>
      </View>
    </View>
  );
}
