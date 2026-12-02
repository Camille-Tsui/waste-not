import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { AppText } from "../../../components/AppText";
import { AppButton } from "../../../components/AppButton";

export default function EditItem() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  return (
    <Screen>
      <AppText variant="title">Edit Item</AppText>
      <AppText>Item id: {id}</AppText>
      <AppText>Placeholder: shares its form with Add Item in #8 (and #12).</AppText>
      <AppButton label="Save" onPress={() => router.back()} />
    </Screen>
  );
}
