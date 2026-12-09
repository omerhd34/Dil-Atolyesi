import "server-only";

import { ACHIEVEMENT_DEFINITIONS } from "@/lib/achievements/catalog";
import { isCompetitionLeaderboardActive } from "@/lib/achievements/competitionEligibility";
import type { AchievementMetricKind } from "@/lib/achievements/types";
import { loadAchievementMetrics } from "@/lib/server/achievements/metrics";
import { progressForMetric } from "@/lib/server/achievements/progressForMetric";
import { ensureAppSchema } from "@/lib/server/ensureAppSchema";
import { awardPointsWithFixedAmount } from "@/lib/server/points/service";

function isServerTrackedMetric(metric: AchievementMetricKind): boolean {
  return metric !== "placeholder";
}

export async function syncAchievementMilestoneRewards(
  userId: string,
): Promise<void> {
  await ensureAppSchema();
  const metrics = await loadAchievementMetrics(userId);

  for (const def of ACHIEVEMENT_DEFINITIONS) {
    if (
      !isCompetitionLeaderboardActive(def.id, metrics.leaderboardParticipants)
    ) {
      continue;
    }

    const progress = progressForMetric(def.metric, def.target, metrics);

    if (def.milestones?.length) {
      for (const milestone of def.milestones) {
        if (progress < milestone.target) {
          continue;
        }

        const sourceKey = `achievement:milestone:${def.id}:${milestone.target}`;
        await awardMilestone(userId, sourceKey, milestone.rewardXp);
      }
      continue;
    }

    if (!isServerTrackedMetric(def.metric)) {
      continue;
    }

    if (progress < def.target) {
      continue;
    }

    const sourceKey = `achievement:complete:${def.id}`;
    await awardMilestone(userId, sourceKey, def.rewardXp);
  }
}

async function awardMilestone(
  userId: string,
  sourceKey: string,
  rewardXp: number,
): Promise<void> {
  try {
    await awardPointsWithFixedAmount(
      userId,
      "ACHIEVEMENT_MILESTONE",
      sourceKey,
      rewardXp,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Achievement reward sync failed:", sourceKey, message);
  }
}
