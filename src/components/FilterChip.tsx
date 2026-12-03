import { Pressable } from "react-native";
import { AppText } from "./AppText";
import { useTheme, spacing, radius, borders } from "../theme";

export function FilterChip({
  label,
  selected,
  onPress,
  accessibilityLabel,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  accessibilityLabel?: string; // defaults to "<label> filter"
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? `${label} filter`}
      accessibilityState={{ selected }}
      hitSlop={{ top: 4, bottom: 4, left: 2, right: 2 }}
      onPress={onPress}
      style={{
        minHeight: 36,
        paddingHorizontal: spacing.lg,
        borderRadius: radius.full,
        borderWidth: borders.width,
        borderColor: colors.border,
        backgroundColor: selected ? colors.selected : colors.foreground,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <AppText variant="chip" style={{ color: selected ? colors.onSelected : colors.text }}>
        {label}
      </AppText>
    </Pressable>
  );
}
