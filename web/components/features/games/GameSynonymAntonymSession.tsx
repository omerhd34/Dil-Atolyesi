"use client";

import { useEffect, useState } from "react";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Badge } from "@/components/ui/Badge";
import type { GameSynonymAntonymRound } from "@/data/games/types";
import { cn } from "@/lib/utils";

type GameSynonymAntonymSessionProps = {
  rounds: GameSynonymAntonymRound[];
};

export function GameSynonymAntonymSession({
  rounds,
}: GameSynonymAntonymSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);

  const round = rounds[index];

  useEffect(() => {
    setHintOpen(false);
  }, [round?.id]);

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
    setSelected(null);
    setChecked(false);
    setHintOpen(false);
  }

  function handleCheck() {
    if (selected === null || checked) {
      return;
    }
    setChecked(true);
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
            <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {round.wordEn}
            </span>
          </div>
        }
        listenText={round.wordEn}
        hintText={hintText}
        hintFallbackKey="synonymAntonym"
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      <p id={selectPromptId} className="sr-only">
        {relationLabel} {round.wordEn}
      </p>

      <InstantMultipleChoiceOptions
        options={round.options}
        correctIndex={round.correctIndex}
        selected={selected}
        revealed={checked}
        onSelect={(optionIndex) => {
          if (checked) {
            return;
          }
          setSelected(optionIndex);
        }}
        labelledBy={selectPromptId}
        optionsAriaLabel={tTopic("optionsAria")}
        className={cn("grid-cols-2")}
      />

      {checked && !isCorrect ? (
        <p
          className="rounded-xl border border-rose-500/50 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-900 dark:text-rose-100"
          role="status"
          aria-live="polite"
        >
          <span className="text-muted-foreground">
            {t("mcGameWrong", {
              answer: round.options[round.correctIndex] ?? "",
            })}
          </span>
        </p>
      ) : null}
      {checked && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {t("mcGameCorrect")}
        </p>
      ) : null}

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          handleCheck();
        }}
      >
        <ExerciseStepNav
          canGoPrevious={index > 0}
          canGoNext={index < rounds.length - 1 && checked}
          onPrevious={() => goTo(index - 1)}
          onNext={() => goTo(index + 1)}
          nextLabel={t("nextRound")}
        >
          {!checked ? (
            <ExerciseCheckButton type="submit" disabled={selected === null}>
              <ListChecks className="size-4" aria-hidden />
              {t("checkAnswer")}
            </ExerciseCheckButton>
          ) : null}
        </ExerciseStepNav>
      </form>
    </div>
  );
}
