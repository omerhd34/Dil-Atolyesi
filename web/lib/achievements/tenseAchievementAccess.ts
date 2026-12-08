import type { TenseAchievementAction } from "@/lib/achievements/tenseAchievementActions";
import { canAccessGrammarTopicOrExam } from "@/lib/topicItemAccess";

export function topicIdFromGrammarLessonHref(href: string): string | null {
  const match = /^\/grammar\/([^/]+)\/lesson$/.exec(href);
  return match?.[1] ?? null;
}

export function canUseTenseAchievementAction(
  action: TenseAchievementAction,
): boolean {
  if (action.kind === "tenseMap") {
    return true;
  }

  const topicId = topicIdFromGrammarLessonHref(action.href);
  if (!topicId) {
    return false;
  }

  return canAccessGrammarTopicOrExam(topicId);
}
