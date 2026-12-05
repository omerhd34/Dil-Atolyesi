"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ListeningMatchingBlock } from "@/components/features/listening/ListeningMatchingBlock";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import type { GameWordMatchRound } from "@/data/games/types";

type GameWordMatchSessionProps = {
  rounds: GameWordMatchRound[];
};

export function GameWordMatchSession({ rounds }: GameWordMatchSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [roundKey, setRoundKey] = useState(0);
  const [roundPerfect, setRoundPerfect] = useState(false);

  const round = rounds[index];

  const question = useMemo(() => {
    if (!round) {
      return null;
    }
    return {
      id: round.id,
      prompt: "",
      hint: "",
      pairs: round.pairs.map((pair) => ({
        left: pair.en,
        right: pair.tr,
      })),
    };
  }, [round]);

  if (!round || !question) {
    return null;
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setRoundPerfect(false);
    setRoundKey((value) => value + 1);
  }

  const roundFinished = roundPerfect;

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("wordMatchStepPrompt")}
      />

      <ListeningMatchingBlock
        usesEnergy={false}
        key={`${round.id}-${roundKey}`}
        question={question}
        showQuestionHeader={false}
        leftListen
        onGraded={(correct, total) => {
          setRoundPerfect(correct === total);
        }}
        navTrailing={
          roundFinished ? (
            <ExerciseStepNav
              canGoPrevious={index > 0}
              canGoNext={index < rounds.length - 1}
              onPrevious={() => goTo(index - 1)}
              onNext={() => goTo(index + 1)}
              nextLabel={t("nextRound")}
            />
          ) : undefined
        }
      />
    </div>
  );
}
