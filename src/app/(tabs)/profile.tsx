import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";
import { authColors } from "../../components/authStyles";
import { sendTestReminder } from "../../../lib/notifications";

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
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <Text style={styles.title}>Profile</Text>

      {/* Profile card */}
      <View style={styles.card}>
        {/* Placeholder avatar (grey circle with the first letter), as in the Figma */}
        <View
          style={styles.avatar}
          accessibilityLabel={`Profile picture for ${username}`}
        >
          <Text style={styles.avatarText}>{initial}</Text>
        </View>

        <Text style={styles.username}>{username}</Text>
        <Text style={styles.caption}>{user?.email}</Text>
        {user?.created_at ? (
          <Text style={styles.caption}>
            Member since {formatDate(user.created_at)}
          </Text>
        ) : null}
      </View>

      {/* Demo: shows a sample expiry reminder after 5 seconds (phone only) */}
      {Platform.OS !== "web" ? (
        <Pressable
          style={styles.testButton}
          onPress={sendTestReminder}
          accessibilityRole="button"
          accessibilityLabel="Send a test expiry reminder"
        >
          <Text style={styles.testButtonText}>Send test reminder</Text>
        </Pressable>
      ) : null}

      {/* Log out */}
      <Pressable
        style={[styles.logOutButton, loggingOut && styles.disabled]}
        onPress={handleLogOut}
        disabled={loggingOut}
        accessibilityRole="button"
        accessibilityLabel="Log out"
      >
        {loggingOut ? (
          <ActivityIndicator color={authColors.primary} />
        ) : (
          <Text style={styles.logOutText}>Log out</Text>
        )}
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: authColors.background,
    padding: 24,
    gap: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: authColors.text,
  },
  card: {
    backgroundColor: authColors.foreground,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    gap: 6,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#BDBDBD",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "bold",
    color: authColors.white,
  },
  username: {
    fontSize: 24,
    fontWeight: "bold",
    color: authColors.text,
  },
  caption: {
    fontSize: 14,
    color: authColors.text,
    opacity: 0.8,
  },
  logOutButton: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: authColors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  logOutText: {
    fontSize: 20,
    fontWeight: "bold",
    color: authColors.primary,
  },
  disabled: {
    opacity: 0.6,
  },
  testButton: {
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: authColors.button,
    alignItems: "center",
    justifyContent: "center",
  },
  testButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: authColors.white,
  },
});
