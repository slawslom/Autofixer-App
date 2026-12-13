import { StyleSheet, Text, View } from "react-native";
import Svg, { Line, Rect } from "react-native-svg";
import type { MileageEntry } from "./model";
import { formatNumber } from "./model";
import { colors, fonts } from "../../ui/theme";

export function MileageChart({ history }: { history: MileageEntry[] }) {
  const total = history.reduce((sum, item) => sum + item.kilometers, 0);
  const max = Math.max(...history.map((item) => item.kilometers), 1);
  const slot = 300 / Math.max(history.length, 1);
  return (
    <View
      style={styles.container}
      accessible
      accessibilityLabel={`Przebieg w ostatnich ${history.length} miesiącach: ${formatNumber(total)} kilometrów. ${history.map((entry) => `${entry.month}: ${formatNumber(entry.kilometers)} kilometrów`).join(". ")}`}
    >
      <View style={styles.header}>
        <Text style={styles.label}>TWOJE OSTATNIE TRASY</Text>
        <Text style={styles.period}>{history.length} mies.</Text>
      </View>
      <Text style={styles.total}>
        {formatNumber(total)} <Text style={styles.unit}>km razem</Text>
      </Text>
      <Svg viewBox="0 0 300 92" width="100%" height={88} accessible={false}>
        <Line x1="0" y1="85" x2="300" y2="85" stroke={colors.line} />
        {history.map((entry, index) => {
          const height = Math.max((entry.kilometers / max) * 71, 3);
          return (
            <Rect
              key={`${index}-${entry.month}`}
              x={index * slot + slot * 0.19}
              y={84 - height}
              width={slot * 0.62}
              height={height}
              rx={5}
              fill={index === history.length - 1 ? colors.blue : "#DCE3F6"}
            />
          );
        })}
      </Svg>
      <View style={styles.months}>
        {history.map((entry, index) => (
          <Text
            key={`${index}-${entry.month}`}
            style={[styles.month, { width: `${100 / history.length}%` }]}
          >
            {entry.month}
          </Text>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 9,
    letterSpacing: 1.2,
    color: colors.muted,
  },
  period: { fontFamily: fonts.medium, fontSize: 10, color: colors.muted },
  total: {
    fontFamily: fonts.extra,
    fontSize: 27,
    letterSpacing: -1,
    color: colors.ink,
    marginTop: 5,
  },
  unit: {
    fontFamily: fonts.medium,
    fontSize: 11,
    letterSpacing: 0,
    color: colors.muted,
  },
  months: { flexDirection: "row" },
  month: {
    textAlign: "center",
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.muted,
  },
});
