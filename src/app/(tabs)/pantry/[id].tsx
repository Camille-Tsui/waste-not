import { ScrollView, Text, Button } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ItemDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 24, gap: 12 }}
    >
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Item #{id}</Text>
      <Button
        title="Edit"
        onPress={() => router.push({ pathname: "/pantry/edit-item", params: { id } })}
      />
    </ScrollView>
  );
}
