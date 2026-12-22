import { migrateLocalStorageKey } from "@/lib/clientStorageKeys";

export const KNOW_WORD_QUIZ_COOLDOWN_MINUTES = 15;
export const KNOW_WORD_QUIZ_COOLDOWN_MS =
  KNOW_WORD_QUIZ_COOLDOWN_MINUTES * 60 * 1000;

const STORAGE_SUFFIX = "know-word-quiz-cooldowns";

type CooldownMap = Record<string, number>;

function readMap(): CooldownMap {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
    );
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const now = Date.now();
    const result: CooldownMap = {};
    for (const [id, until] of Object.entries(parsed)) {
      if (typeof until === "number" && until > now) {
        result[id] = until;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeMap(map: CooldownMap) {
  try {
    window.localStorage.setItem(
      migrateLocalStorageKey(STORAGE_SUFFIX),
      JSON.stringify(map),
    );
  } catch {}
}

export function readKnowWordQuizCooldownUntil(wordId: string): number | null {
  return readMap()[wordId] ?? null;
}

export function startKnowWordQuizCooldown(wordId: string): number {
  const until = Date.now() + KNOW_WORD_QUIZ_COOLDOWN_MS;
  if (typeof window !== "undefined") {
    writeMap({ ...readMap(), [wordId]: until });
  }
  return until;
}

export function formatKnowWordQuizCooldown(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
