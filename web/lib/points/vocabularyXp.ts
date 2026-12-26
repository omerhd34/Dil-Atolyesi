import type { VocabularyWord } from "@/data/vocabulary";
import type { ExerciseType } from "@/data/grammar/types";
import { generateVocabularyExercises } from "@/lib/vocabulary/generateExercises";

export const VOCABULARY_GROUP_XP = 100;
const EXERCISES_SHARE = 0.5;

export type VocabularyGroupXp = {
  exercises: Partial<Record<ExerciseType, number>>;
  words: Record<string, number>;
};

function splitXp<Key extends string>(
  keys: readonly Key[],
  pool: number,
): Partial<Record<Key, number>> {
  const base = keys.length > 0 ? Math.floor(pool / keys.length) : 0;
  const extra = keys.length > 0 ? pool % keys.length : 0;
  return Object.fromEntries(
    keys.map((key, index) => [key, base + (index < extra ? 1 : 0)]),
  ) as Partial<Record<Key, number>>;
}

export function getVocabularyGroupXp(
  words: VocabularyWord[],
  scopeId: string,
): VocabularyGroupXp {
  const types = [
    ...new Set(
      generateVocabularyExercises(words, scopeId).map((item) => item.type),
    ),
  ];
  const exercisePool =
    types.length > 0 ? Math.round(VOCABULARY_GROUP_XP * EXERCISES_SHARE) : 0;
  return {
    exercises: splitXp(types, exercisePool),
    words: splitXp(
      words.map((word) => word.id),
      VOCABULARY_GROUP_XP - exercisePool,
    ) as Record<string, number>,
  };
}
