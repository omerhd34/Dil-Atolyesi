"use client";

import { useTranslations } from "next-intl";
import { GameMcSession } from "@/components/features/games/GameMcSession";
import { GameReadingDetailPrompt } from "@/components/features/games/GameReadingDetailPrompt";
import { GameTransformationPrompt } from "@/components/features/games/GameTransformationPrompt";
import type { GameId } from "@/data/games/catalog";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
const MC_GAME_COPY: Record<
  string,
  { stepPromptKey: string; correctKey: string }
> = {
  "tense-finder": {
    stepPromptKey: "tenseFinderStepPrompt",
    correctKey: "tenseFinderCorrect",
  },
  "tense-changer": {
    stepPromptKey: "tenseChangerStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "meaning-choice": {
    stepPromptKey: "meaningChoiceStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "reading-headline": {
    stepPromptKey: "readingHeadlineStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "reading-detail": {
    stepPromptKey: "readingDetailStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "reading-verify": {
    stepPromptKey: "readingVerifyStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "listening-catch": {
    stepPromptKey: "listeningCatchStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "writing-bridge": {
    stepPromptKey: "writingBridgeStepPrompt",
    correctKey: "mcGameCorrect",
  },
  "speaking-match": {
    stepPromptKey: "speakingMatchStepPrompt",
    correctKey: "mcGameCorrect",
  },
};

type GameMcSessionContainerProps = {
  gameId: GameId;
  rounds: MultipleChoiceExercise[];
};

export function GameMcSessionContainer({
  gameId,
  rounds,
}: GameMcSessionContainerProps) {
  const t = useTranslations("Games");
  const keys = MC_GAME_COPY[gameId];
  if (!keys) {
    return null;
  }

  return (
    <GameMcSession
      rounds={rounds}
      copy={{
        stepPrompt: t(keys.stepPromptKey as "tenseFinderStepPrompt"),
        correct: t(keys.correctKey as "tenseFinderCorrect"),
        wrongKey: "mcGameWrong",
      }}
      renderPrompt={
        gameId === "tense-changer"
          ? (exercise) => <GameTransformationPrompt text={exercise.prompt} />
          : gameId === "reading-detail"
            ? (exercise) => <GameReadingDetailPrompt text={exercise.prompt} />
            : undefined
      }
    />
  );
}
