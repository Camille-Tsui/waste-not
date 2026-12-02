
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useTheme, fonts, spacing, radius } from "../../theme";

export default function Login() {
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
      fontSize: 30,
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
    buttonText: {
      fontFamily: fonts.bodyBold,
      fontSize: 16,
      color: colors.buttonText,
    },
    secondaryButton: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: colors.primary,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Waste Not</Text>

        <Text style={styles.subtitle}>Welcome</Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/scanner")}
        >
          <Text style={styles.buttonText}>Log In</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push("/signup")}
        >
          <Text style={styles.buttonText}>Create an Account</Text>
        </Pressable>
      </View>
    </View>
  );
}

