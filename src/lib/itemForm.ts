// Validation and conversions for the Add / Advanced Edit form (#8).
// The form keeps every field as text (what the user typed); toPayload() turns it into
// the numbers and nulls the database wants.

import { z } from "zod";
import type { NewPantryItem, PantryItem } from "./pantry";

// "2026-12-05" must be a REAL calendar day (rejects 2026-02-31 and 2026-13-01).
export function isValidIsoDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (year < 2000 || year > 2100) return false;
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

// "2,5" (comma) and "2.5" both work
export function parseQuantity(value: string): number {
  return Number(value.trim().replace(",", "."));
}

// Types digits only, the dashes are added for you: "20261205" -> "2026-12-05"
export function formatDateInput(text: string): string {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
}

export const itemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(60, "Name must be 60 characters or fewer"),
  category: z.enum(["meat", "vegetable", "grain", "dairy", "other"]),
  quantity: z
    .string()
    .trim()
    .min(1, "Quantity is required")
    .refine((v) => Number.isFinite(parseQuantity(v)) && parseQuantity(v) > 0, "Enter a number greater than 0")
    .refine((v) => !(parseQuantity(v) > 100000), "That quantity is too large"),
  unit: z.string().trim().max(15, "Unit must be 15 characters or fewer"),
  storageLocation: z.string().trim().max(40, "Storage must be 40 characters or fewer"),
  expiryDate: z
    .string()
    .trim()
    .min(1, "Expiration date is required")
    .refine(isValidIsoDate, "Enter a real date as YYYY-MM-DD"),
});

export type ItemFormValues = z.infer<typeof itemSchema>;

// Blank form for Add Item
export function emptyItemValues(): ItemFormValues {
  return { name: "", category: "other", quantity: "1", unit: "", storageLocation: "", expiryDate: "" };
}

// Fills the form from an existing item (Edit Item)
export function valuesFromItem(item: PantryItem): ItemFormValues {
  return {
    name: item.name,
    category: item.category,
    quantity: String(Number(item.quantity)),
    unit: item.unit ?? "",
    storageLocation: item.storageLocation ?? "",
    expiryDate: item.expiryDate,
  };
}

// Form text -> what gets saved
export function toPayload(values: ItemFormValues): NewPantryItem {
  return {
    name: values.name.trim(),
    category: values.category,
    quantity: parseQuantity(values.quantity),
    unit: values.unit.trim() || null,
    storageLocation: values.storageLocation.trim() || null,
    expiryDate: values.expiryDate.trim(),
  };
}
