"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { GameSessionHeader } from "@/components/features/games/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { multipleChoiceSpeakText } from "@/lib/exerciseSpeakText";
import { cn } from "@/lib/utils";

type GameSentenceRepairSessionProps = {
  rounds: MultipleChoiceExercise[];
};

export function GameSentenceRepairSession({
  rounds,
}: GameSentenceRepairSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const exercise = rounds[index];

  useEffect(() => {
    setHintOpen(false);
  }, [exercise?.id]);

  if (!exercise) {
    return null;
  }

  const isCorrect = checked && selected === exercise.correctIndex;
  const listenWord = multipleChoiceSpeakText(exercise);
  const selectPromptId = `${exercise.id}-select-prompt`;

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setSelected(null);
    setChecked(false);
    setHintOpen(false);
  }

  const hintText = exercise?.hint?.trim() ?? "";
  const wrongReason =
    exercise.explanation?.trim() ||
    exercise.hint?.trim() ||
    t("sentenceRepairWrongFallback");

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
        stepLabel={<BoldMessageText text={t("sentenceRepairIncorrectLabel")} />}
        listenText={checked ? listenWord : null}
        hintText={hintText}
        hintFallbackKey="sentenceRepair"
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((v) => !v)}
      />

      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-red-400/30",
          "bg-linear-to-br from-red-500/12 via-background/90 to-rose-500/6",
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]",
          "dark:border-red-500/25 dark:from-red-950/50 dark:via-background/50 dark:to-rose-950/20",
        )}
      >
        <div
          className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-red-500/10 blur-2xl dark:bg-red-500/20"
          aria-hidden
        />
        <div className="flex items-center gap-3 px-4 py-4 sm:px-5 sm:py-5">
          <span
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/15 text-red-700 dark:text-red-300"
            aria-hidden
          >
            <AlertCircle className="size-5" strokeWidth={2.25} />
          </span>
          <p
            id={`${exercise.id}-incorrect`}
            className="min-w-0 flex-1 text-lg font-semibold leading-snug tracking-tight text-brand-950 dark:text-brand-50"
          >
            {exercise.prompt}
          </p>
        </div>
      </div>

      <p id={selectPromptId} className="text-sm font-medium text-foreground">
        <BoldMessageText text={t("sentenceRepairSelectPrompt")} />
      </p>

      <InstantMultipleChoiceOptions
        options={exercise.options}
        correctIndex={exercise.correctIndex}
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
        className="grid-cols-1"
      />

      {checked && !isCorrect ? (
        <p
          className="text-sm leading-relaxed text-muted-foreground"
          role="status"
          aria-live="polite"
        >
          <BoldMessageText text={wrongReason} />
        </p>
      ) : null}
      {checked && isCorrect ? (
        <p className="sr-only" role="status" aria-live="polite">
          {t("sentenceRepairCorrect")}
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
