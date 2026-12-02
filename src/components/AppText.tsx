import { Text, TextProps } from "react-native";
import { useTheme, textStyle, TextVariant } from "../theme";

export function AppText({
  variant = "body",
  style,
  ...rest
}: TextProps & { variant?: TextVariant }) {
  const { colors } = useTheme();
  return <Text style={[{ color: colors.text }, textStyle(variant), style]} {...rest} />;
}
