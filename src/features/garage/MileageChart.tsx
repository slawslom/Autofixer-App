import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Svg, { Line, Rect } from "react-native-svg";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedProps,
  type SharedValue,
} from "react-native-reanimated";
import type { MileageEntry } from "./model";
import { formatNumber } from "./model";
import { colors, fonts } from "../../ui/theme";

const AnimatedRect = Animated.createAnimatedComponent(Rect);

export function MileageChart({
  history,
  progress,
}: {
  history: MileageEntry[];
  progress: SharedValue<number>;
}) {
  const total = history.reduce((sum, item) => sum + item.kilometers, 0);
  const { fontScale } = useWindowDimensions();
  const largeText = fontScale > 1.3;
  const max = Math.max(...history.map((item) => item.kilometers), 1);
  const slot = 300 / Math.max(history.length, 1);
  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={`Przebieg w ostatnich ${history.length} miesiącach: ${formatNumber(total)} kilometrów. ${history.map((entry) => `${entry.month}: ${formatNumber(entry.kilometers)} kilometrów`).join(". ")}`}
    >
      <View style={styles.header}>
        <Text style={styles.label}>Przebieg miesięczny · km</Text>
        <Text style={styles.period}>{history.length} mies.</Text>
      </View>
      <Text style={styles.total}>
        {formatNumber(total)} <Text style={styles.unit}>km razem</Text>
      </Text>
      {!largeText && (
        <View style={styles.values}>
          {history.map((entry, index) => (
            <Text key={`${index}-${entry.month}`} style={styles.value}>
              {formatNumber(entry.kilometers)}
            </Text>
          ))}
        </View>
      )}
      <Svg viewBox="0 0 300 92" width="100%" height={88} accessible={false}>
        <Line x1="0" y1="85" x2="300" y2="85" stroke={colors.line} />
        {history.map((entry, index) => {
          const height = Math.max((entry.kilometers / max) * 71, 3);
          return (
            <MileageBar
              key={`${index}-${entry.month}`}
              x={index * slot + slot * 0.19}
              width={slot * 0.62}
              height={height}
              index={index}
              progress={progress}
              current={index === history.length - 1}
            />
          );
        })}
      </Svg>
      <View style={largeText ? styles.details : styles.months}>
        {history.map((entry, index) => (
          <Text
            key={`${index}-${entry.month}`}
            style={
              largeText
                ? styles.detail
                : [styles.month, { width: `${100 / history.length}%` }]
            }
          >
            {largeText
              ? `${entry.month}: ${formatNumber(entry.kilometers)} km`
              : entry.month}
          </Text>
        ))}
      </View>
      {!history.length && (
        <Text style={styles.detail}>Brak historii przebiegu.</Text>
      )}
    </View>
  );
}

function MileageBar({
  x,
  width,
  height,
  index,
  current,
  progress,
}: {
  x: number;
  width: number;
  height: number;
  index: number;
  current: boolean;
  progress: SharedValue<number>;
}) {
  const animatedProps = useAnimatedProps(() => {
    const reveal = interpolate(
      progress.get(),
      [0.26 + index * 0.045, 0.7 + index * 0.045],
      [0, 1],
      Extrapolation.CLAMP,
    );
    const animatedHeight = height * reveal;
    return { y: 84 - animatedHeight, height: animatedHeight, opacity: reveal };
  });
  return (
    <AnimatedRect
      animatedProps={animatedProps}
      x={x}
      width={width}
      rx={5}
      fill={current ? colors.accent : colors.chartMuted}
    />
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.muted,
  },
  period: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
    fontVariant: ["tabular-nums"],
  },
  total: {
    fontFamily: fonts.extra,
    fontSize: 27,
    letterSpacing: -1,
    color: colors.ink,
    marginTop: 5,
    fontVariant: ["tabular-nums"],
  },
  unit: {
    fontFamily: fonts.medium,
    fontSize: 14,
    letterSpacing: 0,
    color: colors.muted,
  },
  months: { flexDirection: "row" },
  values: { flexDirection: "row", marginTop: 16, marginBottom: 4 },
  value: {
    flex: 1,
    textAlign: "center",
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
  },
  details: { marginTop: 12, gap: 8 },
  detail: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.ink,
    fontVariant: ["tabular-nums"],
  },
  month: {
    textAlign: "center",
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.muted,
  },
});
