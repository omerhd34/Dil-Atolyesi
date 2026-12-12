import type { CefrLevel } from "@/data/grammar/cefrLevel";
import {
  clientStorageEvent,
  migrateLocalStorageKey,
} from "@/lib/clientStorageKeys";

const STORAGE_SUFFIX = "placement-level";
export const PLACEMENT_LEVEL_EVENT = clientStorageEvent("placement-level");

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

function canUseDom(): boolean {
  return typeof window !== "undefined";
}

function isCefrLevel(value: unknown): value is CefrLevel {
  return (
    typeof value === "string" && (LEVELS as readonly string[]).includes(value)
  );
}

function emitChanged(): void {
  if (!canUseDom()) {
    return;
  }
  window.dispatchEvent(new Event(PLACEMENT_LEVEL_EVENT));
}

export function readPlacementLevel(): CefrLevel | null {
  if (!canUseDom()) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    return isCefrLevel(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function writePlacementLevel(level: CefrLevel): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.setItem(migrateLocalStorageKey(STORAGE_SUFFIX), level);
  emitChanged();
}

export function clearPlacementLevel(): void {
  if (!canUseDom()) {
    return;
  }
  window.localStorage.removeItem(migrateLocalStorageKey(STORAGE_SUFFIX));
  emitChanged();
}

export function isLevelWithinPlacement(level: CefrLevel): boolean {
  const placement = readPlacementLevel();
  if (!placement) {
    return false;
  }
  return LEVELS.indexOf(level) <= LEVELS.indexOf(placement);
}
