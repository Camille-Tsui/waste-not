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
const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const { signIn } = useAuth();
  const router = useRouter();
  const { colors } = useTheme();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginForm) => {
    setFormError(null);
    const error = await signIn(values.email, values.password);
    if (error) {
      setFormError(error); // e.g. "Invalid login credentials"
    }
    // On success there is nothing else to do: the root layout sees the new
    // session and sends the user to the app automatically.
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Screen logo={false} centered contentContainerStyle={{ gap: spacing.lg }}>
        <Logo />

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
              placeholder="Password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.password?.message}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
            />
          )}
        />

        {formError ? (
          <View
            accessibilityRole="alert"
            style={{
              backgroundColor: colors.foreground,
              borderColor: colors.danger,
              borderWidth: borders.width,
              borderRadius: radius.md,
              padding: spacing.md,
            }}
          >
            <AppText variant="chip" style={{ textAlign: "center" }}>
              {formError}
            </AppText>
          </View>
        ) : null}

        <AppButton
          label="Log In"
          loading={isSubmitting}
          onPress={() => handleSubmit(onSubmit)()}
        />

        <AppButton
          label="Create an Account"
          variant="secondary"
          size="small"
          onPress={() => router.push("/signup")}
        />
      </Screen>
    </KeyboardAvoidingView>
  );
}
