"use client";

import { Button } from "@/components/ui/Button";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { GameErrorHuntRound } from "@/data/games/types";
import { gameCardClass } from "@/components/features/games/shared/gameCardStyles";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameErrorHuntSessionProps = {
  rounds: GameErrorHuntRound[];
};

export function GameErrorHuntSession({ rounds }: GameErrorHuntSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [pickedIndex, updatePickedIndex] = useRoundState<number | null>(
    index,
    null,
  );
  const [hintOpen, setHintOpen] = useState(false);
  const round = rounds[index];

  useReportRound(
    index,
    pickedIndex === null || !round
      ? null
      : pickedIndex === round.errorTokenIndex,
  );

  useAutoAdvance({
    ready: pickedIndex !== null && pickedIndex === round?.errorTokenIndex,
    index,
    total: rounds.length,
    goTo,
  });

  if (!round) {
    return null;
  }

  const revealed = pickedIndex !== null;
  const isCorrect = pickedIndex === round.errorTokenIndex;
  const hintText = round.hint?.trim() ?? "";
  const listenText = round.tokens.join(" ");

  function handlePick(tokenIndex: number) {
    if (revealed) {
      return;
    }
    updatePickedIndex(() => tokenIndex);
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("errorHuntInstruction")}
        listenText={revealed ? listenText : null}
        hintText={hintText}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((v) => !v)}
      />
      <div className="flex flex-wrap gap-2.5">
        {round.tokens.map((token, tokenIndex) => {
          const isTarget = tokenIndex === round.errorTokenIndex;
          const isPicked = tokenIndex === pickedIndex;
          return (
            <Button
              variant="unstyled"
              key={`${round.id}-${tokenIndex}`}
              type="button"
              onClick={() => handlePick(tokenIndex)}
              disabled={revealed}
              className={cn(
                gameCardClass(
                  !revealed
                    ? "idle"
                    : isTarget
                      ? "correct"
                      : isPicked
                        ? "wrong"
                        : "muted",
                  !revealed,
                ),
                "inline-flex min-h-14 items-center px-5 py-2.5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl",
              )}
            >
              {token}
            </Button>
          );
        })}
      </div>
      {revealed && !isCorrect ? (
        <p
          className="rounded-xl border border-rose-500/50 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-900 dark:text-rose-100"
          role="status"
          aria-live="polite"
        >
          <BoldMessageText
            text={t("errorHuntWrong", { correction: round.correction })}
            emphasisClassName="font-semibold text-rose-950 dark:text-rose-50"
          />
        </p>
      ) : null}
      {revealed && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {
            <BoldMessageText
              text={t("errorHuntCorrect", { correction: round.correction })}
            />
          }
        </p>
      ) : null}
      <ExerciseStepNav
        canGoPrevious={index > 0}
        canGoNext={index < rounds.length - 1 && revealed}
        onPrevious={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        nextLabel={t("nextRound")}
      />
    </div>
  );
}
