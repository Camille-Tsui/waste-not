//   Fresh          more than 3 days left   (success)
//   Expiring soon  1 to 3 days left        (warning)
//   Expires today  0 days left             (danger)
//   Expired        past the expiry date    (danger)

export type FreshnessStatus = "fresh" | "expiring" | "today" | "expired";

export const EXPIRING_SOON_DAYS = 3;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toLocalDay(value: string | Date): Date {
  if (value instanceof Date) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }
  const [y, m, d] = value.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function daysUntil(expiry: string | Date, today: Date = new Date()): number {
  const diff = toLocalDay(expiry).getTime() - toLocalDay(today).getTime();
  return Math.round(diff / MS_PER_DAY);
}

export function getFreshnessStatus(
  expiry: string | Date,
  today: Date = new Date()
): FreshnessStatus {
  const days = daysUntil(expiry, today);
  if (days < 0) return "expired";
  if (days === 0) return "today";
  if (days <= EXPIRING_SOON_DAYS) return "expiring";
  return "fresh";
}

export function statusLabel(expiry: string | Date, today: Date = new Date()): string {
  const days = daysUntil(expiry, today);
  if (days < 0) return "Expired";
  if (days === 0) return "Expires today";
  if (days === 1) return "Tomorrow";
  return `${days} days left`;
}

export function describeExpiry(expiry: string | Date, today: Date = new Date()): string {
  const days = daysUntil(expiry, today);
  if (days < -1) return `Expired ${-days} days ago`;
  if (days === -1) return "Expired yesterday";
  if (days === 0) return "Expires today";
  if (days === 1) return "Tomorrow";
  return `${days} days left`;
}

export function formatExpiryDate(expiry: string | Date): string {
  const d = toLocalDay(expiry);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

// A "YYYY-MM-DD" string N days from today (used for mock data).
export function addDays(days: number, from: Date = new Date()): string {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
  return formatExpiryDate(d);
}
