import { supabase } from "../../lib/supabase";
import {
  cancelExpiryReminder,
  scheduleExpiryReminder,
} from "../../lib/notifications";
import { addDays } from "./freshness";

const USE_MOCK_DATA = false;
const MOCK_EMPTY = false;

export type Category = "meat" | "vegetable" | "grain" | "dairy" | "other";
export const CATEGORIES: Category[] = [
  "meat",
  "vegetable",
  "grain",
  "dairy",
  "other",
];

export type PantryItem = {
  id: string;
  name: string;
  category: Category;
  quantity: number;
  unit: string | null;
  storageLocation: string | null;
  expiryDate: string;
};

export type ScannedPantryItem = Omit<PantryItem, "expiryDate"> & {
  expiryDate: string | null;
};

export type NewPantryItem = Omit<PantryItem, "id">;

export function categoryLabel(category: Category): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

export function formatQuantity(
  item: Pick<PantryItem, "quantity" | "unit">,
): string {
  const q = String(Number(item.quantity));
  const unit =
    item.unit && item.unit.toLowerCase() !== "pcs" ? ` ${item.unit}` : "";
  return `${q}${unit}`;
}

function toPantryItem(row: any): PantryItem {
  return {
    id: String(row.id),
    name: row.name,
    category: CATEGORIES.includes(row.category) ? row.category : "other",
    quantity: Number(row.quantity ?? 1),
    unit: row.unit ?? null,
    storageLocation: row.storage_location ?? null,
    expiryDate: row.expiry_date,
  };
}

function mockItems(): PantryItem[] {
  const item = (
    id: string,
    name: string,
    category: Category,
    quantity: number,
    days: number,
    unit: string | null = null,
    storageLocation: string | null = null,
  ): PantryItem => ({
    id,
    name,
    category,
    quantity,
    unit,
    storageLocation,
    expiryDate: addDays(days),
  });

  return [
    item("1", "Milk", "dairy", 1, -2, "L", "Fridge"),
    item("2", "Bread", "grain", 1, -1, null, "Pantry"),
    item("3", "Spinach", "vegetable", 1, 0, null, "Fridge"),
    item("4", "Cheese", "dairy", 1, 1, null, "Fridge"),
    item("5", "Chicken breast", "meat", 2, 2, null, "Freezer"),
    item("6", "Yogurt", "dairy", 4, 3, null, "Fridge"),
    item("7", "Eggs", "other", 12, 4, null, "Fridge"),
    item("8", "Carrots", "vegetable", 3, 10, null, "Fridge"),
    item("9", "Rice", "grain", 500, 60, "g", "Pantry"),
  ];
}

export async function fetchPantryItems(): Promise<PantryItem[]> {
  if (USE_MOCK_DATA) return MOCK_EMPTY ? [] : mockItems();

  const { data, error } = await supabase
    .from("pantry_items")
    .select("*")
    .eq("status", "active")
    .order("expiry_date", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map(toPantryItem);
}

export async function getPantryItem(id?: string): Promise<PantryItem | null> {
  if (!id) return null;
  if (USE_MOCK_DATA) return mockItems().find((item) => item.id === id) ?? null;

  const { data, error } = await supabase
    .from("pantry_items")
    .select("*")
    .eq("id", id)
    .eq("status", "active")
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? toPantryItem(data) : null;
}

type ItemStatus = "active" | "used" | "removed";

async function setItemStatus(id: string, status: ItemStatus) {
  if (USE_MOCK_DATA) return;
  const { error } = await supabase
    .from("pantry_items")
    .update({ status })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

const ignore = () => {};

export async function markItemUsed(item: PantryItem) {
  await setItemStatus(item.id, "used");
  await cancelExpiryReminder(item.id).catch(ignore);
}

export async function removeItem(item: PantryItem) {
  await setItemStatus(item.id, "removed");
  await cancelExpiryReminder(item.id).catch(ignore);
}

export async function restoreItem(item: PantryItem) {
  await setItemStatus(item.id, "active");
  await scheduleExpiryReminder({
    id: item.id,
    name: item.name,
    expiry_date: item.expiryDate,
  }).catch(ignore);
}

const MOCK_SAVE_MESSAGE =
  "Saving is switched off while USE_MOCK_DATA is true. Set it to false in src/lib/pantry.ts.";

function toRow(item: NewPantryItem) {
  return {
    name: item.name,
    category: item.category,
    quantity: item.quantity,
    unit: item.unit,
    storage_location: item.storageLocation,
    expiry_date: item.expiryDate,
  };
}

export async function createPantryItems(items: NewPantryItem[]): Promise<void> {
  if (items.length === 0) return;
  if (USE_MOCK_DATA) throw new Error(MOCK_SAVE_MESSAGE);

  const { data, error } = await supabase
    .from("pantry_items")
    .insert(items.map(toRow))
    .select("id, name, expiry_date");
  if (error) throw new Error(error.message);

  await Promise.all(
    (data ?? []).map((row) =>
      scheduleExpiryReminder({
        id: String(row.id),
        name: row.name,
        expiry_date: row.expiry_date,
      }).catch(ignore),
    ),
  );
}

export function createPantryItem(item: NewPantryItem): Promise<void> {
  return createPantryItems([item]);
}

export async function updatePantryItem(
  id: string,
  item: NewPantryItem,
): Promise<void> {
  if (USE_MOCK_DATA) throw new Error(MOCK_SAVE_MESSAGE);

  const { data, error } = await supabase
    .from("pantry_items")
    .update(toRow(item))
    .eq("id", id)
    .select("id");
  if (error) throw new Error(error.message);
  if (!data || data.length === 0)
    throw new Error("Couldn't save: this item no longer exists.");

  await scheduleExpiryReminder({
    id,
    name: item.name,
    expiry_date: item.expiryDate,
  }).catch(ignore);
}
