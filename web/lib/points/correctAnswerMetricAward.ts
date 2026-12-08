import type { ExerciseType } from "@/data/grammar/types";
import {
  awardPointsActivityAsync,
  type AwardPointsActivityResult,
} from "@/lib/points/award";
import type { AchievementMetricReason } from "@/lib/points/achievementMetricReasons";
import type { ExercisePointsScope } from "@/hooks/useCorrectAnswerXpAward";

function sanitizeKeyPart(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "unknown";
  }
  return trimmed.replace(/[^a-z0-9:_/-]/gi, "_").slice(0, 100);
}

export function achievementMetricReasonForScope(
  scope: ExercisePointsScope,
): AchievementMetricReason | null {
  if (scope.topicId || scope.topicQuizPart) {
    return "GRAMMAR_CORRECT_ANSWER";
  }
  if (scope.vocabularyCategoryId) {
    return "VOCABULARY_CORRECT_ANSWER";
  }
  return null;
}

export function sourceKeyForGrammarCorrectAnswer(
  scope: ExercisePointsScope,
  exerciseId: string,
): string {
  const id = sanitizeKeyPart(exerciseId);
  const { topicId, vocabularyCategoryId, exerciseType, topicQuizPart } = scope;
  if (topicId && topicQuizPart) {
    return `grammar:answer:${sanitizeKeyPart(topicId)}:${topicQuizPart}:${id}`;
  }
  if (topicId) {
    return `grammar:answer:${sanitizeKeyPart(topicId)}:${exerciseType}:${id}`;
  }
  if (vocabularyCategoryId) {
    return `vocab:answer:${sanitizeKeyPart(vocabularyCategoryId)}:${exerciseType}:${id}`;
  }
  return `grammar:answer:unknown:${id}`;
}

export async function recordGrammarScopeCorrectAnswer(
  scope: ExercisePointsScope | undefined,
  exerciseId: string,
): Promise<AwardPointsActivityResult | null> {
  if (!scope) {
    return null;
  }
  const reason = achievementMetricReasonForScope(scope);
  if (!reason) {
    return null;
  }
  return awardPointsActivityAsync(
    reason,
    sourceKeyForGrammarCorrectAnswer(scope, exerciseId),
    undefined,
    undefined,
    { showXpOverlay: false, refreshAchievements: true },
  );
}

export async function recordReadingCorrectAnswer(
  sectionId: string,
  questionKey: string,
): Promise<AwardPointsActivityResult | null> {
  return awardPointsActivityAsync(
    "READING_CORRECT_ANSWER",
    `reading:answer:${sanitizeKeyPart(sectionId)}:${sanitizeKeyPart(questionKey)}`,
    undefined,
    undefined,
    { showXpOverlay: false, refreshAchievements: true },
  );
}

export async function recordListeningCorrectAnswer(
  sectionId: string,
  itemKey: string,
): Promise<AwardPointsActivityResult | null> {
  return awardPointsActivityAsync(
    "LISTENING_CORRECT_ANSWER",
    `listening:answer:${sanitizeKeyPart(sectionId)}:${sanitizeKeyPart(itemKey)}`,
    undefined,
    undefined,
    { showXpOverlay: false, refreshAchievements: true },
  );
}

export async function recordWritingCorrectAnswer(
  sectionId: string,
  itemKey: string,
): Promise<AwardPointsActivityResult | null> {
  return awardPointsActivityAsync(
    "WRITING_CORRECT_ANSWER",
    `writing:answer:${sanitizeKeyPart(sectionId)}:${sanitizeKeyPart(itemKey)}`,
    undefined,
    undefined,
    { showXpOverlay: false, refreshAchievements: true },
  );
}

export async function recordSpeakingCorrectAnswer(
  sectionId: string,
  itemKey: string,
): Promise<AwardPointsActivityResult | null> {
  return awardPointsActivityAsync(
    "SPEAKING_CORRECT_ANSWER",
    `speaking:answer:${sanitizeKeyPart(sectionId)}:${sanitizeKeyPart(itemKey)}`,
    undefined,
    undefined,
    { showXpOverlay: false, refreshAchievements: true },
  );
}
