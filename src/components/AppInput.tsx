import { useState } from "react";
import { Pressable, TextInput, TextInputProps, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "./AppText";
import { useTheme, fonts, spacing, radius, borders } from "../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export function AppInput({
  label,
  error,
  rightIcon,
  onRightIconPress,
  rightIconLabel,
  ...rest
}: TextInputProps & {
  label?: string;
  error?: string;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  rightIconLabel?: string;
}) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error ? colors.danger : focused ? colors.primary : colors.border;
  const borderWidth = focused || error ? borders.width + 1 : borders.width;

  return (
    <View style={{ gap: spacing.xs }}>
      {label ? <AppText variant="label">{label}</AppText> : null}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          height: 48,
          backgroundColor: colors.foreground,
          borderColor,
          borderWidth,
          borderRadius: radius.md,
          paddingLeft: spacing.lg - (borderWidth - borders.width),
          paddingRight: spacing.xs,
        }}
      >
        <TextInput
          {...rest}
          accessibilityLabel={label ?? rest.accessibilityLabel}
          placeholderTextColor={`${colors.text}99`}
          selectionColor={colors.primary}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[
            { flex: 1, color: colors.text, fontFamily: fonts.bodyMedium, fontSize: 18, height: "100%" },
            rest.style,
          ]}
        />
        {rightIcon ? (
          onRightIconPress ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={rightIconLabel}
              onPress={onRightIconPress}
              style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}
            >
              <Ionicons name={rightIcon} size={20} color={colors.text} />
            </Pressable>
          ) : (
            <View style={{ width: 44, alignItems: "center" }} accessible={false}>
              <Ionicons name={rightIcon} size={20} color={colors.text} />
            </View>
          )
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" style={{ color: colors.danger }}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
