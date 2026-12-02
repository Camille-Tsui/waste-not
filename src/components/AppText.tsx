import { Text, TextProps } from "react-native";
import { useTheme, fonts } from "../theme";

type Variant = "title" | "body" | "bold";

export function AppText({
  variant = "body",
  style,
  ...rest
}: TextProps & { variant?: Variant }) {
  const { colors } = useTheme();
  const base =
    variant === "title"
      ? { fontFamily: fonts.heading, fontSize: 28 }
      : variant === "bold"
      ? { fontFamily: fonts.bodyBold, fontSize: 16 }
      : { fontFamily: fonts.body, fontSize: 16 };
  return <Text style={[{ color: colors.text }, base, style]} {...rest} />;
}
