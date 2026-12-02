import { View } from "react-native";
import { AppText } from "./AppText";
import { useTheme, spacing, radius } from "../theme";
import { FreshnessStatus } from "../lib/freshness";


export function StatusChip({ status, label }: { status: FreshnessStatus; label: string }) {
  const { colors } = useTheme();

  const tones = {
    fresh: { bg: colors.successSubtle, fg: colors.success },
    expiring: { bg: colors.warningSubtle, fg: colors.warning },
    today: { bg: colors.dangerSubtle, fg: colors.danger },
    expired: { bg: colors.dangerSubtle, fg: colors.danger },
  };
  const tone = tones[status];

  return (
    <View
      style={{
        backgroundColor: tone.bg,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: radius.full,
        alignSelf: "flex-start",
      }}
    >
      <AppText variant="caption" style={{ color: tone.fg }}>
        {label}
      </AppText>
    </View>
  );
}
