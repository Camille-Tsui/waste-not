import { StyleSheet } from "react-native";

// TEMPORARY colours copied from the Design Standards (light theme).
// Replace with the shared theme tokens once Munachi's theme.ts (#3) is merged.
export const authColors = {
  primary: "#1E3B2F",
  button: "#7F8C6A",
  background: "#C8B48A",
  foreground: "#F5F0E6",
  text: "#1E3B2F",
  danger: "#B3261E",
  white: "#FFFFFF",
};

export const authStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: authColors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  logo: {
    fontSize: 48,
    fontWeight: "bold",
    color: authColors.primary,
    textAlign: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: authColors.text,
    textAlign: "center",
    marginBottom: 8,
  },
  button: {
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: authColors.button,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: authColors.white,
    fontSize: 20,
    fontWeight: "bold",
  },
  formError: {
    color: authColors.danger,
    fontSize: 14,
    textAlign: "center",
  },
  linkRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  linkText: {
    color: authColors.text,
    fontSize: 16,
  },
  link: {
    color: authColors.primary,
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
