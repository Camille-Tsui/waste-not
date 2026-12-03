import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../theme";

export function categoryIconName(category?: string | null) {
  const c = (category ?? "").toLowerCase();
  if (c.includes("meat") || c.includes("poultry") || c.includes("fish")) return "food-drumstick" as const;
  if (c.includes("grain") || c.includes("bread") || c.includes("bakery")) return "bread-slice" as const;
  return "food-apple" as const; 
}

export function CategoryIcon({ category, size = 28 }: { category?: string | null; size?: number }) {
  const { colors } = useTheme();
  return (
    <MaterialCommunityIcons
      name={categoryIconName(category)}
      size={size}
      color={colors.text}
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
}
