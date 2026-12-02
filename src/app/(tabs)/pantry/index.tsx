import { useCallback, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, ScrollView } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { AppButton } from "../../../components/AppButton";
import { AppInput } from "../../../components/AppInput";
import { EmptyState } from "../../../components/EmptyState";
import { FilterChip } from "../../../components/FilterChip";
import { PantryItemCard } from "../../../components/PantryItemCard";
import { fetchPantryItems, PantryItem } from "../../../lib/pantry";
import { useTheme, spacing } from "../../../theme";

export default function PantryList() {
  const router = useRouter();
  const { colors } = useTheme();
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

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
    }, [load])
  );

  // Filter chips come from the categories that exist in the data.
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category))).sort()],
    [items]
  );
  const activeCategory = categories.includes(category) ? category : "All";

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (activeCategory === "All" || i.category === activeCategory) &&
        i.name.toLowerCase().includes(q)
    );
  }, [items, activeCategory, query]);

  const goToAdd = () => router.push("/pantry/add-item");
  const clearFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <Screen
      title="Pantry"
      scroll={false}
      headerRight={
        items.length > 0 ? (
          <AppButton label="Add +" accessibilityLabel="Add item" size="small" onPress={goToAdd} />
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
              contentContainerStyle={{ gap: spacing.sm, paddingVertical: spacing.xs }}
              keyboardShouldPersistTaps="handled"
            >
              {categories.map((c) => (
                <FilterChip
                  key={c}
                  label={c}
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
          paddingBottom: spacing.xl,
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
            onEdit={() =>
              router.push({ pathname: "/pantry/edit-item", params: { id: item.id } })
            }
          />
        )}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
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
    </Screen>
  );
}
