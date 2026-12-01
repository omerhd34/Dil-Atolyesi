"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/gameSessionLayout";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { GameHangmanRound } from "@/data/games/types";
import { cn } from "@/lib/utils";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");
const MAX_MISTAKES = 6;

type GameHangmanSessionProps = {
  rounds: GameHangmanRound[];
};

function maskWord(answer: string, guessed: Set<string>): string {
  return answer
    .split("")
    .map((char) => {
      if (char === " " || char === "-" || char === "'") {
        return char;
      }
      return guessed.has(char) ? char : "_";
    })
    .join(" ");
}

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
    return round.answer
      .split("")
      .every(
        (char) =>
          char === " " ||
          char === "-" ||
          char === "'" ||
          guessed.has(char.toLowerCase()),
      );
  }, [guessed, round]);

  const lost = mistakes >= MAX_MISTAKES;

  if (!round) {
    return null;
  }

  const finished = won || lost;

  function handleGuess(letter: string) {
    if (finished || guessed.has(letter)) {
      return;
    }
    const next = new Set(guessed);
    next.add(letter);
    setGuessed(next);
    if (!round.answer.includes(letter)) {
      setMistakes((count) => count + 1);
    }
  }

  function resetRound(next: GameHangmanRound) {
    setGuessed(new Set());
    setMistakes(0);
    void next;
  }

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    setHintOpen(false);
    resetRound(rounds[nextIndex]!);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("hangmanInstruction")}
        listenText={round.hint}
        hintText={round.hint}
        hintFallbackKey="hangman"
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((v) => !v)}
      />
      <p className="text-xs text-muted-foreground">
        {t("hangmanMistakes", { count: mistakes, max: MAX_MISTAKES })}
      </p>
      <p className="font-mono text-2xl tracking-[0.35em] uppercase">
        {maskWord(round.answer, guessed)}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {ALPHABET.map((letter) => {
          const used = guessed.has(letter);
          return (
            <Button
              key={letter}
              type="button"
              size="sm"
              variant={used ? "secondary" : "outline"}
              disabled={finished || used}
              className={cn("min-w-9 px-2 uppercase")}
              onClick={() => handleGuess(letter)}
            >
              {letter}
            </Button>
          );
        })}
      </div>
      {finished ? (
        <p className="text-sm text-muted-foreground">
          {won
            ? t("hangmanWin", { word: round.answer })
            : t("hangmanLose", { word: round.answer })}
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
