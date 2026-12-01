import type { MultipleChoiceExercise } from "@/data/grammar/types";

export type GameWordOrderRound = {
  id: string;
  promptTr: string;
  words: string[];
  answer: string[];
  hint?: string;
};

export type GameErrorHuntRound = {
  id: string;
  tokens: string[];
  errorTokenIndex: number;
  correction: string;
  hint?: string;
};

export type GameHangmanRound = {
  id: string;
  answer: string;
  hint: string;
};

export type GamePack =
  | { kind: "word-order"; rounds: GameWordOrderRound[] }
  | { kind: "multiple-choice"; rounds: MultipleChoiceExercise[] }
  | { kind: "error-hunt"; rounds: GameErrorHuntRound[] }
  | { kind: "hangman"; rounds: GameHangmanRound[] }
  | { kind: "sprint"; rounds: MultipleChoiceExercise[] };
