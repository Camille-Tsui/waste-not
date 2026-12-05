// Camille's receipt parser (lib/foodCategory.ts) uses its own names: meat / produce / grains /
// dairy / other. The database (and the Pantry) use: meat / vegetable / grain / dairy / other.
// Use this when saving scanned items (#12). The names for meat, dairy and other are the same.
import type { FoodCategory } from "./foodCategory";
import type { Category } from "./pantry";

export function toPantryCategory(food: FoodCategory): Category {
  switch (food) {
    case "produce":
      return "vegetable"; // fruit and vegetables share the Vegetable category
    case "grains":
      return "grain";
    default:
      return food; // meat, dairy, other
  }
}
