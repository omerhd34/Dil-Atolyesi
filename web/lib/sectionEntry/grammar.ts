import {
  combinedExerciseStorageId,
  getCombinedExerciseById,
} from "@/data/combinedExercises";
import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import { computeCombinedExerciseProgress } from "@/lib/combinedExerciseProgress";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import type {
  SectionEntry,
  SectionEntrySource,
} from "@/lib/sectionEntry/types";
import {
  computeDisplayedTopicProgress,
  hasTopicProgressWork,
} from "@/lib/topicCardProgress";
import {
  canAccessCombinedExercise,
  canAccessGrammarTopicOrExam,
} from "@/lib/topicItemAccess";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";

const REVIEW_PREFIX = combinedExerciseStorageId("");

function reviewIdOf(id: string): string | null {
  return id.startsWith(REVIEW_PREFIX) ? id.slice(REVIEW_PREFIX.length) : null;
}

function hasOpened(id: string): boolean {
  const reviewId = reviewIdOf(id);
  if (reviewId !== null) {
    const combined = getCombinedExerciseById(reviewId);
    return Boolean(combined && computeCombinedExerciseProgress(combined) > 0);
  }
  return (
    Boolean(getDashboardTopicById(id)?.isExam) ||
    !hasTopicProgressWork(id) ||
    computeDisplayedTopicProgress(id) > 0
  );
}

const grammarEntrySource: SectionEntrySource = {
  scope: "grammar",
  events: [TOPIC_PROGRESS_CHANGED_EVENT, EXERCISE_DRAFT_EVENT],
  hasProgress: hasOpened,
  canCharge: (id) => {
    const reviewId = reviewIdOf(id);
    return reviewId === null
      ? canAccessGrammarTopicOrExam(id)
      : canAccessCombinedExercise(reviewId);
  },
};

export function grammarTopicEntry(
  topicId: string,
  open?: boolean,
): SectionEntry {
  return { source: grammarEntrySource, id: topicId, open };
}

export function grammarReviewEntry(
  combinedId: string,
  open?: boolean,
): SectionEntry {
  return grammarTopicEntry(combinedExerciseStorageId(combinedId), open);
}
