"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Badge } from "@/components/ui/Badge";
import type { GameSynonymAntonymRound } from "@/data/games/types";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameSynonymAntonymSessionProps = {
  rounds: GameSynonymAntonymRound[];
};

export function GameSynonymAntonymSession({
  rounds,
}: GameSynonymAntonymSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, updateSelected] = useRoundState<number | null>(index, null);
  const checked = selected !== null;
  const [hintOpen, setHintOpen] = useState(false);

  const round = rounds[index];

  useEffect(() => {
    setHintOpen(false);
  }, [round?.id]);

  useReportRound(
    index,
    selected === null || !round ? null : selected === round.correctIndex,
  );

  useAutoAdvance({
    ready: checked,
    index,
    total: rounds.length,
    goTo,
  });

  if (!round) {
    return null;
  }

  const isCorrect = checked && selected === round.correctIndex;
  const selectPromptId = `${round.id}-syn-ant-prompt`;
  const hintText = round.hint?.trim() ?? "";
  const relationLabel =
    round.relation === "synonym"
      ? t("synonymAntonymRelationSynonym")
      : t("synonymAntonymRelationAntonym");

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("synonymAntonymStepPrompt")}
        prompt={
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
            <Badge
              variant={round.relation === "synonym" ? "default" : "secondary"}
              className={cn(
                "text-xs font-semibold uppercase tracking-wide",
                round.relation === "synonym"
                  ? "border-sky-500/40 bg-sky-500/15 text-sky-900 dark:text-sky-100"
                  : "border-violet-500/40 bg-violet-500/15 text-violet-900 dark:text-violet-100",
              )}
            >
              {relationLabel}
            </Badge>
            <span>{round.wordEn}</span>
          </div>
        }
        promptLarge
        listenText={checked ? round.wordEn : null}
        hintText={hintText}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      <p id={selectPromptId} className="sr-only">
        {relationLabel} {round.wordEn}
      </p>

      <InstantMultipleChoiceOptions
        appearance="card"
        options={round.options}
        correctIndex={round.correctIndex}
        selected={selected}
        revealed={checked}
        onSelect={(optionIndex) => {
          if (checked) {
            return;
          }
          updateSelected(() => optionIndex);
        }}
        labelledBy={selectPromptId}
        optionsAriaLabel={tTopic("optionsAria")}
        className={cn("grid-cols-2")}
      />

      {checked && !isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          <BoldMessageText
            text={t("mcGameWrong", {
              answer: round.options[round.correctIndex] ?? "",
            })}
          />
        </p>
      ) : null}
      {checked && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {<BoldMessageText text={t("mcGameCorrect")} />}
        </p>
      ) : null}

      <ExerciseStepNav
        canGoPrevious={index > 0}
        canGoNext={index < rounds.length - 1 && checked}
        onPrevious={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        nextLabel={t("nextRound")}
      />
    </div>
  );
}
