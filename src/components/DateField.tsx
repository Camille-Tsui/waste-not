import { ScrollView, View } from "react-native";
import { AppText } from "./AppText";
import { AppInput } from "./AppInput";
import { FilterChip } from "./FilterChip";
import { addDays, describeExpiry } from "../lib/freshness";
import { formatDateInput, isValidIsoDate } from "../lib/itemForm";
import { spacing } from "../theme";

const SHORTCUTS = [
  { label: "Today", days: 0 },
  { label: "Tomorrow", days: 1 },
  { label: "In 3 days", days: 3 },
  { label: "In a week", days: 7 },
  { label: "In a month", days: 30 },
];

// Type the date (dashes are added for you) or tap a shortcut. Once the date is valid,
// a line underneath shows what it means ("5 days left").
export function DateField({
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
  return (
    <View style={{ gap: spacing.xs }}>
      <AppInput
        label="Expiration Date"
        placeholder="YYYY-MM-DD"
        value={value}
        onChangeText={(text) => onChange(formatDateInput(text))}
        onBlur={onBlur}
        error={error}
        keyboardType="number-pad"
        maxLength={10}
        rightIcon="calendar-outline"
      />

      {isValidIsoDate(value) ? <AppText variant="caption">{describeExpiry(value)}</AppText> : null}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.xs }}
      >
        {SHORTCUTS.map((s) => (
          <FilterChip
            key={s.label}
            label={s.label}
            accessibilityLabel={`Set expiration date to ${s.label}`}
            selected={value === addDays(s.days)}
            onPress={() => onChange(addDays(s.days))}
          />
        ))}
      </ScrollView>
    </View>
  );
}
