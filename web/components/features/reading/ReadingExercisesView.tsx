"use client";

import { ReadingExerciseSection } from "@/components/features/reading/ReadingExerciseSection";
import { ReadingMultipleChoiceTest } from "@/components/features/reading/ReadingMultipleChoiceTest";
import { NrgPracticeGate } from "@/components/features/nrg/NrgPracticeGate";
import { flattenReadingExerciseBlock } from "@/lib/reading/flattenReadingExercises";
import type { ReadingSection } from "@/data/readings/types";
import { tryMarkReadingLevelPassed } from "@/lib/readingAccess";
import { markReadingPracticeDone } from "@/lib/readingProgressStorage";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";

type ReadingExercisesViewProps = {
  section: ReadingSection;
};

const PRACTICE_PASS_PERCENT = EXAM_PASS_PERCENT;

export function ReadingExercisesView({ section }: ReadingExercisesViewProps) {
  const block = section.practice;
  const multipleChoice = block.multipleChoice ?? [];

  function handleComplete(
    _passed: boolean,
    percent: number,
    correctCount: number,
  ) {
    if (percent < PRACTICE_PASS_PERCENT) {
      return;
    }
    markReadingPracticeDone(section.id, correctCount);
    tryMarkReadingLevelPassed(section.level);
  }

  if (multipleChoice.length > 0) {
    return (
      <NrgPracticeGate questionCount={multipleChoice.length}>
        <ReadingMultipleChoiceTest
          sectionId={section.id}
          questions={multipleChoice}
          onComplete={handleComplete}
        />
      </NrgPracticeGate>
    );
  }

  return (
    <NrgPracticeGate questionCount={flattenReadingExerciseBlock(block).length}>
      <ReadingExerciseSection
        sectionId={section.id}
        block={block}
        onComplete={handleComplete}
      />
    </NrgPracticeGate>
  );
}
