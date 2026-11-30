import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import type { CefrLevel } from "@/data/grammar/cefrLevel";

export function getTenseTopicLevel(topicId: string): CefrLevel {
  const topic = getDashboardTopicById(topicId);
  return topic?.level ?? "A1";
}
