"use client";

import { WritingPracticeQuiz } from "@/components/features/writing/WritingPracticeQuiz";
import type { WritingSection } from "@/data/writings/types";
import { tryMarkWritingLevelPassed } from "@/lib/writingAccess";
import {
  clearWritingPracticeProgress,
  markWritingPracticeAllDone,
  markWritingPracticeDone,
} from "@/lib/writingProgressStorage";

type WritingExercisesViewProps = {
  section: WritingSection;
};

export function WritingExercisesView({ section }: WritingExercisesViewProps) {
  function handleAllTasksComplete(
    passed: boolean,
    _percent: number,
    correctCount: number,
  ) {
    markWritingPracticeAllDone(section.id);
    if (passed) {
      markWritingPracticeDone(section.id, correctCount);
      tryMarkWritingLevelPassed(section.level);
    }
  }

  function handlePracticeReset() {
    clearWritingPracticeProgress(section.id);
  }

  return (
    <WritingPracticeQuiz
      sectionId={section.id}
      block={section.practice}
      onAllTasksComplete={handleAllTasksComplete}
      onPracticeReset={handlePracticeReset}
    />
  );
}
