import {
  ENGLISH_TENSES,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";

export function getTenseByTopicId(
  topicId: string,
): EnglishTenseDefinition | undefined {
  return ENGLISH_TENSES.find((tense) => tense.topicId === topicId);
}

export function isTenseTopicId(topicId: string): boolean {
  return getTenseByTopicId(topicId) !== undefined;
}
