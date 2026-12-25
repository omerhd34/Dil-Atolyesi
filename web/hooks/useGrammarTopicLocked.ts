"use client";

import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import { useHydrated } from "@/hooks/useHydrated";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { canAccessLevel } from "@/lib/topicAccess";
import { canAccessGrammarTopicOrExam } from "@/lib/topicItemAccess";

export function useGrammarTopicLocked(topicId: string): boolean {
  const hydrated = useHydrated();
  const passedExams = usePassedLevelExams();
  useTopicItemAccessVersion();

  const topic = getDashboardTopicById(topicId);
  if (!hydrated || !topic) {
    return true;
  }

  return (
    !canAccessLevel(topic.level, passedExams) ||
    !canAccessGrammarTopicOrExam(topicId)
  );
}
