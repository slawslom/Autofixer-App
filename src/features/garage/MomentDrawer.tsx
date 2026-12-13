import { useCallback } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  GestureDetector,
  GestureHandlerRootView,
  usePanGesture,
} from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  FadeInDown,
  interpolate,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { Tip, Vehicle } from "./model";
import { carImages } from "./VehicleCard";
import { MileageChart } from "./MileageChart";
import { feedback } from "../../ui/feedback";
import { Icon } from "../../ui/Icon";
import { colors, fonts, spring } from "../../ui/theme";

export function MomentDrawer({
  vehicle,
  tip,
  onDismiss,
}: {
  vehicle: Vehicle;
  tip?: Tip;
  onDismiss: () => void;
}) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const sheetHeight = Math.min(height * 0.9, 760);
  const translation = useSharedValue(height);
  const closing = useSharedValue(false);
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translation.get() }],
  }));
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translation.get(),
      [0, sheetHeight],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const close = useCallback(() => {
    if (closing.get()) return;
    closing.set(true);
    feedback("close");
    translation.set(
      withTiming(
        height,
        { duration: 240, reduceMotion: ReduceMotion.System },
        (finished) => {
          if (finished) scheduleOnRN(onDismiss);
        },
      ),
    );
  }, [closing, height, onDismiss, translation]);

  const pan = usePanGesture({
    activeOffsetY: [-12, 12],
    failOffsetX: [-25, 25],
    maxPointers: 1,
    onUpdate: (event) => {
      "worklet";
      if (!closing.get()) translation.set(Math.max(-12, event.translationY));
    },
    onDeactivate: (event) => {
      "worklet";
      if (closing.get()) return;
      if (
        !event.canceled &&
        (event.translationY > 100 || event.velocityY > 850)
      )
        scheduleOnRN(close);
      else translation.set(withSpring(0, spring));
    },
  });
  const enter = (delay: number) =>
    FadeInDown.duration(260).delay(delay).reduceMotion(ReduceMotion.System);

  return (
    <Modal
      transparent
      animationType="none"
      visible
      onRequestClose={close}
      statusBarTranslucent
      navigationBarTranslucent
      hardwareAccelerated
      onShow={() => {
        translation.set(
          withSpring(0, { ...spring, reduceMotion: ReduceMotion.System }),
        );
        feedback("open");
      }}
    >
      <GestureHandlerRootView style={styles.overlay}>
        <Animated.View
          style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zamknij Moment dla auta"
            style={StyleSheet.absoluteFill}
            onPress={close}
          />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          style={[
            styles.sheet,
            { height: sheetHeight, paddingBottom: Math.max(insets.bottom, 14) },
            sheetStyle,
          ]}
        >
          <GestureDetector gesture={pan}>
            <View collapsable={false} style={styles.draggable}>
              <View style={styles.handle} />
              <View style={styles.header}>
                <View style={styles.headingBlock}>
                  <Text accessibilityRole="header" style={styles.title}>
                    Moment dla auta
                  </Text>
                  <Text style={styles.subtitle}>
                    {vehicle.name} · Chwila dla Was.
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Zamknij drawer"
                  onPress={close}
                  style={({ pressed }) => [
                    styles.close,
                    pressed && { opacity: 0.5 },
                  ]}
                >
                  <Icon name="close" size={20} />
                </Pressable>
              </View>
            </View>
          </GestureDetector>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
            bounces={false}
          >
            <Animated.View entering={enter(80)} style={styles.tip}>
              <View style={styles.tipEyebrow}>
                <Icon name="spark" size={15} color={colors.blue} />
                <Text style={styles.eyebrow}>
                  {tip?.eyebrow ?? "CHWILA DLA CIEBIE"}
                </Text>
              </View>
              <Text style={styles.tipTitle}>
                {tip?.title ?? "Spokojnej drogi."}
              </Text>
              <Text style={styles.tipBody}>
                {tip?.body ??
                  "Dobry moment na krótką przerwę przed kolejną trasą."}
              </Text>
            </Animated.View>
            <Animated.View entering={enter(130)} style={styles.illustration}>
              <View style={styles.sun} />
              <View style={styles.road} />
              <Text style={styles.artLabel}>
                MNIEJ ZMARTWIEŃ. WIĘCEJ DROGI.
              </Text>
              <Image
                source={
                  vehicle.artwork === "sand" ? carImages.sand : carImages.blue
                }
                style={styles.car}
                resizeMode="contain"
                accessibilityLabel="Ilustracja samochodu na spokojnej trasie"
              />
              <View style={styles.roadDash} />
            </Animated.View>
            <Animated.View entering={enter(180)}>
              <MileageChart history={vehicle.history} />
            </Animated.View>
            <Animated.View entering={enter(230)}>
              <Text style={styles.footer}>
                Drobne nawyki. Długie, dobre trasy.
              </Text>
            </Animated.View>
          </ScrollView>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}
const styles = StyleSheet.create({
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
  draggable: { paddingTop: 10, paddingHorizontal: 24, paddingBottom: 20 },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#CDD0D0",
    alignSelf: "center",
    marginBottom: 22,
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
    fontSize: 11,
    color: colors.muted,
    marginTop: 5,
  },
  close: {
    flexShrink: 0,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAEAE5",
    borderRadius: 22,
  },
  content: { paddingHorizontal: 24, gap: 16, paddingBottom: 12 },
  tip: { paddingTop: 5 },
  tipEyebrow: { flexDirection: "row", alignItems: "center", gap: 7 },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: colors.blue,
    letterSpacing: 1.4,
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
    color: "#6A7179",
    fontSize: 12,
    lineHeight: 21,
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
  artLabel: {
    position: "absolute",
    top: 15,
    left: 18,
    fontFamily: fonts.bold,
    fontSize: 7,
    letterSpacing: 1.3,
    color: "#75806C",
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
    fontSize: 10,
    color: "#8D938E",
    paddingTop: 2,
  },
});
