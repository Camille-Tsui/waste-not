import { Stack } from "expo-router";
import { useHeaderOptions } from "../../../theme";

export default function PantryLayout() {
  const header = useHeaderOptions();
  return (
    <Stack screenOptions={header}>
      <Stack.Screen name="index" options={{ title: "Pantry" }} />
      <Stack.Screen name="add-item" options={{ title: "Add Item" }} />
      <Stack.Screen name="edit-item" options={{ title: "Edit Item" }} />
      <Stack.Screen name="[id]" options={{ title: "Item Details" }} />
    </Stack>
  );
}
