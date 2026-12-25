"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  ListeningMatchingBlock,
  type MatchingBlockSessionState,
} from "@/components/features/listening/ListeningMatchingBlock";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import type { GameWordMatchRound } from "@/data/games/types";

type GameWordMatchSessionProps = {
  rounds: GameWordMatchRound[];
};

export function GameWordMatchSession({ rounds }: GameWordMatchSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [roundPerfect, updateRoundPerfect] = useRoundState(index, false);
  const [session, updateSession] = useRoundState<
    MatchingBlockSessionState | undefined
  >(index, undefined);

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

  useReportRound(index, roundPerfect ? true : null);

  useAutoAdvance({
    ready: roundPerfect,
    index,
    total: rounds.length,
    goTo,
  });

  if (!round || !question) {
    return null;
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("wordMatchStepPrompt")}
        listenText={
          session?.revealed
            ? round.pairs.map((pair) => pair.en).join(", ")
            : null
        }
      />

      <ListeningMatchingBlock
        appearance="card"
        usesNrg={false}
        autoCheck
        key={round.id}
        initialSession={session}
        onSessionChange={(state) => updateSession(() => state)}
        question={question}
        showQuestionHeader={false}
        leftListen
        onGraded={(correct, total) => {
          updateRoundPerfect(() => correct === total);
        }}
        navTrailing={
          <ExerciseStepNav
            canGoPrevious={index > 0}
            canGoNext={index < rounds.length - 1 && roundPerfect}
            onPrevious={() => goTo(index - 1)}
            onNext={() => goTo(index + 1)}
            nextLabel={t("nextRound")}
          />
        }
      />
    </div>
  );
}
