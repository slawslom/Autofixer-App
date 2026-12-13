import { useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn, ReduceMotion } from "react-native-reanimated";
import { useGarage } from "./useGarage";
import { chooseTip, garage, type Tip } from "./model";
import { VehicleCard } from "./VehicleCard";
import { PriorityCard, TaskRow } from "./TaskCards";
import { MomentDrawer } from "./MomentDrawer";
import { BrandLogo } from "../../ui/BrandLogo";
import { Icon } from "../../ui/Icon";
import { colors, fonts } from "../../ui/theme";

export default function GarageScreen() {
  const insets = useSafeAreaInsets();
  const { height, fontScale } = useWindowDimensions();
  const dockMoment = height >= 760 && fontScale <= 1.3;
  const {
    vehicle,
    vehicles,
    selectedIndex,
    selectVehicle,
    completed,
    pending,
    toggleTask,
  } = useGarage();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [tip, setTip] = useState<Tip>();
  const drawerOpen = useRef(false);
  const previousTipId = useRef<string | undefined>(undefined);
  const priority = pending[0];
  const otherTasks = pending.slice(1);
  const completedTasks = vehicle.tasks.filter((task) =>
    completed.includes(task.id),
  );

  function openMoment() {
    if (drawerOpen.current) return;
    drawerOpen.current = true;
    const next = chooseTip(garage.tips, previousTipId.current);
    previousTipId.current = next?.id;
    setTip(next);
    setDrawerVisible(true);
  }
  function dismissMoment() {
    drawerOpen.current = false;
    setDrawerVisible(false);
  }

  const momentButton = (
    <Pressable
      onPress={openMoment}
      accessibilityRole="button"
      accessibilityLabel="Otwórz Moment dla auta, poradę i wykres przebiegu"
      style={({ pressed }) => [styles.momentButton, pressed && styles.pressed]}
    >
      <Icon name="spark" color={colors.accentStrong} size={22} />
      <Text style={styles.momentTitle}>Moment dla auta</Text>
      <Icon name="arrow" size={20} />
    </Pressable>
  );

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: insets.top,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: dockMoment ? 20 : insets.bottom + 20 },
        ]}
      >
        <View style={styles.brandRow}>
          <BrandLogo />
          <Text style={styles.garageLabel}>Mój garaż</Text>
        </View>
        <View style={styles.intro}>
          <Text style={styles.statusEyebrow}>Części i troska o Twoje auto</Text>
          <Text
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            style={styles.heading}
          >
            {pending.length === 0
              ? "Wszystko ogarnięte."
              : `${pending.length} ${pending.length === 1 ? "rzecz" : "rzeczy"} do ogarnięcia.`}
          </Text>
        </View>
        <VehicleCard
          vehicles={vehicles}
          selectedIndex={selectedIndex}
          onSelect={selectVehicle}
        />
        <Animated.View
          key={vehicle.id}
          entering={FadeIn.duration(200).reduceMotion(ReduceMotion.System)}
        >
          <PriorityCard
            task={priority}
            vehicle={vehicle}
            onComplete={toggleTask}
          />
          {otherTasks.length > 0 && (
            <View style={styles.section}>
              <Text accessibilityRole="header" style={styles.listTitle}>
                Pozostałe czynności ({otherTasks.length})
              </Text>
              {otherTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  vehicle={vehicle}
                  completed={false}
                  onToggle={() => toggleTask(task.id)}
                />
              ))}
            </View>
          )}
          {completedTasks.length > 0 && (
            <View style={styles.section}>
              <Text accessibilityRole="header" style={styles.listTitle}>
                Wykonane ({completedTasks.length})
              </Text>
              {completedTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  vehicle={vehicle}
                  completed
                  onToggle={() => toggleTask(task.id)}
                />
              ))}
            </View>
          )}
        </Animated.View>
        {!dockMoment && <View style={styles.inlineMoment}>{momentButton}</View>}
      </ScrollView>
      {dockMoment && (
        <View style={[styles.bottom, { paddingBottom: insets.bottom + 8 }]}>
          {momentButton}
        </View>
      )}
      {drawerVisible && (
        <MomentDrawer vehicle={vehicle} tip={tip} onDismiss={dismissMoment} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: 20,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  brandRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    columnGap: 16,
    rowGap: 8,
    padding: 12,
    marginTop: 8,
    backgroundColor: colors.graphite,
    borderRadius: 16,
  },
  garageLabel: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.surface,
    flexShrink: 1,
  },
  intro: { paddingVertical: 14, gap: 4 },
  statusEyebrow: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.muted,
  },
  heading: {
    fontFamily: fonts.extra,
    fontSize: 24,
    color: colors.ink,
    letterSpacing: -0.7,
    fontVariant: ["tabular-nums"],
  },
  section: { marginTop: 24 },
  listTitle: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 17,
    fontVariant: ["tabular-nums"],
  },
  inlineMoment: { marginTop: 24 },
  bottom: {
    paddingTop: 8,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.background,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },
  momentButton: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.control,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
  },
  momentTitle: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.ink,
  },
  pressed: { opacity: 0.7 },
});
