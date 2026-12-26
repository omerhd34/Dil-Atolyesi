import type {
  LearningStep,
  LearningStepState,
} from "@/lib/grammar/learningPath";
import {
  grammarReviewEntry,
  grammarTopicEntry,
} from "@/lib/sectionEntry/grammar";
import type { SectionEntry } from "@/lib/sectionEntry/types";

export function learningStepEntry(
  step: LearningStep,
  state: LearningStepState,
): SectionEntry | undefined {
  if (step.kind === "exam" || state.locked) {
    return undefined;
  }
  const open = !step.hasWork || state.percent > 0;
  return step.kind === "review"
    ? grammarReviewEntry(step.combined.id, open)
    : grammarTopicEntry(step.topic.id, open);
}
