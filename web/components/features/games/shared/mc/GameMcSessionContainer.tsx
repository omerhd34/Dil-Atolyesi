"use client";

import { useTranslations } from "next-intl";
import { GameMcSession } from "@/components/features/games/shared/mc/GameMcSession";
import { GameReadingDetailPrompt } from "@/components/features/games/reading/GameReadingDetailPrompt";
import { GameTransformationPrompt } from "@/components/features/games/grammar/GameTransformationPrompt";
import type { GameId } from "@/data/games/catalog";
import { turkishTenseName } from "@/data/games/content/tenseLabels";
import { gameMcListenText } from "@/lib/games/gameMcListenText";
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
  "listening-verify": {
    stepPromptKey: "listeningVerifyStepPrompt",
    correctKey: "mcGameCorrect",
  },
};

const MC_GAME_LISTEN_BEFORE = new Set<GameId>([
  "listening-catch",
  "listening-verify",
]);

const MC_GAME_REVEAL_SPOKEN = new Set<GameId>([
  "listening-catch",
  "listening-verify",
]);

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
      optionsClassName={
        gameId === "tense-finder"
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-flow-col lg:grid-cols-3 lg:grid-rows-4"
          : undefined
      }
      getOptionHint={gameId === "tense-finder" ? turkishTenseName : undefined}
      stepPromptHidden={gameId === "tense-finder"}
      getListenText={(exercise) => gameMcListenText(gameId, exercise)}
      listenBeforeAnswer={MC_GAME_LISTEN_BEFORE.has(gameId)}
      revealSpokenTextAfterCheck={MC_GAME_REVEAL_SPOKEN.has(gameId)}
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
