"use client";

import { useEffect, useState } from "react";
import { ENGLISH_TENSES } from "@/data/grammar/englishTenses";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import { computeDisplayedTopicProgress } from "@/lib/topicCardProgress";
import { TOPIC_EXAM_DRAFT_EVENT } from "@/lib/topicExamDraftStorage";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";

function countKnownTenses(): number {
  return ENGLISH_TENSES.filter(
    (tense) => computeDisplayedTopicProgress(tense.topicId) >= 100,
  ).length;
}

export function useKnownTenseCount(): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    function refresh() {
      setCount(countKnownTenses());
    }

    refresh();
    window.addEventListener(TOPIC_PROGRESS_CHANGED_EVENT, refresh);
    window.addEventListener(TOPIC_EXAM_DRAFT_EVENT, refresh);
    window.addEventListener(EXERCISE_DRAFT_EVENT, refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener(TOPIC_PROGRESS_CHANGED_EVENT, refresh);
      window.removeEventListener(TOPIC_EXAM_DRAFT_EVENT, refresh);
      window.removeEventListener(EXERCISE_DRAFT_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return count;
}
