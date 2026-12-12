import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";

const STORAGE_SUFFIX = "skill-view-time";
export const SKILL_VIEW_TIME_CHANGED_EVENT = clientStorageEvent(
  "skill-view-time-changed",
);

type SkillViewTimeMap = Record<string, { viewMs?: number }>;

function canUseDom(): boolean {
  return typeof window !== "undefined";
}

function readAll(): SkillViewTimeMap {
  if (!canUseDom()) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") {
      return {};
    }
    return parsed as SkillViewTimeMap;
  } catch {
    return {};
  }
}

function writeAll(map: SkillViewTimeMap): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.setItem(
    migrateLocalStorageKey(STORAGE_SUFFIX),
    JSON.stringify(map),
  );
  window.dispatchEvent(new Event(SKILL_VIEW_TIME_CHANGED_EVENT));
}

export function getSkillViewMs(storageKey: string, requiredMs: number): number {
  const viewMs = readAll()[storageKey]?.viewMs ?? 0;
  return Math.min(requiredMs, Math.max(0, viewMs));
}

export function getSkillViewRemainingMs(
  storageKey: string,
  requiredMs: number,
): number {
  return Math.max(0, requiredMs - getSkillViewMs(storageKey, requiredMs));
}

export function addSkillViewMs(
  storageKey: string,
  deltaMs: number,
  requiredMs: number,
): void {
  if (deltaMs <= 0 || requiredMs <= 0) {
    return;
  }
  const all = readAll();
  const current = getSkillViewMs(storageKey, requiredMs);
  if (current >= requiredMs) {
    return;
  }
  const nextMs = Math.min(requiredMs, current + deltaMs);
  writeAll({
    ...all,
    [storageKey]: { viewMs: nextMs },
  });
}
