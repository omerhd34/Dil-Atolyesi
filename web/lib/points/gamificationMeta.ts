import { DAILY_TASKS } from "@/lib/gamification/rules";
import type { PointsEventReason } from "@/lib/points/reasons";

type DailyTask = (typeof DAILY_TASKS)[number];

export type PointsGamificationMeta = {
  dailyTask?: DailyTask;
};

const VOCABULARY_REASONS = new Set<PointsEventReason>([
  "VOCABULARY_LEARN",
  "VOCABULARY_WORDS_TIME",
  "VOCABULARY_TEST_ANSWER",
  "VOCABULARY_TEST_COMPLETE",
  "VOCABULARY_CATEGORY_EXERCISE",
]);

const GRAMMAR_REASONS = new Set<PointsEventReason>([
  "GRAMMAR_LESSON_TIME",
  "GRAMMAR_EXERCISE",
  "GRAMMAR_TOPIC_EXAM",
  "GRAMMAR_LEVEL_EXAM",
]);

const SKILLS_REASONS = new Set<PointsEventReason>([
  "READING_PRACTICE",
  "READING_EXAM",
  "LISTENING_PRACTICE",
  "WRITING_PRACTICE",
  "SPEAKING_PRACTICE",
  "READING_LESSON_TIME",
  "LISTENING_LESSON_TIME",
  "WRITING_LESSON_TIME",
  "SPEAKING_LESSON_TIME",
]);

export function gamificationMetaForReason(
  reason: PointsEventReason,
  sourceKey?: string,
): PointsGamificationMeta {
  if (reason === "SECTION_STUDY_COMPLETE") {
    if (sourceKey?.startsWith("grammar:")) {
      return { dailyTask: "grammar" };
    }
    if (sourceKey?.startsWith("vocabulary:")) {
      return { dailyTask: "vocabulary" };
    }
    return { dailyTask: "skills" };
  }
  if (reason === "GAME_COMPLETE") {
    return { dailyTask: "game" };
  }
  if (VOCABULARY_REASONS.has(reason)) {
    return { dailyTask: "vocabulary" };
  }
  if (GRAMMAR_REASONS.has(reason)) {
    return { dailyTask: "grammar" };
  }
  if (SKILLS_REASONS.has(reason)) {
    return { dailyTask: "skills" };
  }
  return {};
}
