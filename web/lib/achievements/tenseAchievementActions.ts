import {
  ALL_TENSES_ACHIEVEMENT_ID,
  lessonHrefForTenseAchievementId,
} from "@/lib/achievements/tenseAchievements";
import {
  FUTURE_TENSES_ACHIEVEMENT_ID,
  PAST_TENSES_ACHIEVEMENT_ID,
  PRESENT_TENSES_ACHIEVEMENT_ID,
} from "@/lib/achievements/tenseAchievementAggregates";
import { WORKSHOP_GRAMMAR_TIME_MAP_PATH } from "@/lib/workshopSectionRoutes";

export type TenseAchievementAction =
  | { kind: "lesson"; href: string }
  | { kind: "tenseMap"; href: string };

const GROUP_ACHIEVEMENT_IDS = new Set([
  PRESENT_TENSES_ACHIEVEMENT_ID,
  PAST_TENSES_ACHIEVEMENT_ID,
  FUTURE_TENSES_ACHIEVEMENT_ID,
  ALL_TENSES_ACHIEVEMENT_ID,
]);

export function tenseAchievementAction(
  achievementId: string,
): TenseAchievementAction | null {
  const lessonHref = lessonHrefForTenseAchievementId(achievementId);
  if (lessonHref) {
    return { kind: "lesson", href: lessonHref };
  }

  if (GROUP_ACHIEVEMENT_IDS.has(achievementId)) {
    return { kind: "tenseMap", href: WORKSHOP_GRAMMAR_TIME_MAP_PATH };
  }

  return null;
}
