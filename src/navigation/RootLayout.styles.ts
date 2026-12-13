import { StyleSheet } from "react-native";
import { colors } from "../ui/theme";

export const styles = StyleSheet.create({
  content: { backgroundColor: colors.background },
  root: { flex: 1 },
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
