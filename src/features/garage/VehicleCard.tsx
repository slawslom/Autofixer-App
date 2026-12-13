import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import type { Vehicle } from "./model";
import { VehiclePoster } from "./VehiclePoster";
import { colors, fonts, spring } from "../../ui/theme";

const CARD_GAP = 12;

export function VehicleCard({
  vehicles,
  selectedIndex,
  onSelect,
}: {
  vehicles: Vehicle[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const [width, setWidth] = useState(0);
  const stride = width + CARD_GAP;
  const count = vehicles.length;
  const position = useSharedValue(0);
  const start = useSharedValue(0);
  const settledIndex = useSharedValue(selectedIndex);
  const dragging = useSharedValue(false);
  const trackStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() }],
  }));

  useEffect(() => {
    cancelAnimation(position);
    position.set(-selectedIndex * stride);
    settledIndex.set(selectedIndex);
  }, [position, selectedIndex, settledIndex, stride]);

  function snapTo(index: number, velocity = 0) {
    "worklet";
    position.set(
      withSpring(-index * stride, { ...spring, velocity }, (finished) => {
        if (finished && settledIndex.get() !== index) {
          settledIndex.set(index);
          // Selection and its haptic commit together, never for a cancelled preview.
          scheduleOnRN(onSelect, index);
        }
      }),
    );
  }

  const pan = usePanGesture({
    enabled: width > 0 && count > 1,
    activeOffsetX: [-14, 14],
    failOffsetY: [-12, 12],
    maxPointers: 1,
    onActivate: () => {
      "worklet";
      cancelAnimation(position);
      start.set(position.get());
      dragging.set(true);
    },
    onUpdate: (event) => {
      "worklet";
      const raw = start.get() + event.translationX;
      const end = -(count - 1) * stride;
      position.set(
        raw > 0 ? raw * 0.18 : raw < end ? end + (raw - end) * 0.18 : raw,
      );
    },
    onDeactivate: (event) => {
      "worklet";
      dragging.set(false);
      const projected = position.get() + event.velocityX * 0.16;
      const next = event.canceled
        ? settledIndex.get()
        : Math.max(0, Math.min(count - 1, Math.round(-projected / stride)));
      snapTo(next, event.canceled ? 0 : event.velocityX);
    },
    onFinalize: (event) => {
      "worklet";
      if (event.canceled && dragging.get()) {
        dragging.set(false);
        snapTo(settledIndex.get());
      }
    },
  });

  return (
    <View>
      <GestureDetector gesture={pan}>
        <View
          style={styles.viewport}
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        >
          {width > 0 && (
            <Animated.View
              style={[
                styles.track,
                { width: count * stride - CARD_GAP },
                trackStyle,
              ]}
            >
              {vehicles.map((vehicle, index) => (
                <View
                  key={vehicle.id}
                  style={{ width }}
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
      <View style={styles.selector}>
        <View style={styles.dots}>
          {vehicles.map((vehicle, index) => (
            <Pressable
              key={vehicle.id}
              accessibilityRole="button"
              accessibilityLabel={`Wybierz ${vehicle.name}`}
              accessibilityState={{ selected: selectedIndex === index }}
              onPress={() => snapTo(index)}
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
  viewport: { minHeight: 239, overflow: "hidden", borderRadius: 24 },
  track: { flexDirection: "row", gap: CARD_GAP },
  selector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dots: { flexDirection: "row" },
  dotTouch: {
    minWidth: 48,
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  dot: { width: 6, height: 6, borderRadius: 4, backgroundColor: "#CED1D5" },
  dotActive: { backgroundColor: colors.accent, width: 20 },
  hint: {
    flex: 1,
    textAlign: "right",
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.muted,
  },
});
