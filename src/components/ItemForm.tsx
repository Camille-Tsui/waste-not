// The Add Item / Advanced Edit form (#8).
// Reused by #12 (Scanned Items): render one <ItemForm> per scanned item with
// initialValues from the receipt, and collect the results with onSubmit.
import { useState } from "react";
import { View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppText } from "./AppText";
import { AppInput } from "./AppInput";
import { AppButton } from "./AppButton";
import { CategoryIcon } from "./CategoryIcon";
import { CategoryPicker } from "./CategoryPicker";
import { DateField } from "./DateField";
import { QuantityStepper } from "./QuantityStepper";
import { ItemFormValues, itemSchema } from "../lib/itemForm";
import { useTheme, spacing, radius, borders } from "../theme";

export function ItemForm({
  initialValues,
  submitLabel = "Save",
  onSubmit,
}: {
  initialValues: ItemFormValues;
  submitLabel?: string;
  // Do the saving here. Throw an Error to show its message on the form.
  onSubmit: (values: ItemFormValues) => Promise<void>;
}) {
  const { colors } = useTheme();
  const [formError, setFormError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: initialValues,
  });

  const category = watch("category");

  const submit = async (values: ItemFormValues) => {
    setFormError(null);
    try {
      await onSubmit(values);
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <View style={{ gap: spacing.lg }}>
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
        {/* The icon follows the chosen category, like in the Pantry list */}
        <View style={{ flexDirection: "row", alignItems: "flex-start", gap: spacing.lg }}>
          <View style={{ paddingTop: spacing.xl }}>
            <CategoryIcon category={category} size={64} />
          </View>
          <View style={{ flex: 1 }}>
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange, onBlur } }) => (
                <AppInput
                  label="Name"
                  placeholder="e.g. Chicken breast"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.name?.message}
                  autoCapitalize="sentences"
                  returnKeyType="next"
                />
              )}
            />
          </View>
        </View>

        <Controller
          control={control}
          name="category"
          render={({ field: { value, onChange } }) => (
            <CategoryPicker value={value} onChange={onChange} />
          )}
        />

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

        <Controller
          control={control}
          name="quantity"
          render={({ field: { value, onChange, onBlur } }) => (
            <QuantityStepper
              value={value}
              onChange={onChange}
              onBlur={onBlur}
              error={errors.quantity?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="unit"
          render={({ field: { value, onChange, onBlur } }) => (
            <AppInput
              label="Unit (optional)"
              placeholder="L, g, kg, pcs"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.unit?.message}
              autoCapitalize="none"
              autoCorrect={false}
            />
          )}
        />

        <Controller
          control={control}
          name="storageLocation"
          render={({ field: { value, onChange, onBlur } }) => (
            <AppInput
              label="Storage (optional)"
              placeholder="Fridge, Freezer, Pantry"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.storageLocation?.message}
            />
          )}
        />
      </View>

      {formError ? (
        <View
          accessibilityRole="alert"
          style={{
            backgroundColor: colors.foreground,
            borderColor: colors.danger,
            borderWidth: borders.width,
            borderRadius: radius.md,
            padding: spacing.md,
          }}
        >
          <AppText variant="chip" style={{ textAlign: "center" }}>
            {formError}
          </AppText>
        </View>
      ) : null}

      <AppButton label={submitLabel} loading={isSubmitting} onPress={() => handleSubmit(submit)()} />
    </View>
  );
}
