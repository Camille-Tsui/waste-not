import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "./AppText";
import { AppButton } from "./AppButton";
import { useTheme, spacing } from "../theme";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export function EmptyState({
  title,
  message,
  icon = "basket-outline",
  actionLabel,
  onAction,
}: {
  title: string;
  message: string;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: "center", gap: spacing.md, paddingVertical: spacing.lg * 2 }}>
      <Ionicons name={icon} size={56} color={colors.primary} />
      <AppText variant="title" style={{ textAlign: "center", fontSize: 22 }}>
        {title}
      </AppText>
      <AppText style={{ textAlign: "center" }}>{message}</AppText>
      {actionLabel && onAction ? <AppButton label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}
