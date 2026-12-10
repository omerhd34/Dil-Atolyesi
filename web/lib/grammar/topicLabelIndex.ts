import {
  dashboardTopics,
  type CefrLevel,
} from "@/data/grammar/dashboardTopics";

export function getGrammarTopicLabelIndex(
  topicId: string,
  level: CefrLevel,
): number {
  const topics = dashboardTopics.filter(
    (topic) => topic.level === level && !topic.isExam,
  );
  const index = topics.findIndex((topic) => topic.id === topicId);
  return index < 0 ? -1 : index + 1;
}
