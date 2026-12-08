import { gameCatalogItems } from "@/data/games/catalog";
import type {
  AchievementDefinition,
  AchievementMilestone,
} from "@/lib/achievements/types";

const GAMES_CATEGORY = "games" as const;

export const GAME_WIN_TIERS = [10, 25, 50] as const;

const TIER_REWARD_XP: Record<(typeof GAME_WIN_TIERS)[number], number> = {
  10: 50,
  25: 100,
  50: 200,
};

const GAME_ID_PREFIX = "game_" as const;

export function gameAchievementMilestones(): AchievementMilestone[] {
  return GAME_WIN_TIERS.map((tier) => ({
    target: tier,
    rewardXp: TIER_REWARD_XP[tier],
  }));
}

export function gameAchievementId(gameId: string): string {
  return `${GAME_ID_PREFIX}${gameId}`;
}

export function parseGameAchievementId(
  achievementId: string,
): { gameId: string } | null {
  if (!achievementId.startsWith(GAME_ID_PREFIX)) {
    return null;
  }

  const suffix = achievementId.slice(GAME_ID_PREFIX.length);
  if (!suffix) {
    return null;
  }

  const legacyTier = /^(.+)_(\d+)$/.exec(suffix);
  if (legacyTier) {
    const wins = Number(legacyTier[2]);
    if (GAME_WIN_TIERS.includes(wins as (typeof GAME_WIN_TIERS)[number])) {
      return { gameId: legacyTier[1] };
    }
  }

  return { gameId: suffix };
}

export function gameAchievementDefinitions(): AchievementDefinition[] {
  const milestones = gameAchievementMilestones();
  const finalTarget = milestones[milestones.length - 1].target;
  const finalRewardXp = milestones[milestones.length - 1].rewardXp;

  return gameCatalogItems.map((game) => ({
    id: gameAchievementId(game.id),
    category: GAMES_CATEGORY,
    target: finalTarget,
    rewardXp: finalRewardXp,
    milestones,
    metric: "placeholder",
  }));
}
