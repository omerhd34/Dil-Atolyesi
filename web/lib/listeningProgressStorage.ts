import { getListeningSectionById } from "@/lib/listeningContent";
import { LISTENING_LESSON_TIME_MINUTES } from "@/lib/points/xpAmounts";
import {
  isSkillViewTimeComplete,
  skillSectionPercent,
} from "@/lib/skillSectionProgress";
import type { ListeningLevel } from "@/data/listenings/types";
import { awardPointsActivityAsync } from "@/lib/points/award";
import { noteSkillSectionCompletion } from "@/lib/points/sectionStudyAward";

const STORAGE_KEY = "eng_listening_progress_v1";
const PASSED_EVENT = "listening-progress-changed";

export type ListeningProgressEntry = {
  listened?: boolean;
  practiceDone?: boolean;
};

export type ListeningProgressMap = Record<string, ListeningProgressEntry>;

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function readRaw(): ListeningProgressMap {
  if (!canUseStorage()) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") {
      return {};
    }
    return parsed as ListeningProgressMap;
  } catch {
    return {};
  }
}

function writeRaw(map: ListeningProgressMap): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent(PASSED_EVENT, { detail: map }));
}

export function readListeningProgress(): ListeningProgressMap {
  return readRaw();
}

function awardListeningSectionIfComplete(
  sectionId: string,
  wasComplete: boolean,
): void {
  noteSkillSectionCompletion(
    `listening:section:${sectionId}`,
    wasComplete,
    isListeningSectionComplete(sectionId),
  );
}

function awardListeningPractice(sectionId: string): void {
  if (!isListeningListened(sectionId) || !isListeningPracticeDone(sectionId)) {
    return;
  }
  void awardPointsActivityAsync(
    "LISTENING_PRACTICE",
    `listening:practice:${sectionId}`,
  );
}

export function markListeningListened(sectionId: string): void {
  if (isListeningListened(sectionId)) {
    return;
  }
  const wasComplete = isListeningSectionComplete(sectionId);
  const next = { ...readRaw() };
  next[sectionId] = { ...next[sectionId], listened: true };
  writeRaw(next);
  awardListeningPractice(sectionId);
  awardListeningSectionIfComplete(sectionId, wasComplete);
}

export function markListeningPracticeDone(
  sectionId: string,
  _correctCount: number,
): void {
  if (isListeningPracticeDone(sectionId)) {
    return;
  }
  const wasComplete = isListeningSectionComplete(sectionId);
  const next = { ...readRaw() };
  next[sectionId] = { ...next[sectionId], practiceDone: true };
  writeRaw(next);
  awardListeningPractice(sectionId);
  awardListeningSectionIfComplete(sectionId, wasComplete);
}

export function isListeningListened(sectionId: string): boolean {
  return readRaw()[sectionId]?.listened === true;
}

export function isListeningPracticeDone(sectionId: string): boolean {
  return readRaw()[sectionId]?.practiceDone === true;
}

export function isListeningViewTimeComplete(sectionId: string): boolean {
  return isSkillViewTimeComplete(
    `listening:${sectionId}`,
    getListeningSectionById(sectionId)?.viewMinutes,
    LISTENING_LESSON_TIME_MINUTES,
  );
}

export function isListeningSectionComplete(sectionId: string): boolean {
  return (
    isListeningViewTimeComplete(sectionId) &&
    isListeningPracticeDone(sectionId) &&
    isListeningListened(sectionId)
  );
}

/** Gerekli süre dolduğu an çağrılır; alıştırma önceden bittiyse bölümü tamamlar. */
export function noteListeningViewTimeReached(sectionId: string): void {
  const id = sectionId;
  if (!isListeningPracticeDone(id)) {
    return;
  }
  noteSkillSectionCompletion(
    `listening:section:${id}`,
    false,
    isListeningSectionComplete(id),
  );
}

export function listeningSectionPercent(
  sectionId: string,
  viewMinutes?: number,
): number {
  return skillSectionPercent(
    viewMinutes === undefined
      ? isListeningViewTimeComplete(sectionId)
      : isSkillViewTimeComplete(
          `listening:${sectionId}`,
          viewMinutes,
          LISTENING_LESSON_TIME_MINUTES,
        ),
    isListeningPracticeDone(sectionId),
  );
}

export const LISTENING_PROGRESS_EVENT = PASSED_EVENT;

export const PASSED_LISTENING_LEVELS_KEY = "eng_passed_listening_levels_v1";
const LEVEL_PASSED_EVENT = "listening-level-passed-changed";

export function readPassedListeningLevels(): ListeningLevel[] {
  if (!canUseStorage()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(PASSED_LISTENING_LEVELS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is ListeningLevel => typeof item === "string",
    );
  } catch {
    return [];
  }
}

export function markListeningLevelPassed(level: ListeningLevel): void {
  if (!canUseStorage()) {
    return;
  }
  const current = new Set(readPassedListeningLevels());
  current.add(level);
  window.localStorage.setItem(
    PASSED_LISTENING_LEVELS_KEY,
    JSON.stringify([...current]),
  );
  window.dispatchEvent(
    new CustomEvent(LEVEL_PASSED_EVENT, { detail: [...current] }),
  );
}

export const LISTENING_LEVEL_PASSED_EVENT = LEVEL_PASSED_EVENT;

export function clearListeningProgressStorage(): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem(PASSED_LISTENING_LEVELS_KEY);
  window.dispatchEvent(new CustomEvent(PASSED_EVENT, { detail: {} }));
  window.dispatchEvent(new CustomEvent(LEVEL_PASSED_EVENT, { detail: [] }));
}
