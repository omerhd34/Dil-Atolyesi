export type NotificationPreferences = {
  quizReady: boolean;
  learnMissedDay: boolean;
  emailNotify: boolean;
  browserPush: boolean;
};

import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";

const STORAGE_SUFFIX = "notification-preferences";
export const NOTIFICATION_PREFERENCES_CHANGED_EVENT = clientStorageEvent(
  "notification-preferences-changed",
);

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  quizReady: true,
  learnMissedDay: true,
  emailNotify: false,
  browserPush: false,
};

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function emitChanged(preferences: NotificationPreferences): void {
  if (!canUseStorage()) {
    return;
  }
  window.dispatchEvent(
    new CustomEvent(NOTIFICATION_PREFERENCES_CHANGED_EVENT, {
      detail: preferences,
    }),
  );
}

function mergeNotificationPreferences(
  partial: Record<string, unknown>,
): NotificationPreferences | null {
  if (
    typeof partial.quizReady !== "boolean" ||
    typeof partial.learnMissedDay !== "boolean" ||
    typeof partial.browserPush !== "boolean"
  ) {
    return null;
  }

  return {
    quizReady: partial.quizReady,
    learnMissedDay: partial.learnMissedDay,
    browserPush: partial.browserPush,
    emailNotify:
      typeof partial.emailNotify === "boolean"
        ? partial.emailNotify
        : DEFAULT_NOTIFICATION_PREFERENCES.emailNotify,
  };
}

function isNotificationPreferences(
  value: unknown,
): value is NotificationPreferences {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.quizReady === "boolean" &&
    typeof item.learnMissedDay === "boolean" &&
    typeof item.emailNotify === "boolean" &&
    typeof item.browserPush === "boolean"
  );
}

export function readNotificationPreferences(): NotificationPreferences {
  if (!canUseStorage()) {
    return DEFAULT_NOTIFICATION_PREFERENCES;
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    if (!raw) {
      return DEFAULT_NOTIFICATION_PREFERENCES;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isNotificationPreferences(parsed)) {
      if (typeof parsed === "object" && parsed !== null) {
        const merged = mergeNotificationPreferences(
          parsed as Record<string, unknown>,
        );
        if (merged) {
          return merged;
        }
      }
      return DEFAULT_NOTIFICATION_PREFERENCES;
    }
    return parsed;
  } catch {
    return DEFAULT_NOTIFICATION_PREFERENCES;
  }
}

export function writeNotificationPreferences(
  preferences: NotificationPreferences,
): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(STORAGE_SUFFIX),
    JSON.stringify(preferences),
  );
  emitChanged(preferences);
}

export function updateNotificationPreferences(
  patch: Partial<NotificationPreferences>,
): NotificationPreferences {
  const next = { ...readNotificationPreferences(), ...patch };
  writeNotificationPreferences(next);
  return next;
}
