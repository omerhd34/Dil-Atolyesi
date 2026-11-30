import {
  dashboardTopics,
  type CefrLevel,
} from "@/data/grammar/dashboardTopics";
import { isTenseTopicId } from "@/lib/grammar/tenseAccess";
import { isTensesHubTopic } from "@/lib/grammar/tensesHubTopics";

export function getGrammarTopicLabelIndex(
  topicId: string,
  level: CefrLevel,
): number {
  const nonTenseTopics = dashboardTopics.filter(
    (topic) =>
      topic.level === level &&
      !topic.isExam &&
      !isTenseTopicId(topic.id) &&
      !isTensesHubTopic(topic.id),
  );
  const index = nonTenseTopics.findIndex((topic) => topic.id === topicId);
  return index < 0 ? -1 : index + 1;
}
