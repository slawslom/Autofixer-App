import { Pressable, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  LinearTransition,
  ReduceMotion,
} from "react-native-reanimated";
import {
  type MaintenanceTask,
  type Vehicle,
  getTaskTiming,
} from "../../domain/model";
import { Icon } from "../../../../ui/components/Icon";
import { colors } from "../../../../ui/theme";

import { styles } from "./TaskRow.styles";

export function TaskRow({
  task,
  vehicle,
  completed,
  onToggle,
}: {
  task: MaintenanceTask;
  vehicle: Vehicle;
  completed: boolean;
  onToggle: () => void;
}) {
  const timing = getTaskTiming(task, vehicle.mileage);
  const { fontScale } = useWindowDimensions();
  return (
    <Animated.View
      layout={LinearTransition.duration(200).reduceMotion(ReduceMotion.System)}
      style={[styles.row, fontScale > 1.3 && styles.stacked]}
    >
      <View style={[styles.rowIcon, completed && styles.doneIcon]}>
        <Icon
          name={completed ? "check" : task.icon}
          size={21}
          color={completed ? colors.green : "#687480"}
        />
      </View>
      <View style={[styles.flex, fontScale > 1.3 && styles.fullWidth]}>
        <Text style={[styles.rowTitle, completed && styles.doneTitle]}>
          {task.title}
        </Text>
        <Text style={styles.rowSubtitle}>
          {completed ? "Zrobione. Jedna rzecz mniej." : timing.label}
        </Text>
      </View>
      <Pressable
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityLabel={`${completed ? "Cofnij wykonanie" : "Oznacz jako zrobione"}: ${task.title}`}
        style={({ pressed }) => [styles.rowAction, pressed && styles.pressed]}
      >
        {completed ? (
          <Text style={styles.undo}>Cofnij</Text>
        ) : (
          <View style={styles.pendingAction}>
            <View style={styles.checkbox} />
            {fontScale > 1.3 && (
              <Text style={styles.actionLabel}>Oznacz jako zrobione</Text>
            )}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}
