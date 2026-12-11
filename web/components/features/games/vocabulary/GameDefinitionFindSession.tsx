"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { CircleHelp, Lightbulb, ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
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
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameDefinitionFindSessionProps = {
  rounds: GameDefinitionFindRound[];
};

type RoundPhase = "playing" | "correct" | "wrong" | "gaveUp";

function initRoundState(round: GameDefinitionFindRound) {
  const starterCount = round.starterRevealed ?? 1;
  const revealed = new Set(starterRevealedIndices(round.answer, starterCount));
  return {
    revealed,
    letters: buildLettersFromRevealed(round.answer, revealed),
    phase: "playing" as RoundPhase,
    usedHint: starterCount > 0,
  };
}

export function GameDefinitionFindSession({
  rounds,
}: GameDefinitionFindSessionProps) {
  const t = useTranslations("Games");
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const round = rounds[index];

  const [revealed, setRevealed] = useState<Set<number>>(() =>
    round ? initRoundState(round).revealed : new Set(),
  );
  const [letters, setLetters] = useState<string[]>(() =>
    round ? initRoundState(round).letters : [],
  );
  const [phase, setPhase] = useState<RoundPhase>(() =>
    round ? initRoundState(round).phase : "playing",
  );
  const [usedHint, setUsedHint] = useState(() =>
    round ? initRoundState(round).usedHint : false,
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
      setPhase("correct");
    } else {
      setPhase("wrong");
    }
  }, [letters, revealed, phase, round]);

  const resetForRound = useCallback((nextRound: GameDefinitionFindRound) => {
    const state = initRoundState(nextRound);
    setRevealed(state.revealed);
    setLetters(state.letters);
    setPhase(state.phase);
    setUsedHint(state.usedHint);
    inputRefs.current = [];
  }, []);

  if (!round) {
    return null;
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
    setLetters((prev) => {
      const next = [...prev];
      next[charIndex] = nextChar;
      return next;
    });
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
    if (key === "Backspace" && !letters[charIndex]?.trim()) {
      event.preventDefault();
      for (let i = charIndex - 1; i >= 0; i--) {
        if (isDefinitionLetterChar(chars[i]!) && !revealed.has(i)) {
          setLetters((prev) => {
            const next = [...prev];
            next[i] = "";
            return next;
          });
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
    const char = chars[hidden]!.toLocaleLowerCase("en-US");
    setRevealed((prev) => new Set(prev).add(hidden));
    setLetters((prev) => {
      const next = [...prev];
      next[hidden] = char;
      return next;
    });
    setUsedHint(true);
  }

  function handleCheck() {
    if (finished) {
      return;
    }
    if (!isDefinitionWordComplete(round.answer, letters, revealed)) {
      return;
    }
    const typed = definitionTypedWord(round.answer, letters, revealed);
    if (definitionAnswersMatch(typed, round.answer)) {
      setPhase("correct");
    } else {
      setPhase("wrong");
    }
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
    setRevealed(allLetters);
    setLetters(buildLettersFromRevealed(round.answer, allLetters));
    setPhase("gaveUp");
  }

  function goTo(nextIndex: number) {
    const nextRound = rounds[nextIndex];
    if (!nextRound) {
      return;
    }
    setIndex(nextIndex);
    setHintOpen(false);
    resetForRound(nextRound);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("definitionFindPrompt")}
        hintText={round.hint ?? ""}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      <div className="flex flex-wrap items-start gap-2">
        <Badge
          variant="outline"
          className="shrink-0 border-teal-500/50 bg-teal-500/10 font-medium text-teal-800 dark:text-teal-200"
        >
          {round.posTr}
        </Badge>
        <p className="min-w-0 flex-1 text-lg leading-snug font-semibold text-foreground">
          {round.definitionEn}
        </p>
      </div>

      <div
        className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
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
                "flex size-11 items-center justify-center rounded-xl border bg-background text-center font-mono text-xl font-semibold transition-colors sm:size-12",
                locked &&
                  "border-teal-500/45 bg-teal-500/10 text-teal-900 dark:text-teal-100",
                !locked &&
                  !finished &&
                  "border-border focus:border-teal-500/60 focus:ring-2 focus:ring-teal-500/25",
                finished && !locked && "border-border",
              )}
              onChange={(event) =>
                handleLetterChange(charIndex, event.target.value)
              }
              onKeyDown={(event) => handleKeyDown(charIndex, event.key, event)}
            />
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <ExerciseCheckButton
          type="button"
          disabled={finished}
          className="min-w-0 px-2 text-xs xs:px-3 xs:text-sm sm:gap-2"
          onClick={handleCheck}
        >
          <ListChecks className="size-4 shrink-0" aria-hidden />
          {<BoldMessageText text={t("checkAnswer")} />}
        </ExerciseCheckButton>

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
      />
    </div>
  );
}
