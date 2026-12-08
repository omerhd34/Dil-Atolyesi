import {
  ENERGY_COLLECTOR_ACHIEVEMENT_ID,
  STYLIST_ACHIEVEMENT_ID,
} from "@/lib/achievements/economyAchievements";
import {
  VOCAB_WORDS_LEARNED_ACHIEVEMENT_ID,
  WORD_OF_DAY_ACHIEVEMENT_ID,
} from "@/lib/achievements/vocabularyAchievements";
import {
  DAILY_SENTENCE_ACHIEVEMENT_ID,
  isCorrectAnswerAchievementId,
} from "@/lib/achievements/learningAchievements";
import { LOGIN_STREAK_ACHIEVEMENT_ID } from "@/lib/achievements/streakAchievements";
import type { AchievementItemPayload } from "@/lib/achievements/types";

type MilestoneAriaLabels = {
  gameMilestoneAria: (values: { wins: number; xp: number }) => string;
  streakMilestoneAria: (values: { days: number; xp: number }) => string;
  energyMilestoneAria: (values: { count: number; xp: number }) => string;
  stylistMilestoneAria: (values: { count: number; xp: number }) => string;
  vocabWordsMilestoneAria: (values: { count: number; xp: number }) => string;
  wordOfDayMilestoneAria: (values: { count: number; xp: number }) => string;
  questionsMilestoneAria: (values: { count: number; xp: number }) => string;
  dailySentenceMilestoneAria: (values: { count: number; xp: number }) => string;
};

export function formatAchievementMilestoneAria(
  item: Pick<AchievementItemPayload, "id" | "category">,
  threshold: number,
  xp: number,
  labels: MilestoneAriaLabels,
): string {
  if (item.category === "games") {
    return labels.gameMilestoneAria({ wins: threshold, xp });
  }
  if (item.category === "streak" && item.id === LOGIN_STREAK_ACHIEVEMENT_ID) {
    return labels.streakMilestoneAria({ days: threshold, xp });
  }
  if (
    item.category === "energy" &&
    item.id === ENERGY_COLLECTOR_ACHIEVEMENT_ID
  ) {
    return labels.energyMilestoneAria({ count: threshold, xp });
  }
  if (item.id === STYLIST_ACHIEVEMENT_ID) {
    return labels.stylistMilestoneAria({ count: threshold, xp });
  }
  if (item.id === VOCAB_WORDS_LEARNED_ACHIEVEMENT_ID) {
    return labels.vocabWordsMilestoneAria({ count: threshold, xp });
  }
  if (item.id === WORD_OF_DAY_ACHIEVEMENT_ID) {
    return labels.wordOfDayMilestoneAria({ count: threshold, xp });
  }
  if (isCorrectAnswerAchievementId(item.id)) {
    return labels.questionsMilestoneAria({ count: threshold, xp });
  }
  if (item.id === DAILY_SENTENCE_ACHIEVEMENT_ID) {
    return labels.dailySentenceMilestoneAria({ count: threshold, xp });
  }
  return labels.gameMilestoneAria({ wins: threshold, xp });
}
