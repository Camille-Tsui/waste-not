import { useEffect, useRef } from "react";
import { AppState, Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import { supabase } from "./supabase";

const CHANNEL_ID = "expiry-reminders";
const REMINDER_HOUR = 9; // 9:00 a.m.
const EXPIRING_SOON_DAYS = 3;
const isWeb = Platform.OS === "web";

export type ReminderItem = {
  id: string;
  name: string;
  expiry_date: string;
};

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

function parseLocalDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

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

function reminderId(itemId: string) {
  return `expiry-${itemId}`;
}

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

export async function scheduleExpiryReminder(item: ReminderItem) {
  if (isWeb) return;
  await cancelExpiryReminder(item.id);

  const now = new Date();
  const expiry = parseLocalDate(item.expiry_date);

  const endOfExpiryDay = new Date(expiry);
  endOfExpiryDay.setHours(23, 59, 59, 999);

  let remindAt = new Date(expiry);
  remindAt.setDate(remindAt.getDate() - EXPIRING_SOON_DAYS);
  remindAt.setHours(REMINDER_HOUR, 0, 0, 0);

  if (remindAt <= now) {
    remindAt = new Date(now);
    remindAt.setHours(REMINDER_HOUR, 0, 0, 0);
    if (remindAt <= now) {
      remindAt.setDate(remindAt.getDate() + 1);
    }
  }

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

export async function cancelExpiryReminder(itemId: string) {
  if (isWeb) return;
  await Notifications.cancelScheduledNotificationAsync(reminderId(itemId));
}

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

export async function clearAllReminders() {
  if (isWeb) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
}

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

    const openItem = (response: Notifications.NotificationResponse) => {
      const tapId = response.notification.request.identifier;
      if (lastHandledTap.current === tapId) return;
      lastHandledTap.current = tapId;

      const itemId = response.notification.request.content.data?.itemId;
      if (typeof itemId === "string") {
        router.push({ pathname: "/pantry/[id]", params: { id: itemId } });
      }
    };

    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) openItem(response);
    });

    const tapListener =
      Notifications.addNotificationResponseReceivedListener(openItem);

    const appStateListener = AppState.addEventListener("change", (state) => {
      if (state === "active") syncExpiryReminders();
    });

    return () => {
      tapListener.remove();
      appStateListener.remove();
    };
  }, [userId, loading]);
}
