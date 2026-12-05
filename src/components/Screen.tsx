import { ReactNode } from "react";
import { Pressable, ScrollView, StyleProp, View, ViewStyle } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Logo } from "./Logo";
import { AppText } from "./AppText";
import { useTheme, spacing } from "../theme";

type ScreenProps = {
  title?: string;
  showBack?: boolean;
  headerRight?: ReactNode; 
  headerBottom?: ReactNode; 
  logo?: boolean; 
  scroll?: boolean; 
  centered?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function Screen({
  title,
  showBack,
  headerRight,
  headerBottom,
  logo = true,
  scroll = true,
  centered,
  contentContainerStyle,
  children,
}: ScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const hasTitleRow = !!title || !!headerRight;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
      <View
        style={{
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.sm,
          paddingBottom: spacing.md,
          gap: spacing.md,
        }}
      >
        {logo ? <Logo /> : null}

        {showBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.sm,
              minHeight: 44,
              alignSelf: "flex-start",
            }}
          >
            <Ionicons name="arrow-back" size={20} color={colors.text} />
            <AppText variant="body">Back</AppText>
          </Pressable>
        ) : null}

        {hasTitleRow ? (
          <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md }}>
            <AppText variant="title" accessibilityRole="header" style={{ flex: 1 }}>
              {title}
            </AppText>
            {headerRight}
          </View>
        ) : null}

        {headerBottom}
      </View>

      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          style={{ flex: 1 }}
          contentContainerStyle={[
            {
              flexGrow: 1,
              paddingHorizontal: spacing.lg,
              paddingBottom: spacing.xl,
              gap: spacing.md,
            },
            centered && { justifyContent: "center" },
            contentContainerStyle,
          ]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>{children}</View>
      )}
    </View>
  );
}
