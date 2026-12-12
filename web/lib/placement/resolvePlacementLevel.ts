import type { CefrLevel } from "@/data/grammar/cefrLevel";
import {
  isPlacementAnswerCorrect,
  placementQuestions,
  type PlacementAnswer,
  type PlacementQuestion,
} from "@/data/placement/questions";

const LEVELS: readonly CefrLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export function resolvePlacementLevel(
  selectedById: Readonly<Record<string, PlacementAnswer>>,
  questions: readonly PlacementQuestion[] = placementQuestions,
): CefrLevel {
  let reached: CefrLevel = "A1";

  for (const level of LEVELS) {
    const items = questions.filter((question) => question.level === level);
    if (items.length === 0) {
      continue;
    }
    const correct = items.filter((question) =>
      isPlacementAnswerCorrect(question, selectedById[question.id]),
    ).length;
    if (correct * 2 < items.length) {
      return reached;
    }
    reached = level;
  }

  return reached;
}
