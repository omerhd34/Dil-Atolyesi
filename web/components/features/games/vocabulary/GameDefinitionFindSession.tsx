"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, CircleHelp, Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import {
  GAME_SESSION_CARD_CLASS,
  isLargeGamePrompt,
} from "@/components/features/games/shared/gameSessionLayout";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { GameDefinitionFindRound } from "@/data/games/types";
import {
  buildLettersFromRevealed,
  definitionAnswersMatch,
  definitionTypedWord,
  displayDefinitionLetter,
  isDefinitionLetterChar,
  isDefinitionWordComplete,
  nextHiddenLetterIndex,
  normalizeDefinitionLetterInput,
  splitDefinitionAnswer,
  starterRevealedIndices,
} from "@/lib/games/definitionFind";
import {
  GAME_INPUT_CLASS,
  GAME_INPUT_FOCUS_CLASS,
  gameCardClass,
} from "@/components/features/games/shared/gameCardStyles";
import { useHintPayment } from "@/hooks/useHintPayment";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameDefinitionFindSessionProps = {
  rounds: GameDefinitionFindRound[];
};

type RoundPhase = "playing" | "correct" | "wrong" | "gaveUp";

type RoundPlay = {
  revealed: ReadonlySet<number>;
  letters: string[];
  phase: RoundPhase;
  usedHint: boolean;
};

const EMPTY_PLAY: RoundPlay = {
  revealed: new Set(),
  letters: [],
  phase: "playing",
  usedHint: false,
};

function initRoundState(round: GameDefinitionFindRound): RoundPlay {
  const starterCount = round.starterRevealed ?? 1;
  const revealed = new Set(starterRevealedIndices(round.answer, starterCount));
  return {
    revealed,
    letters: buildLettersFromRevealed(round.answer, revealed),
    phase: "playing",
    usedHint: starterCount > 0,
  };
}

export function GameDefinitionFindSession({
  rounds,
}: GameDefinitionFindSessionProps) {
  const t = useTranslations("Games");
  const { payForHint, deniedKey } = useHintPayment();
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const round = rounds[index];

  const initialPlay = useMemo(
    () => (round ? initRoundState(round) : EMPTY_PLAY),
    [round],
  );
  const [{ revealed, letters, phase, usedHint }, updatePlay] = useRoundState(
    index,
    initialPlay,
  );

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const chars = useMemo(
    () => (round ? splitDefinitionAnswer(round.answer) : []),
    [round],
  );

  const finished = phase !== "playing";

  useEffect(() => {
    if (phase !== "playing" || !round) {
      return;
    }
    if (!isDefinitionWordComplete(round.answer, letters, revealed)) {
      return;
    }
    const typed = definitionTypedWord(round.answer, letters, revealed);
    if (definitionAnswersMatch(typed, round.answer)) {
      updatePlay((previous) => ({ ...previous, phase: "correct" }));
    }
  }, [letters, revealed, phase, round, updatePlay]);

  useReportRound(index, finished ? phase === "correct" : null);

  useAutoAdvance({
    ready: phase === "correct",
    index,
    total: rounds.length,
    goTo,
  });

  if (!round) {
    return null;
  }

  const canCheck =
    !finished && isDefinitionWordComplete(round.answer, letters, revealed);

  function handleCheck() {
    if (!canCheck) {
      return;
    }
    updatePlay((previous) => ({ ...previous, phase: "wrong" }));
  }

  function focusInputAt(charIndex: number) {
    const next = inputRefs.current[charIndex];
    next?.focus();
    next?.select();
  }

  function firstEditableIndex(from = 0): number | null {
    for (let i = from; i < chars.length; i++) {
      if (isDefinitionLetterChar(chars[i]!) && !revealed.has(i)) {
        return i;
      }
    }
    return null;
  }

  function handleLetterChange(charIndex: number, raw: string) {
    if (finished || revealed.has(charIndex)) {
      return;
    }
    const nextChar = normalizeDefinitionLetterInput(raw);
    if (raw.slice(-1) && !nextChar) {
      return;
    }
    updatePlay((previous) => ({
      ...previous,
      letters: previous.letters.map((letter, letterIndex) =>
        letterIndex === charIndex ? nextChar : letter,
      ),
    }));
    if (nextChar) {
      const following = firstEditableIndex(charIndex + 1);
      if (following !== null) {
        window.requestAnimationFrame(() => focusInputAt(following));
      }
    }
  }

  function handleKeyDown(
    charIndex: number,
    key: string,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (finished) {
      return;
    }
    if (key === "Enter") {
      event.preventDefault();
      handleCheck();
      return;
    }
    if (key === "Backspace" && !letters[charIndex]?.trim()) {
      event.preventDefault();
      for (let i = charIndex - 1; i >= 0; i--) {
        if (isDefinitionLetterChar(chars[i]!) && !revealed.has(i)) {
          updatePlay((previous) => ({
            ...previous,
            letters: previous.letters.map((letter, letterIndex) =>
              letterIndex === i ? "" : letter,
            ),
          }));
          focusInputAt(i);
          break;
        }
      }
    }
  }

  function revealNextLetter() {
    if (finished) {
      return;
    }
    const hidden = nextHiddenLetterIndex(round.answer, revealed);
    if (hidden === null) {
      return;
    }
    if (!payForHint(String(index))) {
      return;
    }
    const char = chars[hidden]!.toLocaleLowerCase("en-US");
    updatePlay((previous) => ({
      ...previous,
      revealed: new Set(previous.revealed).add(hidden),
      letters: previous.letters.map((letter, letterIndex) =>
        letterIndex === hidden ? char : letter,
      ),
      usedHint: true,
    }));
  }

  function handleGiveUp() {
    if (finished) {
      return;
    }
    const allLetters = new Set<number>();
    chars.forEach((char, i) => {
      if (isDefinitionLetterChar(char)) {
        allLetters.add(i);
      }
    });
    updatePlay((previous) => ({
      ...previous,
      revealed: allLetters,
      letters: buildLettersFromRevealed(round.answer, allLetters),
      phase: "gaveUp",
    }));
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
    inputRefs.current = [];
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("definitionFindPrompt")}
        prompt={
          <div className="flex flex-col items-start gap-2">
            <Badge
              variant="outline"
              className="shrink-0 border-teal-500/50 bg-teal-500/10 font-medium tracking-normal text-teal-800 dark:text-teal-200"
            >
              {round.posTr}
            </Badge>
            <p>{round.definitionEn}</p>
          </div>
        }
        promptLarge={isLargeGamePrompt(round.definitionEn)}
        listenText={finished ? round.answer : null}
        hintText={round.hint ?? ""}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
        onPayForHint={() => payForHint(String(index))}
        hintDenied={deniedKey === String(index)}
      />

      <div
        className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        role="group"
        aria-label={t("definitionFindSlotsAria")}
      >
        {chars.map((char, charIndex) => {
          if (!isDefinitionLetterChar(char)) {
            return (
              <span
                key={`space-${charIndex}`}
                className="w-2 sm:w-3"
                aria-hidden
              />
            );
          }
          const locked = revealed.has(charIndex);
          const value = letters[charIndex] ?? "";
          const displayValue = locked
            ? displayDefinitionLetter(chars[charIndex] ?? "")
            : displayDefinitionLetter(value);
          return (
            <input
              key={`slot-${charIndex}`}
              ref={(el) => {
                inputRefs.current[charIndex] = el;
              }}
              type="text"
              inputMode="text"
              maxLength={1}
              value={displayValue}
              disabled={finished || locked}
              spellCheck={false}
              autoComplete="off"
              aria-label={t("definitionFindLetterAria", {
                index: charIndex + 1,
              })}
              className={cn(
                gameCardClass(
                  locked || phase === "correct"
                    ? "correct"
                    : phase === "wrong"
                      ? "wrong"
                      : "idle",
                ),
                GAME_INPUT_CLASS,
                "size-11 text-center text-xl font-semibold sm:size-13 sm:text-2xl",
                !locked &&
                  !finished &&
                  cn("cursor-text", GAME_INPUT_FOCUS_CLASS),
              )}
              onChange={(event) =>
                handleLetterChange(charIndex, event.target.value)
              }
              onKeyDown={(event) => handleKeyDown(charIndex, event.key, event)}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={finished}
          className="min-w-0 gap-1 px-2 text-xs xs:gap-2 xs:px-3 xs:text-sm"
          onClick={revealNextLetter}
        >
          <Lightbulb className="size-4 shrink-0" aria-hidden />
          {<BoldMessageText text={t("definitionFindRevealLetter")} />}
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={finished}
          className="min-w-0 gap-1 px-2 text-xs xs:gap-2 xs:px-3 xs:text-sm"
          onClick={handleGiveUp}
        >
          <CircleHelp className="size-4 shrink-0" aria-hidden />
          {<BoldMessageText text={t("definitionFindGiveUp")} />}
        </Button>
      </div>

      {finished ? (
        <p
          className={cn(
            "rounded-xl border px-4 py-3 text-sm font-medium",
            phase === "correct"
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100"
              : "border-rose-500/50 bg-rose-500/10 text-rose-900 dark:text-rose-100",
          )}
          role="status"
          aria-live="polite"
        >
          <BoldMessageText
            text={
              phase === "correct"
                ? t("definitionFindCorrect", { word: round.answer })
                : phase === "wrong"
                  ? t("definitionFindWrong", { word: round.answer })
                  : t("definitionFindRevealAnswer", { word: round.answer })
            }
          />
        </p>
      ) : null}

      {usedHint && !finished ? (
        <p className="text-center text-xs text-muted-foreground">
          {<BoldMessageText text={t("definitionFindHintUsed")} />}
        </p>
      ) : null}

      <ExerciseStepNav
        canGoPrevious={index > 0}
        canGoNext={index < rounds.length - 1 && finished}
        onPrevious={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        nextLabel={t("nextRound")}
      >
        {!finished ? (
          <Button type="button" onClick={handleCheck} disabled={!canCheck}>
            <Check className="size-4" aria-hidden />
            {t("checkAnswer")}
          </Button>
        ) : null}
      </ExerciseStepNav>
    </div>
  );
}
