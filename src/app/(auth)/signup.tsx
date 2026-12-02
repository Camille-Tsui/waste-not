import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Signup() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>Create Account</Text>
      <Button title="Create Account" onPress={() => router.replace("/scanner")} />
      <Button title="Back to Log In" onPress={() => router.back()} />
    </View>
  );
}
