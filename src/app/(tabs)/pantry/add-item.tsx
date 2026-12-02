import { useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { AppText } from "../../../components/AppText";
import { AppButton } from "../../../components/AppButton";

export default function AddItem() {
  const router = useRouter();

  return (
    <Screen>
      <AppText variant="title">Add Item</AppText>
      <AppText>Placeholder: form and validation come in #8.</AppText>
      <AppButton label="Save" onPress={() => router.back()} />
    </Screen>
  );
}
