import { ENGLISH_TENSES } from "@/data/grammar/englishTenses";
import {
  FUTURE_TENSES_ACHIEVEMENT_ID,
  PAST_TENSES_ACHIEVEMENT_ID,
  PRESENT_TENSES_ACHIEVEMENT_ID,
  tensesInGroup,
  topicIdsForAllTensesMaster,
  topicIdsForPresentGroupAchievement,
} from "@/lib/achievements/tenseAchievementAggregates";
import type { AchievementDefinition } from "@/lib/achievements/types";

const TENSE_CATEGORY = "tenses" as const;
const TENSE_COMPLETE_PERCENT = 100;

const TENSE_BY_SLUG = new Map(
  ENGLISH_TENSES.map((tense) => [tense.slug, tense]),
);

export const TENSE_ACHIEVEMENT_TARGET = TENSE_COMPLETE_PERCENT;
export const ALL_TENSES_ACHIEVEMENT_ID = "all_tenses_master";
export const ALL_TENSES_ACHIEVEMENT_TARGET =
  topicIdsForAllTensesMaster().length;

export function tenseAchievementDefinitions(): AchievementDefinition[] {
  const perTense = ENGLISH_TENSES.map((tense) => ({
    id: `tense_${tense.slug}`,
    category: TENSE_CATEGORY,
    target: TENSE_COMPLETE_PERCENT,
    rewardXp: 125,
    metric: "placeholder" as const,
  }));

  const groupMasters: AchievementDefinition[] = [
    {
      id: PRESENT_TENSES_ACHIEVEMENT_ID,
      category: TENSE_CATEGORY,
      target: topicIdsForPresentGroupAchievement().length,
      rewardXp: 250,
      metric: "placeholder",
    },
    {
      id: PAST_TENSES_ACHIEVEMENT_ID,
      category: TENSE_CATEGORY,
      target: tensesInGroup("past").length,
      rewardXp: 250,
      metric: "placeholder",
    },
    {
      id: FUTURE_TENSES_ACHIEVEMENT_ID,
      category: TENSE_CATEGORY,
      target: tensesInGroup("future").length,
      rewardXp: 250,
      metric: "placeholder",
    },
  ];

  return [
    ...perTense,
    ...groupMasters,
    {
      id: ALL_TENSES_ACHIEVEMENT_ID,
      category: TENSE_CATEGORY,
      target: ALL_TENSES_ACHIEVEMENT_TARGET,
      rewardXp: 500,
      metric: "placeholder",
    },
  ];
}

export function topicIdForTenseAchievementId(
  achievementId: string,
): string | null {
  if (!achievementId.startsWith("tense_")) {
    return null;
  }
  const slug = achievementId.slice("tense_".length);
  return TENSE_BY_SLUG.get(slug)?.topicId ?? null;
}

export function lessonHrefForTenseAchievementId(
  achievementId: string,
): string | null {
  const topicId = topicIdForTenseAchievementId(achievementId);
  if (!topicId) {
    return null;
  }
  return `/grammar/${topicId}/lesson`;
}

export function tenseAchievementId(slug: string): string {
  return `tense_${slug}`;
}
