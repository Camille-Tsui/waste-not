import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { AppText } from "../../../components/AppText";
import { AppButton } from "../../../components/AppButton";

export default function EditItem() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();

  return (
    <Screen title="Edit Item" showBack>
      <AppText>Item id: {id}</AppText>
      <AppText>Placeholder: the Advanced Edit form comes in #8 (and is reused by #12).</AppText>
      <AppButton label="Save" onPress={() => router.back()} />
    </Screen>
  );
}
