import {
  getVocabularyCategoryById,
  getVocabularyWordById,
  type VocabularyCategory,
} from "@/data/vocabulary";
import type { ExerciseType } from "@/data/grammar/types";
import type { PointsEventReason } from "@/lib/points/reasons";
import {
  getVocabularyGroupXp,
  type VocabularyGroupXp,
} from "@/lib/points/vocabularyXp";
import { groupVocabularyWords } from "@/lib/vocabulary/wordGroups";
import { vocabularyGroupExerciseScopeId } from "@/lib/vocabularySectionProgress";

const LEARN_KEY = /^vocab:learn:(.+)$/;
const EXERCISE_KEY = /^vocab:exercise-type:(.+):g(\d+):([a-z_]+)(?:~m\d+)?$/;

const groupXpCache = new Map<string, VocabularyGroupXp>();

function findGroupXp(
  category: VocabularyCategory,
  matches: (group: { number: number; words: { id: string }[] }) => boolean,
): VocabularyGroupXp | null {
  const group = groupVocabularyWords(category.words, category.priority).find(
    matches,
  );
  if (!group) {
    return null;
  }
  const scopeId = vocabularyGroupExerciseScopeId(category.id, group.number);
  const cached = groupXpCache.get(scopeId);
  if (cached) {
    return cached;
  }
  const xp = getVocabularyGroupXp(group.words, scopeId);
  groupXpCache.set(scopeId, xp);
  return xp;
}

export function resolveVocabularyPointsAmount(
  reason: PointsEventReason,
  sourceKey: string,
): number | null {
  if (reason === "VOCABULARY_LEARN") {
    const wordId = LEARN_KEY.exec(sourceKey)?.[1];
    const found = wordId ? getVocabularyWordById(wordId) : undefined;
    if (!wordId || !found) {
      return 0;
    }
    const xp = findGroupXp(found.category, (group) =>
      group.words.some((word) => word.id === wordId),
    );
    return xp?.words[wordId] ?? 0;
  }

  if (reason === "VOCABULARY_CATEGORY_EXERCISE") {
    const match = EXERCISE_KEY.exec(sourceKey);
    if (!match) {
      return null;
    }
    const category = getVocabularyCategoryById(match[1]);
    const xp = category
      ? findGroupXp(category, (group) => group.number === Number(match[2]))
      : null;
    return xp?.exercises[match[3] as ExerciseType] ?? 0;
  }

  return null;
}
