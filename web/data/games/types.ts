import type { MultipleChoiceExercise } from "@/data/grammar/types";

export type GameWordOrderRound = {
  id: string;
  promptTr: string;
  words: string[];
  answer: string[];
  alternatives?: string[];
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
  promptTr: string;
  hint: string;
};

export type GameWordMatchPair = {
  en: string;
  tr: string;
};

export type GameWordMatchRound = {
  id: string;
  pairs: GameWordMatchPair[];
  hint?: string;
};

export type GameDefinitionFindRound = {
  id: string;
  answer: string;
  definitionEn: string;
  posTr: string;
  starterRevealed?: number;
  hint?: string;
};

export type GamePictureWordRound = {
  id: string;
  wordEn: string;
  image: string;
  options: string[];
  correctIndex: number;
  hint?: string;
};

export type GameWordWebRound = {
  id: string;
  patternEn: string;
  meaningTr: string;
  options: string[];
  correctIndex: number;
};

export type GameSynonymAntonymRelation = "synonym" | "antonym";

export type GameSynonymAntonymRound = {
  id: string;
  wordEn: string;
  relation: GameSynonymAntonymRelation;
  options: string[];
  correctIndex: number;
  hint?: string;
};

export type GameListeningScribeRound = {
  id: string;
  speakText: string;
  answer?: string;
  acceptedAnswers?: string[];
  hint?: string;
};

export type GameSentenceRepairRound = {
  id: string;
  prompt: string;
  answer: string;
  acceptedAnswers?: string[];
  speakText?: string;
  hint: string;
};

export type GamePack =
  | { kind: "word-order"; rounds: GameWordOrderRound[] }
  | { kind: "sentence-repair"; rounds: GameSentenceRepairRound[] }
  | { kind: "listening-scribe"; rounds: GameListeningScribeRound[] }
  | { kind: "multiple-choice"; rounds: MultipleChoiceExercise[] }
  | { kind: "error-hunt"; rounds: GameErrorHuntRound[] }
  | { kind: "hangman"; rounds: GameHangmanRound[] }
  | { kind: "word-match"; rounds: GameWordMatchRound[] }
  | { kind: "definition-find"; rounds: GameDefinitionFindRound[] }
  | { kind: "picture-word"; rounds: GamePictureWordRound[] }
  | { kind: "word-web"; rounds: GameWordWebRound[] }
  | { kind: "synonym-antonym"; rounds: GameSynonymAntonymRound[] }
  | { kind: "sprint"; rounds: MultipleChoiceExercise[] };
