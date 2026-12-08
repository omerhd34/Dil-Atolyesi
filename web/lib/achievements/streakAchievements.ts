import type {
  AchievementDefinition,
  AchievementMilestone,
} from "@/lib/achievements/types";

const STREAK_CATEGORY = "streak" as const;

export const LOGIN_STREAK_ACHIEVEMENT_ID = "login_streak" as const;

export const LOGIN_STREAK_DAY_TIERS = [3, 7, 15, 30, 90, 180] as const;

const TIER_REWARD_XP: Record<(typeof LOGIN_STREAK_DAY_TIERS)[number], number> =
  {
    3: 30,
    7: 75,
    15: 150,
    30: 300,
    90: 750,
    180: 1000,
  };

export function loginStreakMilestones(): AchievementMilestone[] {
  return LOGIN_STREAK_DAY_TIERS.map((days) => ({
    target: days,
    rewardXp: TIER_REWARD_XP[days],
  }));
}

export function loginStreakAchievementDefinition(): AchievementDefinition {
  const milestones = loginStreakMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: LOGIN_STREAK_ACHIEVEMENT_ID,
    category: STREAK_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: "streak_days",
  };
}
