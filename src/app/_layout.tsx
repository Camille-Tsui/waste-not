import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, View } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { useExpiryReminders } from "../../lib/notifications";

// Decides which screens are reachable:
//  - logged in  -> only the (tabs) screens
//  - logged out -> only the (auth) screens (login / signup)
// When the session changes, Expo Router moves the user automatically.
function RootNavigator() {
  const { session, loading } = useAuth();

  // Expiry reminders (#14): set up after login, cleared on log out
  useExpiryReminders(session?.user.id, loading);

  // While checking for a saved session, show a spinner instead of flashing the login screen
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <RootNavigator />
    </AuthProvider>
  );
}
