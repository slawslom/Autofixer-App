import { useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn, ReduceMotion } from "react-native-reanimated";
import { useGarage } from "../hooks/useGarage";
import { chooseTip, garage, type Tip } from "../domain/model";
import { VehicleCard } from "../components/vehicle/VehicleCard";
import { PriorityCard } from "../components/tasks/PriorityCard";
import { TaskRow } from "../components/tasks/TaskRow";
import { MomentDrawer } from "../components/moment/MomentDrawer";
import { BrandLogo } from "../../../ui/components/BrandLogo";
import { Icon } from "../../../ui/components/Icon";
import { colors } from "../../../ui/theme";
import { getLayoutStyles, styles } from "./GarageScreen.styles";

export default function GarageScreen() {
  const insets = useSafeAreaInsets();
  const { height, fontScale } = useWindowDimensions();
  const dockMoment = height >= 760 && fontScale <= 1.3;
  const layoutStyles = getLayoutStyles(insets, dockMoment);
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
    <View style={[styles.screen, layoutStyles.screen]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, layoutStyles.scroll]}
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
        <View style={[styles.bottom, layoutStyles.bottom]}>{momentButton}</View>
      )}
      {drawerVisible && (
        <MomentDrawer vehicle={vehicle} tip={tip} onDismiss={dismissMoment} />
      )}
    </View>
  );
}
