import { useEffect, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { EmptyState } from "../../../components/EmptyState";
import { ItemForm } from "../../../components/ItemForm";
import { toPayload, valuesFromItem } from "../../../lib/itemForm";
import { getPantryItem, PantryItem, updatePantryItem } from "../../../lib/pantry";
import { useTheme } from "../../../theme";

export default function EditItem() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const [item, setItem] = useState<PantryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getPantryItem(id)
      .then((found) => {
        if (active) setItem(found);
      })
      .catch((e) => {
        if (active) setLoadError(e instanceof Error ? e.message : "Something went wrong");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <Screen title="Edit Item" showBack centered>
        <ActivityIndicator color={colors.primary} />
      </Screen>
    );
  }

  if (loadError || !item) {
    return (
      <Screen title="Edit Item" showBack centered>
        <EmptyState
          icon="alert-circle-outline"
          title={loadError ? "Couldn't load this item" : "Item not found"}
          message={loadError ?? "This item may have been removed."}
          actionLabel="Back to Pantry"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Screen title="Edit Item" showBack>
        <ItemForm
          initialValues={valuesFromItem(item)}
          submitLabel="Save"
          onSubmit={async (values) => {
            await updatePantryItem(item.id, toPayload(values));
            // The screen we came from (Pantry list or Item Details) reloads when it regains focus
            router.back();
          }}
        />
      </Screen>
    </KeyboardAvoidingView>
  );
}
