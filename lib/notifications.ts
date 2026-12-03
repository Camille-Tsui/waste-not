import { useEffect, useRef } from "react";
import { AppState, Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { supabase } from "./supabase";

// ---------------------------------------------------------------------
// Expiry reminders (Issue #14, User Story 3)
//
// How it works:
//  - Each item gets ONE local notification at 9:00 a.m. on the day it
//    becomes "Expiring soon" (3 days before its expiry date).
//  - If that time has already passed, it is moved to the next 9:00 a.m.
//    (as long as the item has not expired yet).
//  - Every time the app opens (or comes back to the foreground), all
//    reminders are rebuilt from the user's active items in Supabase, so
//    items added from ANY screen (Add Item, Scanner) get a reminder.
//  - Tapping a reminder opens that item's details (/pantry/[id]).
//  - Notifications do not work on the web version, so everything here
//    does nothing on web.
// ---------------------------------------------------------------------

const CHANNEL_ID = "expiry-reminders";
const REMINDER_HOUR = 9; // 9:00 a.m.
const EXPIRING_SOON_DAYS = 3; // same rule as the "Expiring soon" chip
const isWeb = Platform.OS === "web";

export type ReminderItem = {
  id: string;
  name: string;
  expiry_date: string; // "YYYY-MM-DD" from Supabase
};

// Show reminders as a banner even when the app is open
if (!isWeb) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

// "2026-12-05" -> Dec 5, 2026 at midnight in the phone's time zone.
// (new Date("2026-12-05") would use UTC and can shift the day.)
function parseLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Whole days between `from` and the expiry date (0 = today)
function daysUntil(expiry: Date, from: Date) {
  const fromDay = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.round(
    (expiry.getTime() - fromDay.getTime()) / (24 * 60 * 60 * 1000),
  );
}

function describeDays(days: number) {
  if (days <= 0) return "expires today";
  if (days === 1) return "expires tomorrow";
  return `expires in ${days} days`;
}

// Each item's reminder has a fixed id, so it can be replaced or cancelled
function reminderId(itemId: string) {
  return `expiry-${itemId}`;
}

// Ask for permission (and create the Android channel). Returns true if allowed.
export async function requestNotificationPermission(): Promise<boolean> {
  if (isWeb) return false;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: "Expiry reminders",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

// Schedule (or replace) the reminder for one item
export async function scheduleExpiryReminder(item: ReminderItem) {
  if (isWeb) return;
  await cancelExpiryReminder(item.id);

  const now = new Date();
  const expiry = parseLocalDate(item.expiry_date);

  // Last moment the item is still good: end of its expiry day
  const endOfExpiryDay = new Date(expiry);
  endOfExpiryDay.setHours(23, 59, 59, 999);

  // Normal reminder time: 9 a.m., 3 days before expiry
  let remindAt = new Date(expiry);
  remindAt.setDate(remindAt.getDate() - EXPIRING_SOON_DAYS);
  remindAt.setHours(REMINDER_HOUR, 0, 0, 0);

  // Already past that time? Use the next 9 a.m. instead
  if (remindAt <= now) {
    remindAt = new Date(now);
    remindAt.setHours(REMINDER_HOUR, 0, 0, 0);
    if (remindAt <= now) {
      remindAt.setDate(remindAt.getDate() + 1);
    }
  }

  // Don't remind about items that will have expired by then
  if (remindAt > endOfExpiryDay) return;

  await Notifications.scheduleNotificationAsync({
    identifier: reminderId(item.id),
    content: {
      title: "Expiring soon",
      body: `${item.name} ${describeDays(daysUntil(expiry, remindAt))}. Use it before it goes to waste!`,
      data: { itemId: item.id },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: remindAt,
      channelId: CHANNEL_ID,
    },
  });
}

// Cancel one item's reminder (e.g. when it is marked used or removed)
export async function cancelExpiryReminder(itemId: string) {
  if (isWeb) return;
  await Notifications.cancelScheduledNotificationAsync(reminderId(itemId));
}

// Rebuild all reminders from the user's active items
export async function syncExpiryReminders() {
  if (isWeb) return;

  const { data, error } = await supabase
    .from("pantry_items")
    .select("id, name, expiry_date")
    .eq("status", "active");

  if (error || !data) {
    console.warn("Could not load items for reminders:", error?.message);
    return;
  }

  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const item of data as ReminderItem[]) {
    await scheduleExpiryReminder(item);
  }
}

// Remove every scheduled reminder (used on log out)
export async function clearAllReminders() {
  if (isWeb) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}

// Demo/testing helper: a reminder that appears in 5 seconds
export async function sendTestReminder() {
  if (isWeb) return;
  const allowed = await requestNotificationPermission();
  if (!allowed) return;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Expiring soon",
      body: "Test item expires tomorrow. Use it before it goes to waste!",
      data: { itemId: "test" },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      channelId: CHANNEL_ID,
    },
  });
}

// Hook used once in the root layout.
// - logged in:  ask permission, sync reminders, re-sync when the app is reopened,
//               and open the item when a reminder is tapped
// - logged out: clear all reminders (so the next user doesn't get them)
export function useExpiryReminders(
  userId: string | undefined,
  loading: boolean,
) {
  const lastHandledTap = useRef<string | null>(null);

  useEffect(() => {
    if (isWeb || loading) return;

    if (!userId) {
      clearAllReminders();
      return;
    }

    requestNotificationPermission().then((granted) => {
      if (granted) syncExpiryReminders();
    });

    // Tapping a reminder opens the item's details screen
    const openItem = (response: Notifications.NotificationResponse) => {
      const tapId = response.notification.request.identifier;
      if (lastHandledTap.current === tapId) return; // already handled
      lastHandledTap.current = tapId;

      const itemId = response.notification.request.content.data?.itemId;
      if (typeof itemId === "string") {
        router.push({ pathname: "/pantry/[id]", params: { id: itemId } });
      }
    };

    // App was closed and opened by tapping a reminder
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) openItem(response);
    });

    // App was open (or in the background) when the reminder was tapped
    const tapListener =
      Notifications.addNotificationResponseReceivedListener(openItem);

    // Re-sync whenever the app comes back to the foreground
    const appStateListener = AppState.addEventListener("change", (state) => {
      if (state === "active") syncExpiryReminders();
    });

    return () => {
      tapListener.remove();
      appStateListener.remove();
    };
  }, [userId, loading]);
}
