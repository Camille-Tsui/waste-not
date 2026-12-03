import { useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../context/AuthContext";
import FormField from "../../components/FormField";
import { Screen } from "../../components/Screen";
import { Logo } from "../../components/Logo";
import { AppText } from "../../components/AppText";
import { AppButton } from "../../components/AppButton";
import { useTheme, spacing, radius, borders } from "../../theme";

// Validation rules for the form
const signupSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be 20 characters or fewer"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupForm = z.infer<typeof signupSchema>;

export default function Signup() {
  const { signUp } = useAuth();
  const router = useRouter();
  const { colors } = useTheme();
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmMessage, setConfirmMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: SignupForm) => {
    setFormError(null);
    setConfirmMessage(null);

    const { error, needsConfirmation } = await signUp(
      values.email,
      values.password,
      values.username,
    );

    if (error) {
      setFormError(error); // e.g. "User already registered"
    } else if (needsConfirmation) {
      setConfirmMessage(
        "Account created! Check your email to confirm it, then log in.",
      );
    }
    // If no confirmation is needed, the user is logged in straight away and
    // the root layout sends them to the app automatically.
  };

  const banner = (text: string, borderColor: string) => (
    <View
      accessibilityRole="alert"
      style={{
        backgroundColor: colors.foreground,
        borderColor,
        borderWidth: borders.width,
        borderRadius: radius.md,
        padding: spacing.md,
      }}
    >
      <AppText variant="chip" style={{ textAlign: "center" }}>
        {text}
      </AppText>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Screen logo={false} centered contentContainerStyle={{ gap: spacing.lg }}>
        <Logo />

        <Controller
          control={control}
          name="username"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="Username"
              placeholder="Username"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.username?.message}
              autoCapitalize="none"
              autoComplete="username"
              textContentType="username"
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="Email"
              placeholder="you@example.com"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.email?.message}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="Password"
              placeholder="At least 6 characters"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.password?.message}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormField
              label="Confirm password"
              placeholder="Type your password again"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.confirmPassword?.message}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              textContentType="newPassword"
            />
          )}
        />

        {formError ? banner(formError, colors.danger) : null}
        {confirmMessage ? banner(confirmMessage, colors.border) : null}

        <AppButton
          label="Create Account"
          loading={isSubmitting}
          onPress={() => handleSubmit(onSubmit)()}
        />

        <AppButton
          label="Back to Log In"
          variant="secondary"
          size="small"
          onPress={() => router.replace("/login")}
        />
      </Screen>
    </KeyboardAvoidingView>
  );
}
