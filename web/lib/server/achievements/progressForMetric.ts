import type { AchievementMetricKind } from "@/lib/achievements/types";
import type { AchievementMetricsSnapshot } from "@/lib/server/achievements/metrics";

export function progressForMetric(
  metric: AchievementMetricKind,
  target: number,
  metrics: AchievementMetricsSnapshot,
): number {
  switch (metric) {
    case "points_events_total":
      return Math.min(target, metrics.pointsEventsTotal);
    case "grammar_correct_answers":
      return Math.min(target, metrics.grammarCorrectAnswers);
    case "vocabulary_correct_answers":
      return Math.min(target, metrics.vocabularyCorrectAnswers);
    case "reading_correct_answers":
      return Math.min(target, metrics.readingCorrectAnswers);
    case "listening_correct_answers":
      return Math.min(target, metrics.listeningCorrectAnswers);
    case "writing_correct_answers":
      return Math.min(target, metrics.writingCorrectAnswers);
    case "speaking_correct_answers":
      return Math.min(target, metrics.speakingCorrectAnswers);
    case "streak_days":
      return Math.min(target, metrics.streakDays);
    case "max_daily_points":
      return Math.min(target, metrics.maxDailyPoints);
    case "weekly_rank_position":
      if (metrics.weeklyRank == null) {
        return 0;
      }
      return metrics.weeklyRank <= target ? target : 0;
    case "daily_rank_first":
      return metrics.dailyRank === 1 ? 1 : 0;
    case "weekly_rank_first":
      return metrics.weeklyRank === 1 ? 1 : 0;
    case "monthly_rank_first":
      return metrics.monthlyRank === 1 ? 1 : 0;
    case "six_months_rank_first":
      return metrics.sixMonthsRank === 1 ? 1 : 0;
    case "yearly_rank_first":
      return metrics.yearlyRank === 1 ? 1 : 0;
    case "all_time_rank_position":
      if (metrics.allTimeRank == null) {
        return 0;
      }
      return metrics.allTimeRank <= target ? target : 0;
    case "player_level":
      return Math.min(target, metrics.playerLevel);
    case "jeton_events_total":
      return Math.min(target, metrics.jetonEventsTotal);
    case "vocabulary_known":
      return Math.min(target, metrics.vocabularyKnown);
    case "placeholder":
      return 0;
    default: {
      const _exhaustive: never = metric;
      return _exhaustive;
    }
  }
}
