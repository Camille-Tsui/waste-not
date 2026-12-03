import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { EmptyState } from "../../../components/EmptyState";
import { FilterChip } from "../../../components/FilterChip";
import { PantryItemCard } from "../../../components/PantryItemCard";
import { ItemActionsSheet } from "../../../components/ItemActionsSheet";
import { Toast, ToastMessage } from "../../../components/Toast";
import {
  CATEGORIES,
  categoryLabel,
  fetchPantryItems,
  markItemUsed,
  PantryItem,
  removeItem,
  restoreItem,
} from "../../../lib/pantry";
import { useTheme, spacing } from "../../../theme";

export default function PantryList() {
  const router = useRouter();
  const { colors } = useTheme();
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  // #9: the item whose menu is open, and the toast at the bottom
  const [menuItem, setMenuItem] = useState<PantryItem | null>(null);
  const [toast, setToast] = useState<ToastMessage>(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      setItems(await fetchPantryItems());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Reload every time this screen comes into focus, so the list is fresh
  // after adding or editing an item (#8).
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  // Filter chips: "All" plus the categories that have items (Meat, Vegetable, Grain, Other)
  const categories = useMemo(
    () => CATEGORIES.filter((c) => items.some((i) => i.category === c)),
    [items],
  );
  const activeCategory =
    category === "all" || categories.some((c) => c === category)
      ? category
      : "all";

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (activeCategory === "all" || i.category === activeCategory) &&
        i.name.toLowerCase().includes(q),
    );
  }, [items, activeCategory, query]);

  const goToAdd = () => router.push("/pantry/add-item");
  const goToEdit = (item: PantryItem) =>
    router.push({ pathname: "/pantry/edit-item", params: { id: item.id } });
  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };

  // ---- #9: Mark as used / Remove, with Undo ---------------------------------
  // Undo: put the item back, then reload the list
  const undo = async (item: PantryItem) => {
    try {
      await restoreItem(item);
    } catch {
      setToast({ message: "Couldn't undo. Please try again." });
    }
    load();
  };

  const changeStatus = async (item: PantryItem, action: "used" | "removed") => {
    // Remove it from the list straight away so the app feels fast
    setItems((prev) => prev.filter((i) => i.id !== item.id));

    try {
      if (action === "used") {
        await markItemUsed(item);
      } else {
        await removeItem(item);
      }
      setToast({
        message:
          action === "used"
            ? `${item.name} marked as used`
            : `${item.name} removed`,
        actionLabel: "Undo",
        onAction: () => undo(item),
      });
    } catch {
      // Saving failed: show a message and bring the real list back
      setToast({ message: "Couldn't update the item. Please try again." });
      load();
    }
  };
  // ---------------------------------------------------------------------------

  return (
    <Screen
      title="Pantry"
      scroll={false}
      headerRight={
        items.length > 0 ? (
          <AppButton
            label="Add +"
            accessibilityLabel="Add item"
            size="small"
            onPress={goToAdd}
          />
        ) : null
      }
      headerBottom={
        items.length > 0 ? (
          <>
            <AppInput
              placeholder="Search pantry"
              value={query}
              onChangeText={setQuery}
              rightIcon="search"
              returnKeyType="search"
              autoCorrect={false}
              accessibilityLabel="Search pantry"
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                gap: spacing.sm,
                paddingVertical: spacing.xs,
              }}
              keyboardShouldPersistTaps="handled"
            >
              <FilterChip
                label="All"
                selected={activeCategory === "all"}
                onPress={() => setCategory("all")}
              />
              {categories.map((c) => (
                <FilterChip
                  key={c}
                  label={categoryLabel(c)}
                  selected={c === activeCategory}
                  onPress={() => setCategory(c)}
                />
              ))}
            </ScrollView>
          </>
        ) : null
      }
    >
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{
          flexGrow: 1,
          paddingHorizontal: spacing.lg,
          // extra space at the bottom so the toast never covers the last item
          paddingBottom: spacing.xl + 64,
          gap: spacing.md,
        }}
        data={visible}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            tintColor={colors.primary}
            onRefresh={() => {
              setRefreshing(true);
              load();
            }}
          />
        }
        renderItem={({ item }) => (
          <PantryItemCard
            item={item}
            onPress={() =>
              router.push({ pathname: "/pantry/[id]", params: { id: item.id } })
            }
            onEdit={() => goToEdit(item)}
            onMore={() => setMenuItem(item)}
          />
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              color={colors.primary}
              style={{ marginTop: spacing.xl }}
            />
          ) : error ? (
            <EmptyState
              icon="alert-circle-outline"
              title="Couldn't load your pantry"
              message={error}
              actionLabel="Try again"
              onAction={() => {
                setLoading(true);
                load();
              }}
            />
          ) : items.length === 0 ? (
            <EmptyState
              title="Your pantry is empty"
              actionLabel="Add your first item"
              onAction={goToAdd}
            />
          ) : (
            <EmptyState
              icon="search"
              title="No items match"
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          )
        }
      />

      {/* #9: item menu and Undo toast */}
      <ItemActionsSheet
        item={menuItem}
        onClose={() => setMenuItem(null)}
        onEdit={goToEdit}
        onUse={(item) => changeStatus(item, "used")}
        onRemove={(item) => changeStatus(item, "removed")}
      />
      <Toast toast={toast} onHide={() => setToast(null)} />
    </Screen>
  );
}
