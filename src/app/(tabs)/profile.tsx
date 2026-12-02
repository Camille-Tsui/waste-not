
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTheme, fonts, spacing, radius } from "../../theme";

export default function Profile() {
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
      alignItems: "center",
      gap: spacing.lg,
    },
    avatar: {
      width: 90,
      height: 90,
      borderRadius: 45,
      backgroundColor: colors.buttons,
      justifyContent: "center",
      alignItems: "center",
    },
    avatarText: {
      fontFamily: fonts.heading,
      fontSize: 32,
      color: colors.buttonText,
    },
    title: {
      fontFamily: fonts.heading,
      fontSize: 26,
      color: colors.primary,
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
      width: "100%",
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
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>W</Text>
        </View>

        <Text style={styles.title}>My Profile</Text>

        

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/login")}
        >
          <Text style={styles.buttonText}>Log Out</Text>
        </Pressable>
      </View>
    </View>
  );
}

