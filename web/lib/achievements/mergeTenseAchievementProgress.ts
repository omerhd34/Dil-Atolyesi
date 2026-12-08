import {
  topicIdsForAllTensesMaster,
  topicIdsForTenseAggregateAchievement,
} from "@/lib/achievements/tenseAchievementAggregates";
import {
  ALL_TENSES_ACHIEVEMENT_ID,
  TENSE_ACHIEVEMENT_TARGET,
  topicIdForTenseAchievementId,
} from "@/lib/achievements/tenseAchievements";
import type { AchievementsPayload } from "@/lib/achievements/types";
import { computeDisplayedTopicProgress } from "@/lib/topicCardProgress";

function completedCountForTopicIds(topicIds: string[]): number {
  return topicIds.filter(
    (topicId) =>
      computeDisplayedTopicProgress(topicId) >= TENSE_ACHIEVEMENT_TARGET,
  ).length;
}

export function mergeTenseAchievementProgress(
  payload: AchievementsPayload,
): AchievementsPayload {
  const items = payload.items.map((item) => {
    const aggregateTopicIds = topicIdsForTenseAggregateAchievement(item.id);
    if (aggregateTopicIds) {
      const target = aggregateTopicIds.length;
      const progress = completedCountForTopicIds(aggregateTopicIds);
      return {
        ...item,
        target,
        progress,
        completed: progress >= target,
      };
    }

    if (item.id === ALL_TENSES_ACHIEVEMENT_ID) {
      const aggregateTopicIds = topicIdsForAllTensesMaster();
      const target = aggregateTopicIds.length;
      const progress = completedCountForTopicIds(aggregateTopicIds);
      return {
        ...item,
        target,
        progress,
        completed: progress >= target,
      };
    }

    const topicId = topicIdForTenseAchievementId(item.id);
    if (!topicId) {
      return item;
    }

    const progress = Math.min(
      TENSE_ACHIEVEMENT_TARGET,
      Math.max(0, Math.round(computeDisplayedTopicProgress(topicId))),
    );
    const completed = progress >= TENSE_ACHIEVEMENT_TARGET;

    return {
      ...item,
      target: TENSE_ACHIEVEMENT_TARGET,
      progress,
      completed,
    };
  });

  return {
    items,
    summary: {
      completed: items.filter((item) => item.completed).length,
      total: items.length,
    },
  };
}
