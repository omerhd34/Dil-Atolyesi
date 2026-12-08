import { migrateLocalStorageKey } from "@/lib/clientStorageKeys";
import {
  formatLocalDateKey,
  getLocalTimeSlotMs,
  resolveLocalTimeZone,
} from "@/lib/localDateTime";
import { readNotifications } from "@/lib/notificationsStorage";
import { LEARN_WORD_LOCK_MS } from "@/lib/vocabularyLimits";

export const LEARN_MISSED_NOTIFY_HOUR = 10;
export const LEARN_MISSED_NOTIFY_MINUTE = 0;

export type LearnMissedDayInput = {
  nowMs: number;
  lastSelectedAt: string | null;
  learnUnlockedAt: string | null;
  lockedUntil: string | null;
  accountCreatedAt: string | null;
  timeZone?: string;
};

export type LearnMissedDayNotice = {
  id: string;
  anchorMs: number;
  notifyAtMs: number;
};

const LAST_NOTIFIED_SUFFIX = "learn-missed-last-notified-at";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function parseTime(value: string | null): number | null {
  if (!value) {
    return null;
  }

  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? null : parsed;
}

export function getLastLearnMissedNotifiedAt(): number | null {
  if (!canUseStorage()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(LAST_NOTIFIED_SUFFIX),
    );
    if (!raw) {
      return null;
    }
    const parsed = Date.parse(raw);
    return Number.isNaN(parsed) ? null : parsed;
  } catch {
    return null;
  }
}

export function markLearnMissedNotified(atMs: number): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(LAST_NOTIFIED_SUFFIX),
    new Date(atMs).toISOString(),
  );
}

export function wasLearnMissedNotifiedToday(
  nowMs: number,
  timeZone: string = resolveLocalTimeZone(),
): boolean {
  let last = getLastLearnMissedNotifiedAt();

  if (last == null) {
    for (const item of readNotifications()) {
      if (item.type !== "learn_missed_day") {
        continue;
      }
      const created = Date.parse(item.createdAt);
      if (Number.isNaN(created)) {
        continue;
      }
      if (last == null || created > last) {
        last = created;
      }
    }
    if (last != null) {
      markLearnMissedNotified(last);
    }
  }

  if (last == null) {
    return false;
  }

  const todayKey = formatLocalDateKey(new Date(nowMs), timeZone);
  const lastKey = formatLocalDateKey(new Date(last), timeZone);
  return todayKey === lastKey;
}

export function getLearnMissedDayNoticeAtSlot(
  input: LearnMissedDayInput,
  slotHour: number,
  slotMinute: number,
  slotId?: string,
): LearnMissedDayNotice | null {
  if (input.lockedUntil) {
    return null;
  }

  const timeZone = input.timeZone ?? resolveLocalTimeZone();

  const notifyAtMs = getLocalTimeSlotMs(
    input.nowMs,
    slotHour,
    slotMinute,
    timeZone,
  );
  if (notifyAtMs == null) {
    return null;
  }

  const lastSelectedMs = parseTime(input.lastSelectedAt);
  const unlockedMs = parseTime(input.learnUnlockedAt);
  const createdMs = parseTime(input.accountCreatedAt);

  let anchor: number | null = null;
  if (
    unlockedMs != null &&
    (lastSelectedMs == null || unlockedMs >= lastSelectedMs)
  ) {
    anchor = unlockedMs;
  } else if (lastSelectedMs != null) {
    anchor = lastSelectedMs;
  } else {
    anchor = createdMs;
  }

  if (anchor == null) {
    return null;
  }

  const elapsed = notifyAtMs - anchor;
  if (elapsed < LEARN_WORD_LOCK_MS) {
    return null;
  }

  const dateKey = formatLocalDateKey(new Date(notifyAtMs), timeZone);
  const suffix = slotId ? `-${slotId}` : "";
  return {
    id: `learn-missed-${dateKey}${suffix}`,
    anchorMs: anchor,
    notifyAtMs,
  };
}

export function getLearnMissedDayNotice(
  input: LearnMissedDayInput,
): LearnMissedDayNotice | null {
  return getLearnMissedDayNoticeAtSlot(
    input,
    LEARN_MISSED_NOTIFY_HOUR,
    LEARN_MISSED_NOTIFY_MINUTE,
  );
}
