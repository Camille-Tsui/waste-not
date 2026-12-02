import { Pressable, StyleProp, ViewStyle } from "react-native";
import { AppText } from "./AppText";
import { useTheme, spacing, radius } from "../theme";

export function AppButton({
  label,
  onPress,
  style,
}: {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: colors.buttons,
          minHeight: 48,
          paddingHorizontal: spacing.lg,
          borderRadius: radius.md,
          alignItems: "center",
          justifyContent: "center",
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <AppText variant="bold" style={{ color: colors.buttonText, fontSize: 18 }}>
        {label}
      </AppText>
    </Pressable>
  );
}
