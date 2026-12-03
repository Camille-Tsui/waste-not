import { ActivityIndicator, Pressable, StyleProp, ViewStyle } from "react-native";
import { AppText } from "./AppText";
import { useTheme, spacing, radius, borders } from "../theme";

type Variant = "primary" | "secondary" | "destructive" | "text";

export function AppButton({
  label,
  onPress,
  variant = "primary",
  size = "default",
  disabled,
  loading,
  accessibilityLabel,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: "default" | "small";
  disabled?: boolean;
  loading?: boolean; 
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  const small = size === "small";

  const filled = variant === "primary" || variant === "destructive";
  const backgroundColor =
    variant === "primary" ? colors.primary : variant === "destructive" ? colors.danger : "transparent";
  const labelColor = filled ? colors.onPrimary : colors.text;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!(disabled || loading), busy: !!loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor,
          minHeight: small ? 44 : 48,
          minWidth: small ? 0 : 200,
          paddingHorizontal: small ? spacing.lg : spacing.xl,
          borderRadius: radius.md,
          borderWidth: variant === "secondary" ? borders.width : 0,
          borderColor: colors.border,
          alignSelf: "center",
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.5 : pressed || loading ? 0.8 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <AppText variant={small ? "chip" : "label"} style={{ color: labelColor }}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}
