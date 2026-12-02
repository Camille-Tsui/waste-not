
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTheme, fonts, spacing, radius } from "../../theme";

export default function Signup() {
  const router = useRouter();
  const { colors } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      justifyContent: "center",
      padding: spacing.lg,
    },
    card: {
      backgroundColor: colors.foreground,
      padding: spacing.lg,
      borderRadius: radius.md,
      gap: spacing.lg,
    },
    title: {
      fontFamily: fonts.heading,
      fontSize: 28,
      color: colors.primary,
      textAlign: "center",
    },
    subtitle: {
      fontFamily: fonts.body,
      fontSize: 16,
      color: colors.text,
      textAlign: "center",
    },
    button: {
      backgroundColor: colors.buttons,
      padding: spacing.md,
      borderRadius: radius.md,
      alignItems: "center",
    },
    secondaryButton: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: colors.primary,
    },
    buttonText: {
      fontFamily: fonts.bodyBold,
      fontSize: 16,
      color: colors.buttonText,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Join Us</Text>

        <Text style={styles.subtitle}>
          Create an account and start tracking your groceries
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/scanner")}
        >
          <Text style={styles.buttonText}>Create Account</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>
      </View>
    </View>
  );
}

