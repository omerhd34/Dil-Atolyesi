"use client";

import { SpeakingPracticeTest } from "@/components/features/speaking/SpeakingPracticeTest";
import type { SpeakingSection } from "@/data/speakings/types";
import { useSpeakingSectionStatus } from "@/hooks/useSpeakingProgress";
import { tryMarkSpeakingLevelPassed } from "@/lib/speakingAccess";
import {
  clearSpeakingPracticeProgress,
  markSpeakingPracticeAllDone,
  markSpeakingPracticeDone,
} from "@/lib/speakingProgressStorage";

type SpeakingExercisesViewProps = {
  section: SpeakingSection;
};

export function SpeakingExercisesView({ section }: SpeakingExercisesViewProps) {
  const { modelViewed } = useSpeakingSectionStatus(section.id);

  function handleAllTasksComplete(
    passed: boolean,
    _percent: number,
    correctCount: number,
  ) {
    markSpeakingPracticeAllDone(section.id);
    if (passed) {
      markSpeakingPracticeDone(section.id, correctCount);
      tryMarkSpeakingLevelPassed(section.level);
    }
  }

  function handlePracticeReset() {
    clearSpeakingPracticeProgress(section.id);
  }

  return (
    <SpeakingPracticeTest
      sectionId={section.id}
      block={section.practice}
      modelViewed={modelViewed}
      onAllTasksComplete={handleAllTasksComplete}
      onPracticeReset={handlePracticeReset}
    />
  );
}
