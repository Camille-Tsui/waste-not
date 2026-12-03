import { View } from "react-native";
import { AppText } from "./AppText";
import { FilterChip } from "./FilterChip";
import { CATEGORIES, Category, categoryLabel } from "../lib/pantry";
import { spacing } from "../theme";

export function CategoryPicker({
  value,
  onChange,
}: {
  value: Category;
  onChange: (category: Category) => void;
}) {
  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="label">Category</AppText>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm, paddingVertical: spacing.xs }}>
        {CATEGORIES.map((c) => (
          <FilterChip
            key={c}
            label={categoryLabel(c)}
            accessibilityLabel={`Category ${categoryLabel(c)}`}
            selected={c === value}
            onPress={() => onChange(c)}
          />
        ))}
      </View>
    </View>
  );
}
