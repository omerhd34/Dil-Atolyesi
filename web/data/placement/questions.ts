import type { CefrLevel } from "@/data/grammar/cefrLevel";
import { grammarPlacementQuestions } from "./grammarQuestions";
import { vocabularyPlacementQuestions } from "./vocabularyQuestions";
import { readingPlacementQuestions } from "./readingQuestions";
import { listeningPlacementQuestions } from "./listeningQuestions";

export const PLACEMENT_DURATION_MS = 60 * 60 * 1000;
export const PLACEMENT_QUESTION_COUNT = 60;

export type PlacementSkill = "grammar" | "vocabulary" | "reading" | "listening";

type PlacementQuestionBase = {
  id: string;
  level: CefrLevel;
  skill: PlacementSkill;
  prompt: string;
  passage?: string;
  listenText?: string;
  listenLines?: readonly { text: string; gender: "female" | "male" }[];
};

export type PlacementMultipleChoiceQuestion = PlacementQuestionBase & {
  type: "multiple_choice";
  options: readonly [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
};

export type PlacementTrueFalseQuestion = PlacementQuestionBase & {
  type: "true_false";
  answer: boolean;
};

export type PlacementFillBlankQuestion = PlacementQuestionBase & {
  type: "fill_blank";
  answers: readonly string[];
};

export type PlacementQuestion =
  | PlacementMultipleChoiceQuestion
  | PlacementTrueFalseQuestion
  | PlacementFillBlankQuestion;

export type PlacementAnswer =
  | { kind: "choice"; index: number }
  | { kind: "boolean"; value: boolean }
  | { kind: "text"; value: string };

function normalizeAnswer(value: string): string {
  return value.trim().toLocaleLowerCase("en-US").replace(/\s+/g, " ");
}

export function isPlacementAnswerCorrect(
  question: PlacementQuestion,
  answer: PlacementAnswer | undefined,
): boolean {
  if (!answer) {
    return false;
  }
  if (question.type === "multiple_choice") {
    return answer.kind === "choice" && answer.index === question.answerIndex;
  }
  if (question.type === "true_false") {
    return answer.kind === "boolean" && answer.value === question.answer;
  }
  if (answer.kind !== "text") {
    return false;
  }
  const typed = normalizeAnswer(answer.value);
  if (!typed) {
    return false;
  }
  return question.answers.some((item) => normalizeAnswer(item) === typed);
}

export function placementExpectedAnswer(question: PlacementQuestion): string {
  if (question.type === "multiple_choice") {
    return question.options[question.answerIndex];
  }
  if (question.type === "fill_blank") {
    return question.answers[0] ?? "";
  }
  return question.answer ? "true" : "false";
}

export const placementQuestions: readonly PlacementQuestion[] = [
  ...grammarPlacementQuestions,
  ...vocabularyPlacementQuestions,
  ...readingPlacementQuestions,
  ...listeningPlacementQuestions,
];
