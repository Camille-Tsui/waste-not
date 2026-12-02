// Single source of truth for the Design Standards (design/wastenot-design-standards.pdf).
// No hex values anywhere else in the app.
import { useColorScheme } from "react-native";

export const fonts = {
  heading: "BowlbyOne_400Regular",
  body: "MavenPro_400Regular",
  bodyMedium: "MavenPro_500Medium",
  bodySemiBold: "MavenPro_600SemiBold",
  bodyBold: "MavenPro_700Bold",
};

export const lightColors = {
  primary: "#1E3B2F",
  onPrimary: "#FFFFFF",
  buttons: "#7F8C6A",
  onButtons: "#FFFFFF",
  selected: "#FFFFFF",
  onSelected: "#1E3B2F",
  success: "#2F6B3A",
  warning: "#8A4B00",
  danger: "#B42318",
  // "Subtle" = the colour at 12% opacity, used behind status chips
  successSubtle: "#2F6B3A1F",
  warningSubtle: "#8A4B001F",
  dangerSubtle: "#B423181F",
  background: "#C8B48A",
  foreground: "#F5F0E6",
  text: "#1E3B2F",
  border: "#1E3B2F",
  overlay: "#00000066",
  // Deprecated alias so older screens keep compiling. Use onButtons.
  buttonText: "#FFFFFF",
};

export type Colors = typeof lightColors;

export const darkColors: Colors = {
  primary: "#C8B48A",
  onPrimary: "#121A16",
  buttons: "#9AA684",
  onButtons: "#121A16",
  selected: "#FFFFFF",
  onSelected: "#1E3B2F",
  success: "#8FD19E",
  warning: "#F2B866",
  danger: "#F28B82",
  successSubtle: "#8FD19E1F",
  warningSubtle: "#F2B8661F",
  dangerSubtle: "#F28B821F",
  background: "#121A16",
  foreground: "#1C2822",
  text: "#F5F0E6",
  border: "#C8B48A",
  overlay: "#00000099",
  buttonText: "#121A16",
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 6, md: 12, lg: 20, full: 999 };
export const borders = { width: 1.5 };

export const typography = {
  logo: { fontFamily: fonts.heading, fontSize: 48 },
  title: { fontFamily: fonts.heading, fontSize: 32 },
  itemTitle: { fontFamily: fonts.bodySemiBold, fontSize: 24 },
  label: { fontFamily: fonts.bodySemiBold, fontSize: 20 },
  body: { fontFamily: fonts.bodyMedium, fontSize: 18 },
  chip: { fontFamily: fonts.bodyMedium, fontSize: 14 },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 12 },
} as const;

export type TextVariant = keyof typeof typography;

// 120% line height and -3% letter spacing on all text (per the standards)
export function textStyle(variant: TextVariant) {
  const t = typography[variant];
  return {
    fontFamily: t.fontFamily,
    fontSize: t.fontSize,
    lineHeight: Math.round(t.fontSize * 1.2),
    letterSpacing: t.fontSize * -0.03,
  };
}

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  return { colors: isDark ? darkColors : lightColors, isDark };
}
