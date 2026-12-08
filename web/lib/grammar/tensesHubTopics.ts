export const TENSES_HUB_TOPIC_IDS = ["28"] as const;

const TENSES_HUB_TOPIC_ID_SET = new Set<string>(TENSES_HUB_TOPIC_IDS);

export function getTensesHubTopicIds(): string[] {
  return [...TENSES_HUB_TOPIC_IDS];
}

export function isTensesHubTopic(topicId: string): boolean {
  return TENSES_HUB_TOPIC_ID_SET.has(topicId);
}
