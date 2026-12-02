import { useColorScheme } from "react-native";

export const fonts = {
  heading: "BowlbyOne_400Regular",
  body: "MavenPro_400Regular",
  bodyBold: "MavenPro_700Bold",
};

export const lightColors = {
  primary: "#1E3B2F",
  buttons: "#7F8C6A",
  background: "#C8B48A",
  foreground: "#F5F0E6",
  text: "#1E3B2F",
  buttonText: "#1E3B2F", // label colour on buttons (added token)
  // Freshness status chips (added tokens, used by StatusChip in #6)
  status: {
    expired: { bg: "#B3402F", text: "#FFFFFF" },
    expiring: { bg: "#E0A526", text: "#1E3B2F" },
    fresh: { bg: "#2F7D4F", text: "#FFFFFF" },
  },
};

export type Colors = typeof lightColors;

export const darkColors: Colors = {
  primary: "#C8B48A",
  buttons: "#9AA684",
  background: "#121A16",
  foreground: "#1C2822",
  text: "#F5F0E6",
  buttonText: "#121A16",
  status: {
    expired: { bg: "#E57A6A", text: "#121A16" },
    expiring: { bg: "#E8B84A", text: "#121A16" },
    fresh: { bg: "#8FBF8F", text: "#121A16" },
  },
};

export const spacing = { sm: 8, md: 12, lg: 24 };
export const radius = { md: 12, pill: 999 };

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return { colors: isDark ? darkColors : lightColors, isDark };
}

// Shared header styling for every Stack and Tabs navigator
export function useHeaderOptions() {
  const { colors } = useTheme();
  return {
    headerStyle: { backgroundColor: colors.foreground },
    headerTintColor: colors.text,
    headerTitleStyle: { fontFamily: fonts.heading },
  };
}
