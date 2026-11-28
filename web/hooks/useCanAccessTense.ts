"use client";

import { useMemo } from "react";
import {
  tensesByGroup,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";
import { useTopicProgress } from "@/hooks/useTopicProgress";
import { TENSE_COMPLETE_PROGRESS } from "@/lib/grammar/tenseAccess";

export function useCanAccessTense(tense: EnglishTenseDefinition): boolean {
  const groupTenses = tensesByGroup(tense.group);
  const id0 = groupTenses[0]?.topicId ?? "";
  const id1 = groupTenses[1]?.topicId ?? "";
  const id2 = groupTenses[2]?.topicId ?? "";
  const id3 = groupTenses[3]?.topicId ?? "";
  const p0 = useTopicProgress(id0);
  const p1 = useTopicProgress(id1);
  const p2 = useTopicProgress(id2);
  const p3 = useTopicProgress(id3);
  const progressById = useMemo(
    () =>
      new Map<string, number>([
        [id0, p0],
        [id1, p1],
        [id2, p2],
        [id3, p3],
      ]),
    [id0, id1, id2, id3, p0, p1, p2, p3],
  );

  return useMemo(() => {
    const index = groupTenses.findIndex((item) => item.slug === tense.slug);
    if (index <= 0) {
      return true;
    }
    for (let i = 0; i < index; i += 1) {
      const priorId = groupTenses[i].topicId;
      const progress = progressById.get(priorId) ?? 0;
      if (progress < TENSE_COMPLETE_PROGRESS) {
        return false;
      }
    }
    return true;
  }, [groupTenses, tense.slug, progressById]);
}
