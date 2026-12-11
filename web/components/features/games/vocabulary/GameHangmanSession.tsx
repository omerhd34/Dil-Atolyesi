"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { HangmanFigure } from "@/components/features/games/vocabulary/HangmanFigure";
import { HangmanLetterSlots } from "@/components/features/games/vocabulary/HangmanLetterSlots";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { GameHangmanRound } from "@/data/games/types";
import {
  HANGMAN_KEYBOARD_ROWS,
  HANGMAN_MAX_MISTAKES,
  displayHangmanLetter,
  isHangmanAnswerComplete,
  isHangmanCorrectLetter,
  normalizeHangmanAnswer,
} from "@/lib/games/hangman";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameHangmanSessionProps = {
  rounds: GameHangmanRound[];
};

export function GameHangmanSession({ rounds }: GameHangmanSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [guessed, setGuessed] = useState<Set<string>>(() => new Set());
  const [mistakes, setMistakes] = useState(0);
  const round = rounds[index];

  const won = useMemo(() => {
    if (!round) {
      return false;
    }
    return isHangmanAnswerComplete(round.answer, guessed);
  }, [guessed, round]);

  const lost = mistakes >= HANGMAN_MAX_MISTAKES;
  const finished = won || lost;

  if (!round) {
    return null;
  }

  const promptText = round.promptTr.trim();
  const extraHint = round.hint.trim();

  function handleGuess(letter: string) {
    if (finished || guessed.has(letter)) {
      return;
    }
    const next = new Set(guessed);
    next.add(letter);
    setGuessed(next);
    if (!isHangmanCorrectLetter(round.answer, letter)) {
      setMistakes((count) => count + 1);
    }
  }

  function resetRoundState() {
    setGuessed(new Set());
    setMistakes(0);
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
    resetRoundState();
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("hangmanStepPrompt")}
        hintText={extraHint}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((v) => !v)}
      />

      {promptText ? (
        <div
          role="note"
          className="rounded-2xl border border-brand-300/50 bg-brand-50/90 px-4 py-3 text-sm leading-relaxed text-brand-950 dark:border-brand-600/40 dark:bg-brand-950/35 dark:text-brand-50"
        >
          <LessonBoldText text={promptText} />
        </div>
      ) : null}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-end sm:justify-center lg:flex-col">
          <HangmanFigure
            mistakes={mistakes}
            maxMistakes={HANGMAN_MAX_MISTAKES}
          />
          <p className="text-center text-sm text-muted-foreground sm:text-left lg:text-center">
            <BoldMessageText
              text={t("hangmanMistakes", {
                count: mistakes,
                max: HANGMAN_MAX_MISTAKES,
              })}
              emphasisClassName="font-semibold text-foreground"
            />
          </p>
          <div
            className="flex flex-wrap justify-center gap-1.5"
            aria-label={t("hangmanLivesAria")}
          >
            {Array.from({ length: HANGMAN_MAX_MISTAKES }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "size-2.5 rounded-full border transition-colors",
                  i < mistakes
                    ? "border-rose-500/60 bg-rose-500"
                    : "border-border bg-muted/50",
                )}
              />
            ))}
          </div>
        </div>

        <HangmanLetterSlots
          answer={round.answer}
          guessed={guessed}
          finished={finished}
        />
      </div>

      <div
        className="flex flex-col gap-1.5"
        role="group"
        aria-label={t("hangmanKeyboardAria")}
      >
        {HANGMAN_KEYBOARD_ROWS.map((row) => (
          <div key={row} className="flex flex-wrap justify-center gap-1.5">
            {row.split("").map((letter) => {
              const used = guessed.has(letter);
              const correct =
                used && isHangmanCorrectLetter(round.answer, letter);
              const wrong = used && !correct;
              return (
                <Button
                  key={letter}
                  type="button"
                  variant="unstyled"
                  disabled={finished || used}
                  className={cn(
                    "flex min-h-10 w-9 items-center justify-center rounded-lg border px-0 text-center text-sm font-semibold transition-colors sm:w-10",
                    correct &&
                      "border-emerald-500/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100",
                    wrong &&
                      "border-rose-500/45 bg-rose-500/12 text-rose-900 dark:text-rose-100",
                    !used &&
                      "border-border bg-background/80 hover:bg-muted/60 disabled:opacity-100",
                  )}
                  onClick={() => handleGuess(letter)}
                >
                  {displayHangmanLetter(letter)}
                </Button>
              );
            })}
          </div>
        ))}
      </div>

      {finished ? (
        <p
          className={cn(
            "rounded-xl border px-4 py-3 text-sm font-medium",
            won
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100"
              : "border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-100",
          )}
          role="status"
          aria-live="polite"
        >
          <BoldMessageText
            text={
              won
                ? t("hangmanWin", {
                    word: normalizeHangmanAnswer(round.answer),
                  })
                : t("hangmanLose", {
                    word: normalizeHangmanAnswer(round.answer),
                  })
            }
            emphasisClassName={cn(
              "font-semibold",
              won
                ? "text-emerald-950 dark:text-emerald-50"
                : "text-rose-950 dark:text-rose-50",
            )}
          />
        </p>
      ) : null}

      <ExerciseStepNav
        canGoPrevious={index > 0}
        canGoNext={index < rounds.length - 1 && finished}
        onPrevious={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        nextLabel={t("nextRound")}
      />
    </div>
  );
}
