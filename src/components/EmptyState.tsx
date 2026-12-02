import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "./AppText";
import { AppButton } from "./AppButton";
import { useTheme, spacing } from "../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export function EmptyState({
  title,
  message,
  icon = "list",
  actionLabel,
  onAction,
}: {
  title: string;
  message?: string;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: "center", gap: spacing.md, paddingVertical: spacing.xxl }}>
      <Ionicons name={icon} size={48} color={colors.text} style={{ opacity: 0.6 }} />
      <AppText variant="label" style={{ textAlign: "center" }}>
        {title}
      </AppText>
      {message ? <AppText style={{ textAlign: "center" }}>{message}</AppText> : null}
      {actionLabel && onAction ? <AppButton label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}
