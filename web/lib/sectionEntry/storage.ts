import { apiRequest } from "@/lib/apiClient";
import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";
import { sectionUnlockKey, type UnlockScope } from "@/lib/sectionEntry/scopes";
import { useAuthStore } from "@/store/authStore";

const STORAGE_SUFFIX = "section-unlocks";
export const SECTION_UNLOCK_EVENT = clientStorageEvent("section-unlocks");

let syncedUserId: string | null = null;

function currentUserId(): string | null {
  return useAuthStore.getState().user?.id ?? null;
}

function stringsOf(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function readKeys(): string[] {
  const userId = currentUserId();
  if (typeof window === "undefined" || !userId) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (!parsed || typeof parsed !== "object") {
      return [];
    }
    const cache = parsed as { userId?: unknown; keys?: unknown };
    return cache.userId === userId ? stringsOf(cache.keys) : [];
  } catch {
    return [];
  }
}

function notify(): void {
  window.dispatchEvent(new Event(SECTION_UNLOCK_EVENT));
}

function writeKeys(keys: readonly string[]): void {
  const userId = currentUserId();
  if (typeof window === "undefined" || !userId) {
    return;
  }
  try {
    window.localStorage.setItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
      JSON.stringify({ userId, keys }),
    );
  } catch {}
  notify();
}

export function isSectionUnlockReady(): boolean {
  const userId = currentUserId();
  return userId !== null && syncedUserId === userId;
}

export function isSectionUnlockStored(scope: UnlockScope, id: string): boolean {
  return readKeys().includes(sectionUnlockKey(scope, id));
}

export function storeSectionUnlock(scope: UnlockScope, id: string): void {
  if (!isSectionUnlockStored(scope, id)) {
    writeKeys([...readKeys(), sectionUnlockKey(scope, id)]);
  }
}

export function clearSectionUnlocks(scope: UnlockScope): void {
  writeKeys(readKeys().filter((key) => !key.startsWith(`${scope}/`)));
}

export async function syncSectionUnlocks(userId: string): Promise<void> {
  if (syncedUserId === userId) {
    return;
  }
  notify();
  let sections: string[] = [];
  try {
    const result = await apiRequest<{ sections: string[] }>(
      "/gamification/unlocks",
      { accessToken: useAuthStore.getState().accessToken },
    );
    sections = result.sections;
  } catch {}
  if (currentUserId() !== userId) {
    return;
  }
  syncedUserId = userId;
  writeKeys([...new Set([...readKeys(), ...sections])]);
}
