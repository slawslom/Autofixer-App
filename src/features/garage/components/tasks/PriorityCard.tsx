import { Text, useWindowDimensions, View } from "react-native";
import Animated, { FadeIn, ReduceMotion } from "react-native-reanimated";
import {
  type MaintenanceTask,
  type Vehicle,
  getTaskTiming,
} from "../../domain/model";
import { Action } from "../../../../ui/components/Action";
import { Icon } from "../../../../ui/components/Icon";
import { colors } from "../../../../ui/theme";

import { styles } from "./PriorityCard.styles";

export function PriorityCard({
  task,
  vehicle,
  onComplete,
}: {
  task?: MaintenanceTask;
  vehicle: Vehicle;
  onComplete: (id: string) => void;
}) {
  const timing = task && getTaskTiming(task, vehicle.mileage);
  const { fontScale } = useWindowDimensions();
  return (
    <Animated.View
      key={`${vehicle.id}-${task?.id ?? "done"}`}
      entering={FadeIn.duration(220).reduceMotion(ReduceMotion.System)}
      style={[styles.priority, !task && styles.priorityDone]}
    >
      <View style={styles.priorityHeading}>
        <Text style={styles.eyebrow}>
          {task ? "NAJBLIŻSZY KROK" : "DOBRZE SIĘ SKŁADA"}
        </Text>
        <View style={[styles.tag, !task && styles.greenTag]}>
          <View style={[styles.tagDot, !task && styles.doneTagDot]} />
          <Text style={[styles.tagText, !task && styles.doneTagText]}>
            {task
              ? timing?.urgency === "overdue"
                ? "Warto nadrobić"
                : timing?.urgency === "soon"
                  ? "Już niedługo"
                  : "Na spokojnie"
              : "Gotowe"}
          </Text>
        </View>
      </View>
      <View style={[styles.priorityBody, fontScale > 1.3 && styles.stacked]}>
        <View style={[styles.priorityIcon, !task && styles.doneIcon]}>
          <Icon
            name={task?.icon ?? "check"}
            size={26}
            color={task ? colors.accent : colors.green}
          />
        </View>
        <View style={[styles.flex, fontScale > 1.3 && styles.fullWidth]}>
          <Text style={styles.title}>
            {task?.title ?? "Wszystko ogarnięte"}
          </Text>
          <Text style={[styles.subtitle, !task && styles.doneSubtitle]}>
            {task
              ? timing?.label
              : "Dobry moment, żeby po prostu ruszyć w drogę."}
          </Text>
        </View>
      </View>
      {!task && (
        <Text style={styles.description}>
          Wszystkie zaplanowane czynności są wykonane. Dobra robota!
        </Text>
      )}
      {task && (
        <>
          <View style={styles.part}>
            <Text style={styles.partText}>{task.part}</Text>
          </View>
          <Action
            label="Oznacz jako zrobione"
            onPress={() => onComplete(task.id)}
          />
        </>
      )}
    </Animated.View>
  );
}
