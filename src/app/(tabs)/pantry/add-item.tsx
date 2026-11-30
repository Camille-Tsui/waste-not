import { ScrollView, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function AddItem() {
  const router = useRouter();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 24, gap: 12 }}
    >
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Add Item</Text>
      <Button title="Save" onPress={() => router.back()} />
    </ScrollView>
  );
}
