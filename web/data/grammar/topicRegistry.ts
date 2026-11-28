import type { CefrLevel } from "@/data/grammar/cefrLevel";
import { listAllTopicContents } from "@/data/grammar";
import type { TopicContent } from "@/data/grammar/types";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";

const LEVEL_ORDER: CefrLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

function numericIdSortKey(topicId: string): number {
  const n = Number.parseInt(topicId, 10);
  return Number.isFinite(n) ? n : Number.MAX_SAFE_INTEGER;
}

export function getOrderedGrammarTopicContents(): TopicContent[] {
  const all = listAllTopicContents();
  return LEVEL_ORDER.flatMap((level) => {
    const regular = all
      .filter((c) => c.level === level && !isLevelExamTopicId(c.topicId))
      .sort(
        (a, b) => numericIdSortKey(a.topicId) - numericIdSortKey(b.topicId),
      );
    const exams = all.filter(
      (c) => c.level === level && isLevelExamTopicId(c.topicId),
    );
    return [...regular, ...exams];
  });
}
