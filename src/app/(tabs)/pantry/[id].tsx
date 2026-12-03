import { useCallback, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "../../../components/Screen";
import { AppText } from "../../../components/AppText";
import { AppButton } from "../../../components/AppButton";
import { EmptyState } from "../../../components/EmptyState";
import { StatusChip } from "../../../components/StatusChip";
import { CategoryIcon } from "../../../components/CategoryIcon";
import { categoryLabel, formatQuantity, getPantryItem, PantryItem } from "../../../lib/pantry";
import {
  describeExpiry,
  formatExpiryDate,
  getFreshnessStatus,
  statusLabel,
} from "../../../lib/freshness";
import { useTheme, spacing, radius, borders } from "../../../theme";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="label">{label}</AppText>
      <AppText variant="body">{value}</AppText>
    </View>
  );
}

export default function ItemDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const [item, setItem] = useState<PantryItem | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getPantryItem(id)
        .then((found) => {
          if (active) setItem(found);
        })
        .catch(() => {
          if (active) setItem(null);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
      return () => {
        active = false;
      };
    }, [id])
  );

  if (loading) {
    return (
      <Screen showBack centered>
        <ActivityIndicator color={colors.primary} />
      </Screen>
    );
  }

  if (!item) {
    return (
      <Screen showBack centered>
        <EmptyState
          icon="alert-circle-outline"
          title="Item not found"
          message="This item may have been removed."
          actionLabel="Back to Pantry"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  return (
    <Screen showBack>
      <View
        style={{
          backgroundColor: colors.foreground,
          borderColor: colors.border,
          borderWidth: borders.width,
          borderRadius: radius.lg,
          padding: spacing.lg,
          gap: spacing.lg,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.lg }}>
          <CategoryIcon category={item.category} size={64} />
          <AppText variant="itemTitle" accessibilityRole="header" style={{ flex: 1 }}>
            {item.name}
          </AppText>
        </View>

        <StatusChip
          status={getFreshnessStatus(item.expiryDate)}
          label={statusLabel(item.expiryDate)}
        />

        <Field
          label="Expiration Date"
          value={`${formatExpiryDate(item.expiryDate)} (${describeExpiry(item.expiryDate)})`}
        />
        <Field label="Quantity" value={formatQuantity(item)} />
        <Field label="Category" value={categoryLabel(item.category)} />
        {item.storageLocation ? <Field label="Storage" value={item.storageLocation} /> : null}
      </View>

      <AppButton
        label="Edit"
        onPress={() => router.push({ pathname: "/pantry/edit-item", params: { id: item.id } })}
      />
    </Screen>
  );
}
