import { Text, Button, FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";

// Mock data 
const MOCK_ITEMS = [
  { id: "1", name: "Milk" },
  { id: "2", name: "Spinach" },
  { id: "3", name: "Chicken breast" },
];

export default function PantryList() {
  const router = useRouter();

  return (
    <FlatList
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 12 }}
      data={MOCK_ITEMS}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <Button title="Add Item" onPress={() => router.push("/pantry/add-item")} />
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={() =>
            router.push({ pathname: "/pantry/[id]", params: { id: item.id } })
          }
          style={{ paddingVertical: 16 }}
        >
          <Text style={{ fontSize: 18 }}>{item.name}</Text>
        </Pressable>
      )}
    />
  );
}
