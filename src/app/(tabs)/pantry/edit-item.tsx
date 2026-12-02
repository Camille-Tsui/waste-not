import { ScrollView, Text, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function EditItem() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 24, gap: 12 }}
    >
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Edit Item {id ? `#${id}` : ""}</Text>
      <Button title="Save" onPress={() => router.back()} />
    </ScrollView>
  );
}
