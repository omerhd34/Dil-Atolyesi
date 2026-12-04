import type { ExerciseType } from "@/data/grammar/types";
import {
  awardPointsActivityAsync,
  type AwardPointsActivityResult,
} from "@/lib/points/award";

export type ExercisePointsScope = {
  topicId?: string;
  vocabularyCategoryId?: string;
  exerciseType: ExerciseType;
  topicQuizPart?: string;
};

function sanitizeExerciseIdForSourceKey(exerciseId: string): string {
  const trimmed = exerciseId.trim();
  if (!trimmed) {
    return "unknown";
  }
  return trimmed.replace(/[^a-z0-9:_/-]/gi, "_").slice(0, 120);
}

export async function awardExerciseCorrectAnswer(
  scope: ExercisePointsScope,
  exerciseId: string,
): Promise<AwardPointsActivityResult | null> {
  const id = sanitizeExerciseIdForSourceKey(exerciseId);
  const { topicId, vocabularyCategoryId, exerciseType, topicQuizPart } = scope;

  if (topicId && topicQuizPart) {
    return awardPointsActivityAsync(
      "GRAMMAR_TOPIC_EXAM",
      `grammar:quiz:${topicId}:${topicQuizPart}:${id}`,
      1,
      undefined,
      { showXpOverlay: false },
    );
  }

  if (topicId) {
    return awardPointsActivityAsync(
      "GRAMMAR_EXERCISE",
      `grammar:exercise:${topicId}:${exerciseType}:${id}`,
      1,
      exerciseType,
      { showXpOverlay: false },
    );
  }

  if (vocabularyCategoryId) {
    return awardPointsActivityAsync(
      "VOCABULARY_CATEGORY_EXERCISE",
      `vocab:exercise:${vocabularyCategoryId}:${exerciseType}:${id}`,
      1,
      exerciseType,
      { showXpOverlay: false },
    );
  }

  return null;
}
