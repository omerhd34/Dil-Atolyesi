import { useStreakStore } from "@/store/streakStore";
import { useVocabularyStore } from "@/store/vocabularyStore";

export function prefetchWorkshopDashboardData(): void {
  const vocabulary = useVocabularyStore.getState();
  const streak = useStreakStore.getState();

  void Promise.all([
    vocabulary.fetchKnownWords({ force: true }),
    vocabulary.fetchLearnQuota({ force: true }),
    vocabulary.fetchQuiz({ force: true }),
    streak.fetchStreak({ force: true }),
  ]);
}
