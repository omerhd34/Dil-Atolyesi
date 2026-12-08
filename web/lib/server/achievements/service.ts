import "server-only";
import { ACHIEVEMENT_DEFINITIONS } from "@/lib/achievements/catalog";
import { isCompetitionLeaderboardActive } from "@/lib/achievements/competitionEligibility";
import type {
  AchievementItemPayload,
  AchievementsPayload,
} from "@/lib/achievements/types";
import { syncAchievementMilestoneRewards } from "@/lib/server/achievements/milestoneRewards";
import { loadAchievementMetrics } from "@/lib/server/achievements/metrics";
import { progressForMetric } from "@/lib/server/achievements/progressForMetric";

export async function getAchievementsForUser(
  userId: string,
): Promise<AchievementsPayload> {
  await syncAchievementMilestoneRewards(userId);
  const metrics = await loadAchievementMetrics(userId);

  const items: AchievementItemPayload[] = ACHIEVEMENT_DEFINITIONS.map((def) => {
    const active = isCompetitionLeaderboardActive(
      def.id,
      metrics.leaderboardParticipants,
    );
    const rawProgress = progressForMetric(def.metric, def.target, metrics);
    const progress = active ? rawProgress : 0;
    const completed = active && progress >= def.target;

    return {
      id: def.id,
      category: def.category,
      target: def.target,
      progress,
      rewardXp: def.rewardXp,
      milestones: def.milestones
        ? def.milestones.map((milestone) => ({ ...milestone }))
        : undefined,
      completed,
      active,
    };
  });

  const completed = items.filter((item) => item.completed).length;

  return {
    items,
    summary: {
      completed,
      total: items.length,
    },
  };
}

export type { AchievementsPayload, AchievementItemPayload };
