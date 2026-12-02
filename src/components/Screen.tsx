import { ScrollView, ScrollViewProps } from "react-native";
import { useTheme, spacing } from "../theme";

export function Screen({
  centered,
  style,
  contentContainerStyle,
  ...rest
}: ScrollViewProps & { centered?: boolean }) {
  const { colors } = useTheme();
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      style={[{ flex: 1, backgroundColor: colors.background }, style]}
      contentContainerStyle={[
        { flexGrow: 1, padding: spacing.lg, gap: spacing.md },
        centered && { justifyContent: "center" },
        contentContainerStyle,
      ]}
      {...rest}
    />
  );
}
