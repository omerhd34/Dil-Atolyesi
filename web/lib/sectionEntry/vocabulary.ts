import type { VocabularyCategory } from "@/data/vocabulary";
import {
  EXERCISE_DRAFT_EVENT,
  readLinearSession,
} from "@/lib/exerciseDraftStorage";
import { VOCABULARY_EXERCISE_XP_BY_TYPE } from "@/lib/points/xpAmounts";
import type {
  SectionEntry,
  SectionEntrySource,
} from "@/lib/sectionEntry/types";
import { groupVocabularyWords } from "@/lib/vocabulary/wordGroups";
import {
  VOCABULARY_EXERCISE_PROGRESS_CHANGED_EVENT,
  getCompletedVocabularyExerciseTypes,
} from "@/lib/vocabularyExerciseProgressStorage";
import {
  vocabularyExerciseProgressKey,
  vocabularyGroupExerciseScopeId,
} from "@/lib/vocabularySectionProgress";

function hasStartedExercises(scopeId: string): boolean {
  if (getCompletedVocabularyExerciseTypes(scopeId).length > 0) {
    return true;
  }
  const progressKey = vocabularyExerciseProgressKey(scopeId);
  return Object.keys(VOCABULARY_EXERCISE_XP_BY_TYPE).some((type) =>
    readLinearSession(`${progressKey}:${type}`)?.slots.some(
      (slot) => slot.checked,
    ),
  );
}

const vocabularyEntrySource: SectionEntrySource = {
  scope: "vocabulary",
  events: [VOCABULARY_EXERCISE_PROGRESS_CHANGED_EVENT, EXERCISE_DRAFT_EVENT],
  hasProgress: hasStartedExercises,
};

export function vocabularyGroupEntry(
  categoryId: string,
  groupNumber: number,
  started = false,
  pending = false,
): SectionEntry {
  return {
    source: vocabularyEntrySource,
    id: vocabularyGroupExerciseScopeId(categoryId, groupNumber),
    open: started || undefined,
    pending,
  };
}

export function vocabularyCategoryEntry(
  category: VocabularyCategory,
  started = false,
  pending = false,
): SectionEntry | undefined {
  const groups = groupVocabularyWords(category.words, category.priority);
  return groups.length === 1
    ? vocabularyGroupEntry(category.id, groups[0].number, started, pending)
    : undefined;
}
