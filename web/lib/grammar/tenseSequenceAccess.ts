import {
  ENGLISH_TENSES,
  tensesByGroup,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";
import { isTenseTopicId } from "@/lib/grammar/tenseAccess";
import { computeDisplayedTopicProgress } from "@/lib/topicCardProgress";

export const BYPASS_TENSE_SEQUENCE_LOCK = false;

export function getTenseDefinitionByTopicId(
  topicId: string,
): EnglishTenseDefinition | undefined {
  return ENGLISH_TENSES.find((tense) => tense.topicId === topicId);
}

export function getPreviousTenseInGroup(
  topicId: string,
): EnglishTenseDefinition | undefined {
  const tense = getTenseDefinitionByTopicId(topicId);
  if (!tense) {
    return undefined;
  }
  const groupTenses = tensesByGroup(tense.group);
  const index = groupTenses.findIndex((item) => item.topicId === topicId);
  if (index <= 0) {
    return undefined;
  }
  return groupTenses[index - 1];
}

export function canAccessTenseInGroupSequence(topicId: string): boolean {
  if (BYPASS_TENSE_SEQUENCE_LOCK) {
    return true;
  }
  if (!isTenseTopicId(topicId)) {
    return true;
  }
  const previous = getPreviousTenseInGroup(topicId);
  if (!previous) {
    return true;
  }
  return computeDisplayedTopicProgress(previous.topicId) >= 100;
}
