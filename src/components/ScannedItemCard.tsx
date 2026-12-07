import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppText } from "./AppText";
import { StatusChip } from "./StatusChip";
import { CategoryIcon } from "./CategoryIcon";
import { Entypo } from "@expo/vector-icons";
import { useTheme, spacing, radius, borders } from "../theme";
import { formatQuantity, ScannedPantryItem } from "../lib/pantry";
import {
  formatExpiryDate,
  getFreshnessStatus,
  statusLabel,
} from "../lib/freshness";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { DateField } from "./DateField";
import { AppButton } from "./AppButton";
import { itemSchema } from "../lib/itemForm";

export const expiryDateSchema = itemSchema.pick({ expiryDate: true });
export type ExpiryDateFormValues = z.infer<typeof expiryDateSchema>;


// this is just the exipry date form copyed from itemform
export function ExpiryDateForm({
  initialDate,
  onSave,
}: {
  initialDate: string | null;
  onSave: (expiryDate: string) => void;
}) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ExpiryDateFormValues>({
    resolver: zodResolver(expiryDateSchema),
    defaultValues: {
      expiryDate: initialDate ?? "",
    },
  });

  return (
    <View style={{ gap: spacing.md }}>
      <Controller
        control={control}
        name="expiryDate"
        render={({ field: { value, onChange, onBlur } }) => (
          <DateField
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            error={errors.expiryDate?.message}
          />
        )}
      />

      <AppButton
        label="Save Date"
        variant="secondary"
        onPress={handleSubmit((values) => onSave(values.expiryDate))}
      />
    </View>
  );
}

export function ScannedItemCard({
  item,
  onPress,
  onEdit,
  onMore,
  onRemove,
  onSaveDate,
}: {
  item: ScannedPantryItem;
  onPress: () => void;
  onEdit: () => void;
  // Optional (#9): when given, the pencil becomes a "more" (⋯) button
  // that opens the Edit / Mark as used / Remove menu.
  onMore?: () => void;
  onRemove: () => void;
  onSaveDate: (newDate: string) => void;
}) {
  const { colors } = useTheme();
  const status = item.expiryDate ? getFreshnessStatus(item.expiryDate) : undefined;
  const label = item.expiryDate ? statusLabel(item.expiryDate) : undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityActions={[
        { name: "edit", label: `Edit ${item.name}` },
        ...(onMore
          ? [{ name: "more", label: `More actions for ${item.name}` }]
          : []),
      ]}
      onAccessibilityAction={(e: { nativeEvent: { actionName: string } }) => {
        if (e.nativeEvent.actionName === "edit") onEdit();
        if (e.nativeEvent.actionName === "more") onMore?.();
      }}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: colors.foreground,
        borderColor: colors.border,
        borderWidth: borders.width,
        borderRadius: radius.md,
        minHeight: 64,
        paddingLeft: spacing.md,
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      <View style={{flex:1, flexDirection: "column", gap: spacing.sm, paddingBottom: spacing.sm }}>
      <View style={{flexDirection: "row", alignItems: 'center', gap: spacing.sm}}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${item.name}`}
        onPress={() => onRemove()}
        style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
      >
        <Entypo name="cross" size={20} color={colors.danger} />
      </Pressable>

      <CategoryIcon category={item.category} />

      <AppText variant="body" style={{ flex: 1 }}>
        {formatQuantity(item)} {item.name}
      </AppText>

      {item.expiryDate && status && label ? (
      <View style={{ alignItems: "flex-end", gap: spacing.xs }}>
        <StatusChip status={status} label={label} />
        <AppText variant="caption">{formatExpiryDate(item.expiryDate)}</AppText>
      </View>
      ) : (<View/>)}

      {onMore ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`More actions for ${item.name}`}
          onPress={onMore}
          style={{
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="ellipsis-vertical" size={20} color={colors.text} />
        </Pressable>
      ) : (
        <Pressable
        accessibilityRole="button"
          accessibilityLabel={`Edit ${item.name}`}
          onPress={onEdit}
          style={{
            width: 44,
            height: 44,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="pencil" size={20} color={colors.text} />
        </Pressable>
      )}
      </View>
      <ExpiryDateForm initialDate={item.expiryDate} onSave={(newDate) => onSaveDate(newDate)}/>
      </View>


    </Pressable>
  );
}
