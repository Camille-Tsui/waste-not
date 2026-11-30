import { View, Text } from "react-native";

export default function Scanner() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Scan Receipt Here</Text>
    </View>
  );
}
