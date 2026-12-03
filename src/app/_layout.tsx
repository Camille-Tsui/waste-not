import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, View } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { BowlbyOne_400Regular } from "@expo-google-fonts/bowlby-one";
import {
  MavenPro_400Regular,
  MavenPro_500Medium,
  MavenPro_600SemiBold,
  MavenPro_700Bold,
} from "@expo-google-fonts/maven-pro";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { useTheme } from "../theme";

SplashScreen.preventAutoHideAsync();

// Decides which screens are reachable (Mary's auth guard, #5):
//  - logged in  -> only the (tabs) screens
//  - logged out -> only the (auth) screens (login / signup)
// When the session changes, Expo Router moves the user automatically.
function RootNavigator() {
  const { session, loading } = useAuth();
  const { colors } = useTheme();

  // While checking for a saved session, show a spinner instead of flashing the login screen
  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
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
  const { colors } = useTheme();
  const [loaded, error] = useFonts({
    BowlbyOne_400Regular,
    MavenPro_400Regular,
    MavenPro_500Medium,
    MavenPro_600SemiBold,
    MavenPro_700Bold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  // Stops a white flash between screens in dark mode
  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.background,
      card: colors.foreground,
      text: colors.text,
      primary: colors.primary,
    },
  };

  return (
    <ThemeProvider value={navTheme}>
      <AuthProvider>
        <StatusBar style="auto" />
        <RootNavigator />
      </AuthProvider>
    </ThemeProvider>
  );
}
