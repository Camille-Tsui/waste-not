import { KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { ItemForm } from "../../../components/ItemForm";
import { emptyItemValues, toPayload } from "../../../lib/itemForm";
import { createPantryItem } from "../../../lib/pantry";

export default function AddItem() {
  const router = useRouter();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Screen title="Add Item" showBack>
        <ItemForm
          initialValues={emptyItemValues()}
          submitLabel="Save"
          onSubmit={async (values) => {
            await createPantryItem(toPayload(values));
            // Going back shows the Pantry, which reloads itself when it comes into focus
            router.back();
          }}
        />
      </Screen>
    </KeyboardAvoidingView>
  );
}
