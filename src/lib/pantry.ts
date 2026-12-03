// The ONLY file in the Pantry feature that talks to Supabase.
// Columns come from supabase/schema.sql (#4).

import { supabase } from "../../lib/supabase";
import { addDays } from "./freshness";

// ---- Testing switch ---------------------------------------------------------
// false = read the real pantry_items table (needs a logged-in user, RLS applies)
// true  = fake items, handy to preview every status without touching the database
const USE_MOCK_DATA = false;
// With USE_MOCK_DATA = true, set this to true to preview the empty state.
const MOCK_EMPTY = false;
// -----------------------------------------------------------------------------

// Same values as the check constraint on pantry_items.category
export type Category = "meat" | "vegetable" | "grain" | "other";
export const CATEGORIES: Category[] = ["meat", "vegetable", "grain", "other"];

export type PantryItem = {
  id: string;
  name: string;
  category: Category;
  quantity: number;
  unit: string | null;
  storageLocation: string | null;
  expiryDate: string; // "YYYY-MM-DD"
};

export function categoryLabel(category: Category): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

// "3", "2 L", "500 g". The default unit "pcs" is left out ("6 Eggs", not "6 pcs Eggs").
export function formatQuantity(item: Pick<PantryItem, "quantity" | "unit">): string {
  const q = String(Number(item.quantity));
  const unit = item.unit && item.unit.toLowerCase() !== "pcs" ? ` ${item.unit}` : "";
  return `${q}${unit}`;
}

// An item before it has an id (what the Add / Edit form produces)
export type NewPantryItem = Omit<PantryItem, "id">;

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
    storageLocation: string | null = null
  ): PantryItem => ({ id, name, category, quantity, unit, storageLocation, expiryDate: addDays(days) });

  return [
    item("1", "Milk", "other", 1, -2, "L", "Fridge"),
    item("2", "Bread", "grain", 1, -1, null, "Pantry"),
    item("3", "Spinach", "vegetable", 1, 0, null, "Fridge"),
    item("4", "Cheese", "other", 1, 1, null, "Fridge"),
    item("5", "Chicken breast", "meat", 2, 2, null, "Freezer"),
    item("6", "Yogurt", "other", 4, 3, null, "Fridge"),
    item("7", "Eggs", "other", 12, 4, null, "Fridge"),
    item("8", "Carrots", "vegetable", 3, 10, null, "Fridge"),
    item("9", "Rice", "grain", 500, 60, "g", "Pantry"),
  ];
}

// Active items, soonest expiry first (RLS already limits this to the logged-in user)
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

// ---- Saving (#8) ------------------------------------------------------------

const MOCK_SAVE_MESSAGE =
  "Saving is switched off while USE_MOCK_DATA is true. Set it to false in src/lib/pantry.ts.";

// PantryItem (camelCase) -> database columns (snake_case).
// user_id is not sent: the table fills it in with the logged-in user.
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

// Adds several items in one request. #12 (Scanned Items, "save all") uses this.
export async function createPantryItems(items: NewPantryItem[]): Promise<void> {
  if (items.length === 0) return;
  if (USE_MOCK_DATA) throw new Error(MOCK_SAVE_MESSAGE);

  const { error } = await supabase.from("pantry_items").insert(items.map(toRow));
  if (error) throw new Error(error.message);
}

export function createPantryItem(item: NewPantryItem): Promise<void> {
  return createPantryItems([item]);
}

export async function updatePantryItem(id: string, item: NewPantryItem): Promise<void> {
  if (USE_MOCK_DATA) throw new Error(MOCK_SAVE_MESSAGE);

  const { data, error } = await supabase
    .from("pantry_items")
    .update(toRow(item))
    .eq("id", id)
    .select("id");
  if (error) throw new Error(error.message);
  // Row Level Security hides rows that aren't yours, so "nothing updated" means not found
  if (!data || data.length === 0) throw new Error("Couldn't save: this item no longer exists.");
}
