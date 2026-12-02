import { Stack } from "expo-router";

export default function PantryLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Pantry" }} />
      <Stack.Screen name="add-item" options={{ title: "Add Item" }} />
      <Stack.Screen name="edit-item" options={{ title: "Edit Item" }} />
      <Stack.Screen name="[id]" options={{ title: "Item Details" }} />
    </Stack>
  );
}
