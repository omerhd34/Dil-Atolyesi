import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";
import type { SendNotificationEmailBody } from "@/validators/notifications.schema";

const STORAGE_SUFFIX = "notification-email-sent-ids";
const MAX_TRACKED_IDS = 200;

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function readSentIds(): string[] {
  if (!canUseStorage()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

function writeSentIds(ids: string[]): void {
  if (!canUseStorage()) {
    return;
  }
  const trimmed = ids.slice(-MAX_TRACKED_IDS);
  window.localStorage.setItem(
    migrateLocalStorageKey(STORAGE_SUFFIX),
    JSON.stringify(trimmed),
  );
  window.dispatchEvent(
    new CustomEvent(clientStorageEvent("notification-email-sent-changed")),
  );
}

export function wasNotificationEmailSent(notificationId: string): boolean {
  return readSentIds().includes(notificationId);
}

export function markNotificationEmailSent(notificationId: string): void {
  const ids = readSentIds();
  if (ids.includes(notificationId)) {
    return;
  }
  writeSentIds([...ids, notificationId]);
}

export async function requestNotificationEmail(
  body: SendNotificationEmailBody,
): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  if (wasNotificationEmailSent(body.notificationId)) {
    return;
  }

  const { useAuthStore } = await import("@/store/authStore");
  const token = useAuthStore.getState().accessToken;
  if (!token) {
    return;
  }

  const { apiRequest } = await import("@/lib/apiClient");
  try {
    await apiRequest<{ sent: true }>("/notifications/email", {
      method: "POST",
      body,
      accessToken: token,
    });
    markNotificationEmailSent(body.notificationId);
  } catch {}
}
