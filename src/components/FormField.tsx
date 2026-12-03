import {
  View,
  Text,
  TextInput,
  StyleSheet,
  type TextInputProps,
} from "react-native";
import { authColors } from "./authStyles";

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

// A labelled text input that shows a red border and message when invalid.
// Any normal TextInput prop (value, onChangeText, secureTextEntry...) can be passed.
export default function FormField({
  label,
  error,
  style,
  ...inputProps
}: FormFieldProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#6B6B6B"
        style={[styles.input, error ? styles.inputError : null, style]}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: authColors.text,
  },
  input: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: authColors.foreground,
    paddingHorizontal: 14,
    fontSize: 16,
    color: authColors.text,
  },
  inputError: {
    borderColor: authColors.danger,
  },
  error: {
    color: authColors.danger,
    fontSize: 13,
  },
});
