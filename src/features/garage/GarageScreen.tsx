import { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn, ReduceMotion } from "react-native-reanimated";
import { useGarage } from "./useGarage";
import { chooseTip, garage, getTaskTiming, type Tip } from "./model";
import { VehicleCard } from "./VehicleCard";
import { PriorityCard, TaskRow } from "./TaskCards";
import { MomentDrawer } from "./MomentDrawer";
import { Icon } from "../../ui/Icon";
import { colors, fonts } from "../../ui/theme";

export default function GarageScreen() {
  const insets = useSafeAreaInsets();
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
  const timing = priority && getTaskTiming(priority, vehicle.mileage);
  const otherTasks = [
    ...pending.slice(1),
    ...vehicle.tasks.filter((task) => completed.includes(task.id)),
  ];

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
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.brandRow}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Icon name="car" size={18} color={colors.surface} />
            </View>
            <Text style={styles.brandName}>
              AutoFixer<Text style={{ color: colors.accent }}>.</Text>
            </Text>
          </View>
          <View style={styles.garageBadge}>
            <View style={styles.badgeDot} />
            <Text style={styles.garageLabel}>MÓJ GARAŻ</Text>
          </View>
        </View>
        <View style={styles.intro}>
          <Text style={styles.statusEyebrow}>
            TWOJE AUTO. POD DOBRĄ OPIEKĄ.
          </Text>
          <Text
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            style={styles.heading}
          >
            {pending.length === 0
              ? "Wszystko ogarnięte."
              : `${pending.length} ${pending.length === 1 ? "rzecz" : "rzeczy"} do ogarnięcia.`}
          </Text>
          <Text style={styles.lead}>
            {priority
              ? `${priority.title} · ${timing?.label}`
              : "Dobry moment, żeby po prostu ruszyć w drogę."}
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
          <View style={styles.listHeading}>
            <Text accessibilityRole="header" style={styles.listTitle}>
              Do ogarnięcia
            </Text>
            <View style={styles.count}>
              <Text accessibilityLiveRegion="polite" style={styles.countText}>
                {pending.length} {pending.length === 1 ? "rzecz" : "rzeczy"}
              </Text>
            </View>
          </View>
          {otherTasks.length ? (
            otherTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                vehicle={vehicle}
                completed={completed.includes(task.id)}
                onToggle={() => toggleTask(task.id)}
              />
            ))
          ) : (
            <Text style={styles.empty}>
              {priority
                ? "Tylko ten jeden krok. Dasz radę."
                : "Nic nie czeka. Ciesz się drogą."}
            </Text>
          )}
          <View style={styles.note}>
            <View style={styles.noteLine} />
            <Text style={styles.noteText}>DOBRZE MIEĆ TO Z GŁOWY</Text>
            <View style={styles.noteLine} />
          </View>
        </Animated.View>
      </ScrollView>
      <View style={[styles.bottom, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable
          onPress={openMoment}
          accessibilityRole="button"
          accessibilityLabel="Otwórz Moment dla auta, poradę i wykres przebiegu"
          style={({ pressed }) => [
            styles.momentButton,
            pressed && { opacity: 0.87, transform: [{ scale: 0.99 }] },
          ]}
        >
          <View style={styles.spark}>
            <Icon name="spark" color="#FFBB8A" size={23} />
          </View>
          <View style={styles.momentText}>
            <Text style={styles.momentTitle}>Moment dla auta</Text>
            <Text style={styles.momentSubtitle}>
              Jedna wskazówka. Więcej spokoju.
            </Text>
          </View>
          <View style={styles.momentArrow}>
            <Icon name="arrow" size={19} color={colors.surface} />
          </View>
        </Pressable>
      </View>
      {drawerVisible && (
        <MomentDrawer vehicle={vehicle} tip={tip} onDismiss={dismissMoment} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 12,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    marginTop: 12,
    backgroundColor: colors.graphite,
    borderRadius: 18,
  },
  brand: { flexDirection: "row", gap: 8, alignItems: "center" },
  brandMark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontFamily: fonts.extra,
    fontSize: 22,
    color: colors.surface,
    letterSpacing: -1,
  },
  garageBadge: { flexDirection: "row", gap: 5, alignItems: "center" },
  badgeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.green,
  },
  garageLabel: {
    fontFamily: fonts.bold,
    fontSize: 8,
    letterSpacing: 1.3,
    color: "#C2CAD1",
  },
  intro: { paddingTop: 22, paddingBottom: 20 },
  statusEyebrow: {
    fontFamily: fonts.bold,
    fontSize: 9,
    letterSpacing: 1.2,
    color: colors.muted,
    marginBottom: 7,
  },
  heading: {
    fontFamily: fonts.extra,
    fontSize: 28,
    color: colors.ink,
    letterSpacing: -1.1,
    lineHeight: 36,
    fontVariant: ["tabular-nums"],
  },
  lead: {
    fontFamily: fonts.medium,
    color: colors.muted,
    fontSize: 11,
    marginTop: 8,
    fontVariant: ["tabular-nums"],
  },
  listHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 3,
  },
  listTitle: {
    color: colors.ink,
    fontFamily: fonts.extra,
    fontSize: 18,
    letterSpacing: -0.5,
  },
  count: {
    borderWidth: 1,
    borderColor: "#DFE1DB",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 4,
    minWidth: 55,
    alignItems: "center",
  },
  countText: {
    color: "#65705F",
    fontFamily: fonts.semibold,
    fontSize: 11,
    fontVariant: ["tabular-nums"],
  },
  empty: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.muted,
    paddingVertical: 20,
  },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginTop: 25,
    marginBottom: 10,
  },
  noteLine: { flex: 1, height: 1, backgroundColor: "#E3E4DE" },
  noteText: {
    fontFamily: fonts.bold,
    fontSize: 7,
    letterSpacing: 1.6,
    color: "#969C94",
  },
  bottom: {
    paddingTop: 10,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: "#E9E9E2",
    backgroundColor: colors.background,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },
  momentButton: {
    backgroundColor: colors.graphite,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  spark: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "#FFFFFF0D",
    alignItems: "center",
    justifyContent: "center",
  },
  momentText: { flex: 1 },
  momentTitle: { fontFamily: fonts.bold, fontSize: 13, color: colors.surface },
  momentSubtitle: {
    fontFamily: fonts.medium,
    fontSize: 9,
    color: "#AAB7C5",
    marginTop: 4,
  },
  momentArrow: {
    height: 30,
    width: 30,
    borderRadius: 15,
    backgroundColor: "#FFFFFF13",
    alignItems: "center",
    justifyContent: "center",
  },
});
