import { View } from "react-native";
import { FontAwesome, MaterialCommunityIcons } from "@expo/vector-icons";
import { MilkIcon } from "./MilkIcon";
import { useTheme } from "../theme";

export type IconKind = "meat" | "vegetable" | "grain" | "dairy" | "other";

// Which icon a category gets. Anything we don't recognise counts as "other".
export function iconKind(category?: string | null): IconKind {
  const c = (category ?? "").toLowerCase();
  if (c.includes("meat") || c.includes("poultry") || c.includes("fish")) return "meat";
  if (c.includes("grain") || c.includes("bread") || c.includes("bakery")) return "grain";
  if (c.includes("dairy") || c.includes("milk") || c.includes("cheese")) return "dairy";
  if (c.includes("veg") || c.includes("produce") || c.includes("fruit")) return "vegetable";
  return "other";
}

//  meat       -> drumstick   (MaterialCommunityIcons)
//  vegetable  -> apple       (MaterialCommunityIcons)
//  grain      -> bread slice (MaterialCommunityIcons)
//  dairy      -> milk        (Lucide)
//  other      -> question-circle (FontAwesome)
export function CategoryIcon({ category, size = 28 }: { category?: string | null; size?: number }) {
  const { colors } = useTheme();
  const kind = iconKind(category);

  return (
    // Decorative: the category name is read out elsewhere
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {kind === "dairy" ? (
        <MilkIcon size={size} color={colors.text} />
      ) : kind === "other" ? (
        <FontAwesome name="question-circle" size={size} color={colors.text} />
      ) : (
        <MaterialCommunityIcons
          name={kind === "meat" ? "food-drumstick" : kind === "grain" ? "bread-slice" : "food-apple"}
          size={size}
          color={colors.text}
        />
      )}
    </View>
  );
}
