import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  LinearTransition,
  ReduceMotion,
} from "react-native-reanimated";
import { type MaintenanceTask, type Vehicle, getTaskTiming } from "./model";
import { Action } from "../../ui/Action";
import { Icon } from "../../ui/Icon";
import { colors, fonts } from "../../ui/theme";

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
          <View
            style={[styles.tagDot, !task && { backgroundColor: colors.green }]}
          />
          <Text style={[styles.tagText, !task && { color: colors.green }]}>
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
        <View
          style={[
            styles.priorityIcon,
            !task && { backgroundColor: colors.greenLight },
          ]}
        >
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
      <View
        style={[
          styles.rowIcon,
          completed && { backgroundColor: colors.greenLight },
        ]}
      >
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
        style={({ pressed }) => [styles.rowAction, pressed && { opacity: 0.5 }]}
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
const styles = StyleSheet.create({
  flex: { flex: 1 },
  priority: {
    padding: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#EDC7AF",
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    backgroundColor: colors.surface,
  },
  priorityDone: { borderColor: "#CFE2D5", borderLeftColor: colors.green },
  priorityHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    flexWrap: "wrap",
  },
  eyebrow: {
    fontFamily: fonts.bold,
    fontSize: 12,
    letterSpacing: 1.5,
    color: colors.muted,
  },
  tag: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 5,
    backgroundColor: colors.amberLight,
    borderRadius: 7,
  },
  tagText: { color: colors.amber, fontFamily: fonts.bold, fontSize: 12 },
  tagDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.amber,
  },
  greenTag: { backgroundColor: colors.greenLight },
  priorityBody: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 12,
  },
  priorityIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: colors.accentLight,
    justifyContent: "center",
    alignItems: "center",
  },
  stacked: { flexDirection: "column", alignItems: "stretch" },
  fullWidth: { flex: 0, width: "100%" },
  title: {
    fontFamily: fonts.extra,
    fontSize: 19,
    letterSpacing: -0.5,
    color: colors.ink,
  },
  subtitle: {
    color: colors.ink,
    fontFamily: fonts.extra,
    fontSize: 23,
    letterSpacing: -0.7,
    marginTop: 5,
    fontVariant: ["tabular-nums"],
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 23,
    color: colors.muted,
    marginTop: 14,
  },
  doneSubtitle: {
    fontFamily: fonts.medium,
    fontSize: 15,
    lineHeight: 23,
    letterSpacing: 0,
    color: colors.muted,
  },
  part: { marginTop: 8, marginBottom: 12 },
  partText: {
    color: colors.muted,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 21,
  },
  row: {
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowIcon: {
    width: 41,
    height: 41,
    borderRadius: 13,
    backgroundColor: "#EBECE9",
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink },
  doneTitle: { color: colors.muted, textDecorationLine: "line-through" },
  rowSubtitle: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.muted,
    marginTop: 5,
    fontVariant: ["tabular-nums"],
  },
  rowAction: {
    minHeight: 48,
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    padding: 8,
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: colors.control,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  pendingAction: { flexDirection: "row", alignItems: "center", gap: 12 },
  actionLabel: {
    flexShrink: 1,
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.ink,
  },
  undo: { fontSize: 14, fontFamily: fonts.bold, color: colors.accentStrong },
});
