"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { HangmanFigure } from "@/components/features/games/vocabulary/HangmanFigure";
import { HangmanLetterSlots } from "@/components/features/games/vocabulary/HangmanLetterSlots";
import {
  GAME_SESSION_CARD_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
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
import { gameCardClass } from "@/components/features/games/shared/gameCardStyles";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameHangmanSessionProps = {
  rounds: GameHangmanRound[];
};

type HangmanPlay = {
  guessed: Set<string>;
  mistakes: number;
};

const INITIAL_PLAY: HangmanPlay = { guessed: new Set(), mistakes: 0 };

export function GameHangmanSession({ rounds }: GameHangmanSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [{ guessed, mistakes }, updatePlay] = useRoundState(
    index,
    INITIAL_PLAY,
  );
  const round = rounds[index];

  const won = useMemo(() => {
    if (!round) {
      return false;
    }
    return isHangmanAnswerComplete(round.answer, guessed);
  }, [guessed, round]);

  const lost = mistakes >= HANGMAN_MAX_MISTAKES;
  const finished = won || lost;

  useReportRound(index, finished ? won : null);

  useAutoAdvance({
    ready: won,
    index,
    total: rounds.length,
    goTo,
  });

  if (!round) {
    return null;
  }

  const promptText = round.promptTr.trim();
  const extraHint = round.hint.trim();

  function handleGuess(letter: string) {
    if (finished || guessed.has(letter)) {
      return;
    }
    const missed = !isHangmanCorrectLetter(round.answer, letter);
    updatePlay((previous) => ({
      guessed: new Set(previous.guessed).add(letter),
      mistakes: previous.mistakes + (missed ? 1 : 0),
    }));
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
        stepLabel={t("hangmanStepPrompt")}
        prompt={promptText ? <LessonBoldText text={promptText} /> : null}
        promptLarge={isLargeGamePrompt(promptText)}
        listenText={finished ? round.answer : null}
        hintText={extraHint}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((v) => !v)}
      />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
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
          won={won}
        />
      </div>

      <div
        className="flex flex-col gap-2.5"
        role="group"
        aria-label={t("hangmanKeyboardAria")}
      >
        {HANGMAN_KEYBOARD_ROWS.map((row) => (
          <div key={row} className="flex justify-center gap-1 sm:gap-1.5">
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
                    gameCardClass(
                      correct
                        ? "correct"
                        : wrong
                          ? "wrong"
                          : finished
                            ? "muted"
                            : "idle",
                      !finished && !used,
                    ),
                    "flex h-11 min-w-0 max-w-11 flex-1 items-center justify-center rounded-xl text-center text-base font-semibold",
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
