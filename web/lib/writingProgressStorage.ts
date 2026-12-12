import { getWritingSectionById } from "@/lib/writingContent";
import { WRITING_LESSON_TIME_MINUTES } from "@/lib/points/xpAmounts";
import {
  isSkillViewTimeComplete,
  skillSectionPercent,
} from "@/lib/skillSectionProgress";
import type { WritingLevel } from "@/data/writings/types";
import { awardPointsActivityAsync } from "@/lib/points/award";
import { noteSkillSectionCompletion } from "@/lib/points/sectionStudyAward";

const STORAGE_KEY = "eng_writing_progress_v1";
const PASSED_EVENT = "writing-progress-changed";

export type WritingProgressEntry = {
  modelViewed?: boolean;
  modelTranslationShown?: boolean;
  modelListened?: boolean;
  practiceAllDone?: boolean;
  practiceDone?: boolean;
};

export type WritingProgressMap = Record<string, WritingProgressEntry>;

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

function readRaw(): WritingProgressMap {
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
    return parsed as WritingProgressMap;
  } catch {
    return {};
  }
}

function writeRaw(map: WritingProgressMap): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  window.dispatchEvent(new CustomEvent(PASSED_EVENT, { detail: map }));
}

export function readWritingProgress(): WritingProgressMap {
  return readRaw();
}

function awardWritingPractice(sectionId: string): void {
  void awardPointsActivityAsync(
    "WRITING_PRACTICE",
    `writing:practice:${sectionId}`,
  );
}

function awardWritingSectionIfComplete(
  sectionId: string,
  wasComplete: boolean,
): void {
  noteSkillSectionCompletion(
    `writing:section:${sectionId}`,
    wasComplete,
    isWritingSectionComplete(sectionId),
  );
}

export function markWritingModelTranslationShown(sectionId: string): void {
  const wasComplete = isWritingSectionComplete(sectionId);
  const next = { ...readRaw() };
  next[sectionId] = { ...next[sectionId], modelTranslationShown: true };
  writeRaw(next);
  awardWritingSectionIfComplete(sectionId, wasComplete);
}

export function markWritingModelListened(sectionId: string): void {
  const wasComplete = isWritingSectionComplete(sectionId);
  const next = { ...readRaw() };
  next[sectionId] = { ...next[sectionId], modelListened: true };
  writeRaw(next);
  awardWritingSectionIfComplete(sectionId, wasComplete);
}

export function markWritingPracticeAllDone(sectionId: string): void {
  const wasComplete = isWritingSectionComplete(sectionId);
  const next = { ...readRaw() };
  next[sectionId] = { ...next[sectionId], practiceAllDone: true };
  writeRaw(next);
  awardWritingSectionIfComplete(sectionId, wasComplete);
}

export function markWritingPracticeDone(
  sectionId: string,
  _correctCount: number,
): void {
  if (readRaw()[sectionId]?.practiceDone === true) {
    return;
  }
  const wasComplete = isWritingSectionComplete(sectionId);
  const next = { ...readRaw() };
  next[sectionId] = {
    ...next[sectionId],
    practiceAllDone: true,
    practiceDone: true,
  };
  writeRaw(next);
  awardWritingPractice(sectionId);
  awardWritingSectionIfComplete(sectionId, wasComplete);
}

export function clearWritingPracticeProgress(sectionId: string): void {
  const next = { ...readRaw() };
  const entry = next[sectionId];
  if (!entry) {
    return;
  }
  next[sectionId] = {
    ...entry,
    practiceAllDone: false,
    practiceDone: false,
  };
  writeRaw(next);
}

export function isWritingPracticeAllDone(sectionId: string): boolean {
  const entry = readRaw()[sectionId];
  if (!entry) {
    return false;
  }
  return entry.practiceAllDone === true || entry.practiceDone === true;
}

export function isWritingModelTranslationShown(sectionId: string): boolean {
  const entry = readRaw()[sectionId];
  if (!entry) {
    return false;
  }
  return entry.modelTranslationShown === true || entry.modelViewed === true;
}

export function isWritingModelListened(sectionId: string): boolean {
  const entry = readRaw()[sectionId];
  if (!entry) {
    return false;
  }
  return entry.modelListened === true || entry.modelViewed === true;
}

export function isWritingModelViewed(sectionId: string): boolean {
  return (
    isWritingModelTranslationShown(sectionId) &&
    isWritingModelListened(sectionId)
  );
}

export function isWritingPracticeDone(sectionId: string): boolean {
  return readRaw()[sectionId]?.practiceDone === true;
}

export function isWritingViewTimeComplete(sectionId: string): boolean {
  return isSkillViewTimeComplete(
    `writing:${sectionId}`,
    getWritingSectionById(sectionId)?.viewMinutes,
    WRITING_LESSON_TIME_MINUTES,
  );
}

export function isWritingSectionComplete(sectionId: string): boolean {
  return (
    isWritingViewTimeComplete(sectionId) && isWritingPracticeDone(sectionId)
  );
}

/** Gerekli süre dolduğu an çağrılır; alıştırma önceden bittiyse bölümü tamamlar. */
export function noteWritingViewTimeReached(sectionId: string): void {
  const id = sectionId;
  if (!isWritingPracticeDone(id)) {
    return;
  }
  noteSkillSectionCompletion(
    `writing:section:${id}`,
    false,
    isWritingSectionComplete(id),
  );
}

export function writingSectionPercent(
  sectionId: string,
  viewMinutes?: number,
): number {
  return skillSectionPercent(
    viewMinutes === undefined
      ? isWritingViewTimeComplete(sectionId)
      : isSkillViewTimeComplete(
          `writing:${sectionId}`,
          viewMinutes,
          WRITING_LESSON_TIME_MINUTES,
        ),
    isWritingPracticeDone(sectionId),
  );
}

export const WRITING_PROGRESS_EVENT = PASSED_EVENT;

export const PASSED_WRITING_LEVELS_KEY = "eng_passed_writing_levels_v1";
const LEVEL_PASSED_EVENT = "writing-level-passed-changed";

export function readPassedWritingLevels(): WritingLevel[] {
  if (!canUseStorage()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(PASSED_WRITING_LEVELS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is WritingLevel => typeof item === "string",
    );
  } catch {
    return [];
  }
}

export function markWritingLevelPassed(level: WritingLevel): void {
  if (!canUseStorage()) {
    return;
  }
  const current = new Set(readPassedWritingLevels());
  current.add(level);
  window.localStorage.setItem(
    PASSED_WRITING_LEVELS_KEY,
    JSON.stringify([...current]),
  );
  window.dispatchEvent(
    new CustomEvent(LEVEL_PASSED_EVENT, { detail: [...current] }),
  );
}

export const WRITING_LEVEL_PASSED_EVENT = LEVEL_PASSED_EVENT;

export function clearWritingProgressStorage(): void {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.removeItem(STORAGE_KEY);
  window.localStorage.removeItem(PASSED_WRITING_LEVELS_KEY);
  window.dispatchEvent(new CustomEvent(PASSED_EVENT, { detail: {} }));
  window.dispatchEvent(new CustomEvent(LEVEL_PASSED_EVENT, { detail: [] }));
}
