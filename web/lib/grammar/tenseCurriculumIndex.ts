import { getOrderedGrammarTopicContents } from "@/data/grammar/topicRegistry";
import { isTenseTopicId } from "@/lib/grammar/tenseAccess";

const orderedTenseTopicIds = (): readonly string[] =>
  getOrderedGrammarTopicContents()
    .map((content) => content.topicId)
    .filter((topicId) => isTenseTopicId(topicId));

export function getCurriculumTenseSequenceIndex(topicId: string): number {
  const index = orderedTenseTopicIds().indexOf(topicId);
  return index < 0 ? -1 : index + 1;
}
