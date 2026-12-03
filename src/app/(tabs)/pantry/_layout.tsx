import { Stack } from "expo-router";

// Every Pantry screen draws its own logo and title, so no native header.
export default function PantryLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
