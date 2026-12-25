import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import {
  resolveLegacyWorkshopHref,
  WORKSHOP_VOCABULARY_PATH,
  WORKSHOP_VOCABULARY_PRACTICE_PATH,
} from "@/lib/workshopSectionRoutes";

const APP_NOTIFICATION_TYPES = [
  "learn_missed_day",
  "streak_at_risk",
  "study_break",
  "test_ready",
  "nrg_ready",
] as const;

export type AppNotificationType = (typeof APP_NOTIFICATION_TYPES)[number];

export type AppNotification = {
  id: string;
  type: AppNotificationType;
  title: string;
  body: string;
  href: string;
  createdAt: string;
  read: boolean;
};

const NOTIFICATIONS_SUFFIX = "notifications";
const NOTIFICATIONS_DISMISSED_SUFFIX = "notifications-dismissed";
export const NOTIFICATIONS_CHANGED_EVENT = clientStorageEvent(
  "notifications-changed",
);

const NOTIFICATION_HREF_BY_TYPE: Record<AppNotificationType, string> = {
  learn_missed_day: WORKSHOP_VOCABULARY_PATH,
  streak_at_risk: WORKSHOP_PATH,
  study_break: WORKSHOP_PATH,
  test_ready: WORKSHOP_VOCABULARY_PRACTICE_PATH,
  nrg_ready: WORKSHOP_PATH,
};

export function resolveNotificationHref(
  type: AppNotificationType,
  href?: string,
): string {
  const resolved = NOTIFICATION_HREF_BY_TYPE[type] ?? href ?? "/dashboard";
  return resolveLegacyWorkshopHref(resolved);
}

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function emitNotificationsChanged(): void {
  if (!canUseStorage()) {
    return;
  }
  window.dispatchEvent(new Event(NOTIFICATIONS_CHANGED_EVENT));
}

function normalizeNotification(item: AppNotification): AppNotification {
  return {
    ...item,
    href: resolveNotificationHref(item.type, item.href),
  };
}

export function readNotifications(): AppNotification[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(NOTIFICATIONS_SUFFIX),
    );
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isAppNotification).map(normalizeNotification);
  } catch {
    return [];
  }
}

function isAppNotification(value: unknown): value is AppNotification {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    APP_NOTIFICATION_TYPES.some((type) => type === item.type) &&
    typeof item.title === "string" &&
    typeof item.body === "string" &&
    typeof item.href === "string" &&
    typeof item.createdAt === "string" &&
    typeof item.read === "boolean"
  );
}

export function writeNotifications(notifications: AppNotification[]): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(NOTIFICATIONS_SUFFIX),
    JSON.stringify(notifications),
  );
  emitNotificationsChanged();
}

function readDismissedIds(): string[] {
  if (!canUseStorage()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(NOTIFICATIONS_DISMISSED_SUFFIX),
    );
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

function rememberDismissedIds(idsToRemember: readonly string[]): void {
  if (!canUseStorage() || idsToRemember.length === 0) {
    return;
  }

  const ids = readDismissedIds().filter(
    (item) => !idsToRemember.includes(item),
  );
  ids.push(...idsToRemember);
  window.localStorage.setItem(
    migrateLocalStorageKey(NOTIFICATIONS_DISMISSED_SUFFIX),
    JSON.stringify(ids.slice(-200)),
  );
}

function rememberDismissedId(id: string): void {
  rememberDismissedIds([id]);
}

export function isNotificationKnown(id: string): boolean {
  return (
    readNotifications().some((item) => item.id === id) ||
    readDismissedIds().includes(id)
  );
}

export function ensureNotification(notification: AppNotification): {
  notifications: AppNotification[];
  created: boolean;
} {
  const normalized = normalizeNotification(notification);
  const current = readNotifications();
  if (isNotificationKnown(normalized.id)) {
    return { notifications: current, created: false };
  }

  const next = [normalized, ...current];
  writeNotifications(next);
  return { notifications: next, created: true };
}

export function upsertNotification(
  notification: AppNotification,
): AppNotification[] {
  const normalized = normalizeNotification(notification);
  const current = readNotifications();
  const index = current.findIndex((item) => item.id === normalized.id);
  const next =
    index >= 0
      ? current.map((item, i) =>
          i === index ? { ...item, ...normalized } : item,
        )
      : [normalized, ...current];

  writeNotifications(next);
  return next;
}

export function dismissNotification(id: string): AppNotification[] {
  rememberDismissedId(id);
  const next = readNotifications().filter((item) => item.id !== id);
  writeNotifications(next);
  return next;
}

export function dismissNotificationsOfType(
  type: AppNotificationType,
  exceptId: string | null = null,
): void {
  for (const item of readNotifications()) {
    if (item.type === type && item.id !== exceptId) {
      dismissNotification(item.id);
    }
  }
}

export function dismissAllNotifications(): AppNotification[] {
  const current = readNotifications();
  rememberDismissedIds(current.map((item) => item.id));
  writeNotifications([]);
  return [];
}

export function markNotificationRead(id: string): AppNotification[] {
  const next = readNotifications().map((item) =>
    item.id === id ? { ...item, read: true } : item,
  );
  writeNotifications(next);
  return next;
}

export function markAllNotificationsRead(): AppNotification[] {
  const next = readNotifications().map((item) => ({ ...item, read: true }));
  writeNotifications(next);
  return next;
}
