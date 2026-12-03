import { useEffect, useRef } from "react";
import { Pressable, View } from "react-native";
import { AppText } from "./AppText";
import { useTheme, spacing, radius } from "../theme";

export type ToastMessage = {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
} | null;

export function Toast({
  toast,
  onHide,
  duration = 3000,
}: {
  toast: ToastMessage;
  onHide: () => void;
  duration?: number;
}) {
  const { colors } = useTheme();

  const onHideRef = useRef(onHide);
  onHideRef.current = onHide;

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => onHideRef.current(), duration);
    return () => clearTimeout(timer);
  }, [toast, duration]);

  if (!toast) return null;

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={{
        position: "absolute",
        left: spacing.lg,
        right: spacing.lg,
        bottom: spacing.lg,
        minHeight: 52,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        paddingLeft: spacing.lg,
        paddingRight: spacing.xs,
        borderRadius: radius.md,
        backgroundColor: colors.primary,
        elevation: 4,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
      }}
    >
      <AppText variant="body" style={{ flex: 1, color: colors.onPrimary }}>
        {toast.message}
      </AppText>

      {toast.actionLabel && toast.onAction ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={toast.actionLabel}
          onPress={() => {
            toast.onAction?.();
            onHideRef.current();
          }}
          style={{
            minWidth: 44,
            minHeight: 44,
            paddingHorizontal: spacing.md,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AppText
            variant="label"
            style={{ color: colors.onPrimary, textDecorationLine: "underline" }}
          >
            {toast.actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
