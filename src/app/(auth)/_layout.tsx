import { Stack } from "expo-router";

// Login and Sign up draw their own logo, so no native header.
export default function AuthLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
