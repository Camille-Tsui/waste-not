import { Text } from "react-native";
import { useTheme, fonts, typography } from "../theme";


export function Logo({ size = typography.logo.fontSize }: { size?: number }) {
  const { colors } = useTheme();
  return (
    <Text
      accessibilityLabel="Waste Not"
      allowFontScaling={false}
      numberOfLines={1}
      adjustsFontSizeToFit
      style={{
        fontFamily: fonts.heading,
        fontSize: size,
        lineHeight: Math.round(size * 1.2),
        letterSpacing: size * -0.03,
        color: colors.primary,
        textAlign: "center",
      }}
    >
      Waste<Text style={{ color: colors.buttons }}>Not</Text>
    </Text>
  );
}
