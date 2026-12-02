import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, gap: 12 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>Log In</Text>
      <Button title="Log In" onPress={() => router.replace("/scanner")} />
      <Button title="Create an account" onPress={() => router.push("/signup")} />
    </View>
  );
}
