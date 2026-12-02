"use client";

import { useMemo, useState } from "react";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { GameSessionHeader } from "@/components/features/games/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { GameWordWebRound } from "@/data/games/types";
import { cn } from "@/lib/utils";

const BLANK_TOKEN = "___";

type GameWordWebSessionProps = {
  rounds: GameWordWebRound[];
};

function countAnswerLetters(answer: string): number {
  const letters = [...answer].filter((ch) => /[a-zA-Z]/.test(ch)).length;
  return Math.max(1, letters);
}

function blankGlyphsForAnswer(answer: string): string {
  const count = countAnswerLetters(answer);
  return Array.from({ length: count }, () => "_").join(" ");
}

function WordWebPrompt({
  patternEn,
  answerEn,
}: {
  patternEn: string;
  answerEn: string;
}) {
  const parts = useMemo(() => patternEn.split(BLANK_TOKEN), [patternEn]);
  const blankDisplay = useMemo(
    () => blankGlyphsForAnswer(answerEn),
    [answerEn],
  );

  return (
    <div className="space-y-2 text-center">
      <p className="text-xl font-semibold leading-snug text-foreground sm:text-2xl">
        <span
          className="mr-1 inline-block align-bottom tracking-widest"
          aria-hidden
        >
          {blankDisplay}
        </span>
        {parts[1] ? <LessonBoldText text={parts[1].trim()} /> : null}
      </p>
    </div>
  );
}

export function GameWordWebSession({ rounds }: GameWordWebSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const round = rounds[index];

  if (!round) {
    return null;
  }

  const isCorrect = checked && selected === round.correctIndex;
  const selectPromptId = `${round.id}-word-web-prompt`;

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setSelected(null);
    setChecked(false);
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
        stepLabel={t("wordWebStepPrompt")}
      />

      <div className="overflow-hidden rounded-2xl border border-border/70 bg-background/40 shadow-sm">
        <div className="px-4 py-4 sm:px-5 sm:py-5">
          <WordWebPrompt
            patternEn={round.patternEn}
            answerEn={round.options[round.correctIndex] ?? ""}
          />
        </div>
        <div
          role="note"
          className="border-t border-brand-300/40 bg-brand-50/95 px-4 py-3.5 text-center sm:px-5 sm:py-4 dark:border-brand-600/35 dark:bg-brand-950/45"
        >
          <p className="text-lg font-semibold leading-snug text-brand-950 sm:text-xl dark:text-brand-50">
            <BoldMessageText text={round.meaningTr} />
          </p>
        </div>
      </div>

      <p id={selectPromptId} className="sr-only">
        {t("wordWebStepPrompt")} {round.meaningTr}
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
