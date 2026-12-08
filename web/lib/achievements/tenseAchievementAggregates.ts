import {
  ENGLISH_TENSES,
  type TenseGroupId,
} from "@/data/grammar/englishTenses";
import { getTensesHubTopicIds } from "@/lib/grammar/tensesHubTopics";

export const PRESENT_TENSES_ACHIEVEMENT_ID = "present_tenses_master";
export const PAST_TENSES_ACHIEVEMENT_ID = "past_tenses_master";
export const FUTURE_TENSES_ACHIEVEMENT_ID = "future_tenses_master";

export function tensesInGroup(group: TenseGroupId) {
  return ENGLISH_TENSES.filter((tense) => tense.group === group);
}

export function topicIdsForPresentGroupAchievement(): string[] {
  return [
    ...tensesInGroup("present").map((tense) => tense.topicId),
    ...getTensesHubTopicIds(),
  ];
}

export function topicIdsForAllTensesMaster(): string[] {
  return [
    ...ENGLISH_TENSES.map((tense) => tense.topicId),
    ...getTensesHubTopicIds(),
  ];
}

export function topicIdsForTenseAggregateAchievement(
  achievementId: string,
): string[] | null {
  switch (achievementId) {
    case PRESENT_TENSES_ACHIEVEMENT_ID:
      return topicIdsForPresentGroupAchievement();
    case PAST_TENSES_ACHIEVEMENT_ID:
      return tensesInGroup("past").map((tense) => tense.topicId);
    case FUTURE_TENSES_ACHIEVEMENT_ID:
      return tensesInGroup("future").map((tense) => tense.topicId);
    default:
      return null;
  }
}
