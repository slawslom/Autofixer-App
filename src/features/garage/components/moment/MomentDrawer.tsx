import { getLayoutStyles, styles } from "./MomentDrawer.styles";
import { DrawerReveal } from "./DrawerReveal";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { Tip, Vehicle } from "../../domain/model";
import { carImages } from "../../data/artwork";
import { MileageChart } from "./MileageChart";
import { useMomentMotion } from "./useMomentMotion";
import { Icon } from "../../../../ui/components/Icon";
import { colors } from "../../../../ui/theme";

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
  const sheetHeight = Math.min(height * 0.9, height - insets.top - 12, 760);
  const layoutStyles = getLayoutStyles(insets, sheetHeight);
  const {
    close,
    closeFromSystem,
    show,
    pan,
    sheetStyle,
    backdropStyle,
    contentProgress,
  } = useMomentMotion(height, sheetHeight, onDismiss);

  return (
    <Modal
      transparent
      animationType="none"
      visible
      onRequestClose={closeFromSystem}
      statusBarTranslucent
      navigationBarTranslucent
      hardwareAccelerated
      onShow={show}
    >
      <GestureHandlerRootView style={[styles.overlay, layoutStyles.overlay]}>
        <Animated.View style={[styles.fill, styles.backdrop, backdropStyle]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zamknij Moment dla auta"
            style={styles.fill}
            onPress={() => close()}
          />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          style={[styles.sheet, layoutStyles.sheet, sheetStyle]}
        >
          <GestureDetector gesture={pan}>
            <View collapsable={false} style={styles.draggable}>
              <View style={styles.handle} />
              <View style={styles.header}>
                <View style={styles.headingBlock}>
                  <Text accessibilityRole="header" style={styles.title}>
                    Moment dla auta
                  </Text>
                  <Text style={styles.subtitle}>{vehicle.name}</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Zamknij Moment dla auta"
                  onPress={() => close()}
                  style={({ pressed }) => [
                    styles.close,
                    pressed && styles.pressed,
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
            <DrawerReveal
              progress={contentProgress}
              stage={0}
              style={styles.tip}
            >
              <View style={styles.tipEyebrow}>
                <Icon name="spark" size={15} color={colors.accent} />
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
            </DrawerReveal>
            <DrawerReveal
              progress={contentProgress}
              stage={1}
              style={styles.illustration}
            >
              <View style={styles.sun} />
              <View style={styles.road} />
              <Image
                source={
                  vehicle.artwork === "sand" ? carImages.sand : carImages.blue
                }
                style={styles.car}
                resizeMode="contain"
                accessibilityLabel={`Ilustracja ${vehicle.name} na spokojnej trasie`}
              />
              <View style={styles.roadDash} />
            </DrawerReveal>
            <DrawerReveal progress={contentProgress} stage={2}>
              <MileageChart
                history={vehicle.history}
                progress={contentProgress}
              />
            </DrawerReveal>
            <DrawerReveal progress={contentProgress} stage={3}>
              <Text style={styles.footer}>
                Drobne nawyki. Długie, dobre trasy.
              </Text>
            </DrawerReveal>
          </ScrollView>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}
