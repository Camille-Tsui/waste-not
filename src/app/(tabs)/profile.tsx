import { useState } from "react";
import { View } from "react-native";
import { useAuth } from "../../context/AuthContext";
import { Screen } from "../../components/Screen";
import { AppText } from "../../components/AppText";
import { AppButton } from "../../components/AppButton";
import { useTheme, spacing, radius, borders } from "../../theme";

// Formats a date like the Design Standards: "Nov 9, 2026"
function formatDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Profile() {
  const { user, signOut } = useAuth();
  const { colors } = useTheme();
  const [loggingOut, setLoggingOut] = useState(false);

  // Username was saved in the user's metadata at sign-up.
  // Fall back to the part of the email before "@" for older test accounts.
  const username: string =
    user?.user_metadata?.username ?? user?.email?.split("@")[0] ?? "User";
  const initial = username.charAt(0).toUpperCase();

  const handleLogOut = async () => {
    setLoggingOut(true);
    await signOut();
    // No navigation needed: the root layout sees there is no session
    // and sends the user back to Log In automatically.
  };

  return (
    <Screen title="Profile" contentContainerStyle={{ gap: spacing.lg }}>
      {/* Profile card */}
      <View
        style={{
          backgroundColor: colors.foreground,
          borderColor: colors.border,
          borderWidth: borders.width,
          borderRadius: radius.lg,
          padding: spacing.xl,
          alignItems: "center",
          gap: spacing.sm,
        }}
      >
        {/* Placeholder avatar (grey circle with the first letter), as in the Figma */}
        <View
          accessibilityLabel={`Profile picture for ${username}`}
          style={{
            width: 112,
            height: 112,
            borderRadius: radius.full,
            backgroundColor: `${colors.text}33`,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: spacing.sm,
          }}
        >
          <AppText variant="title">{initial}</AppText>
        </View>

        <AppText variant="itemTitle">{username}</AppText>
        <AppText variant="chip">{user?.email}</AppText>
        {user?.created_at ? (
          <AppText variant="chip">Member since {formatDate(user.created_at)}</AppText>
        ) : null}
      </View>

      <AppButton
        label="Log Out"
        variant="secondary"
        loading={loggingOut}
        onPress={handleLogOut}
      />
    </Screen>
  );
}
