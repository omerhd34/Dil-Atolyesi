import type {
  AchievementDefinition,
  AchievementMilestone,
} from "@/lib/achievements/types";

const ENERGY_CATEGORY = "energy" as const;
const ECONOMY_CATEGORY = "economy" as const;

export const ENERGY_COLLECTOR_ACHIEVEMENT_ID = "energy_collector" as const;

export const ENERGY_COLLECT_TIERS = [50, 250, 500] as const;

const TIER_REWARD_XP: Record<(typeof ENERGY_COLLECT_TIERS)[number], number> = {
  50: 75,
  250: 200,
  500: 400,
};

export function energyCollectorMilestones(): AchievementMilestone[] {
  return ENERGY_COLLECT_TIERS.map((count) => ({
    target: count,
    rewardXp: TIER_REWARD_XP[count],
  }));
}

export function energyCollectorAchievementDefinition(): AchievementDefinition {
  const milestones = energyCollectorMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: ENERGY_COLLECTOR_ACHIEVEMENT_ID,
    category: ENERGY_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: "placeholder",
  };
}

export const STYLIST_ACHIEVEMENT_ID = "stylist" as const;

export const STYLIST_STYLE_TIERS = [3, 10] as const;

const STYLIST_TIER_REWARD_XP: Record<
  (typeof STYLIST_STYLE_TIERS)[number],
  number
> = {
  3: 150,
  10: 300,
};

export function stylistMilestones(): AchievementMilestone[] {
  return STYLIST_STYLE_TIERS.map((count) => ({
    target: count,
    rewardXp: STYLIST_TIER_REWARD_XP[count],
  }));
}

export function stylistAchievementDefinition(): AchievementDefinition {
  const milestones = stylistMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: STYLIST_ACHIEVEMENT_ID,
    category: ECONOMY_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: "placeholder",
  };
}
