const TENSES_HUB_TOPIC_IDS = new Set(["28"]);

export function isTensesHubTopic(topicId: string): boolean {
  return TENSES_HUB_TOPIC_IDS.has(topicId);
}
