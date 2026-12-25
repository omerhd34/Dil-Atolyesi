"use client";

import { useEffect, useState } from "react";
import type { VocabularyCategory } from "@/data/vocabulary";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import { VOCABULARY_ACTIVITY_EVENT } from "@/lib/vocabularyActivityStorage";
import { vocabularySectionPercent } from "@/lib/vocabularySectionProgress";
import { VOCABULARY_WORDS_TIME_CHANGED_EVENT } from "@/lib/vocabularyWordsTimeStorage";
import { VOCABULARY_EXERCISE_PROGRESS_CHANGED_EVENT } from "@/lib/vocabularyExerciseProgressStorage";

export function useVocabularySectionPercents(
  categories: readonly VocabularyCategory[],
  knownWordIds: ReadonlySet<string>,
): Record<string, number> {
  const [percents, setPercents] = useState<Record<string, number>>({});

  useEffect(() => {
    function refresh() {
      setPercents(
        Object.fromEntries(
          categories.map((category) => [
            category.id,
            vocabularySectionPercent(category, knownWordIds),
          ]),
        ),
      );
    }

    refresh();
    window.addEventListener(VOCABULARY_ACTIVITY_EVENT, refresh);
    window.addEventListener(EXERCISE_DRAFT_EVENT, refresh);
    window.addEventListener(VOCABULARY_WORDS_TIME_CHANGED_EVENT, refresh);
    window.addEventListener(
      VOCABULARY_EXERCISE_PROGRESS_CHANGED_EVENT,
      refresh,
    );
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(VOCABULARY_ACTIVITY_EVENT, refresh);
      window.removeEventListener(EXERCISE_DRAFT_EVENT, refresh);
      window.removeEventListener(VOCABULARY_WORDS_TIME_CHANGED_EVENT, refresh);
      window.removeEventListener(
        VOCABULARY_EXERCISE_PROGRESS_CHANGED_EVENT,
        refresh,
      );
      window.removeEventListener("storage", refresh);
    };
  }, [categories, knownWordIds]);

  return percents;
}
