import {
  ENGLISH_TENSES,
  tensesByGroup,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";
import { computeDisplayedTopicProgress } from "@/lib/topicCardProgress";

export const TENSE_COMPLETE_PROGRESS = 100;

export function getTenseByTopicId(
  topicId: string,
): EnglishTenseDefinition | undefined {
  return ENGLISH_TENSES.find((tense) => tense.topicId === topicId);
}

export function isTenseTopicId(topicId: string): boolean {
  return getTenseByTopicId(topicId) !== undefined;
}

export function canAccessTense(tense: EnglishTenseDefinition): boolean {
  const groupTenses = tensesByGroup(tense.group);
  const index = groupTenses.findIndex((item) => item.slug === tense.slug);

  if (index <= 0) {
    return true;
  }

  for (let i = 0; i < index; i += 1) {
    const prior = groupTenses[i];
    if (
      computeDisplayedTopicProgress(prior.topicId) < TENSE_COMPLETE_PROGRESS
    ) {
      return false;
    }
  }

  return true;
}

export function canAccessTenseTopic(topicId: string): boolean {
  const tense = getTenseByTopicId(topicId);
  if (!tense) {
    return true;
  }
  return canAccessTense(tense);
}
