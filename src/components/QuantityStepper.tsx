import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "./AppText";
import { AppInput } from "./AppInput";
import { parseQuantity } from "../lib/itemForm";
import { useTheme, spacing, radius } from "../theme";

function StepButton({
  icon,
  label,
  onPress,
}: {
  icon: "add" | "remove";
  label: string;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: 48,
        height: 48,
        borderRadius: radius.md,
        backgroundColor: colors.buttons,
        alignItems: "center",
        justifyContent: "center",
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Ionicons name={icon} size={24} color={colors.onButtons} />
    </Pressable>
  );
}

// "-  [ 1 ]  +": type a number (decimals are fine, e.g. 0.5) or tap to step by 1.
export function QuantityStepper({
  value,
  onChange,
  onBlur,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
}) {
  const current = parseQuantity(value);
  const base = Number.isFinite(current) ? current : 0;
  const round = (n: number) => String(Math.round(n * 100) / 100);

  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="label">Quantity</AppText>
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: spacing.sm }}>
        <StepButton
          icon="remove"
          label="Decrease quantity"
          onPress={() => {
            if (base - 1 > 0) onChange(round(base - 1)); // never goes to 0 or below
          }}
        />
        <View style={{ flex: 1 }}>
          <AppInput
            accessibilityLabel="Quantity"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={error}
            keyboardType="decimal-pad"
            maxLength={8}
            style={{ textAlign: "center" }}
          />
        </View>
        <StepButton icon="add" label="Increase quantity" onPress={() => onChange(round(base + 1))} />
      </View>
    </View>
  );
}
