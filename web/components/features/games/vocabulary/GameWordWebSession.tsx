"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { GameSessionHeader } from "@/components/features/games/shared/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/shared/gameSessionLayout";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { GameWordWebRound } from "@/data/games/types";
import { cn } from "@/lib/utils";
import { useReportRound } from "@/components/features/games/shared/GameSessionResults";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { useRoundState } from "@/hooks/useRoundState";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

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
    <p>
      <span
        className="mr-1 inline-block align-bottom tracking-widest"
        aria-hidden
      >
        {blankDisplay}
      </span>
      {parts[1] ? <LessonBoldText text={parts[1].trim()} /> : null}
    </p>
  );
}

export function GameWordWebSession({ rounds }: GameWordWebSessionProps) {
  const t = useTranslations("Games");
  const tTopic = useTranslations("Topic");
  const [index, setIndex] = useState(0);
  const [selected, updateSelected] = useRoundState<number | null>(index, null);
  const checked = selected !== null;

  const round = rounds[index];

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
  const selectPromptId = `${round.id}-word-web-prompt`;

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
  }

  return (
    <div className={GAME_SESSION_CARD_CLASS}>
      <GameSessionHeader
        roundNumber={index + 1}
        totalRounds={rounds.length}
        stepLabel={t("wordWebStepPrompt")}
        prompt={
          <div className="space-y-1.5">
            <WordWebPrompt
              patternEn={round.patternEn}
              answerEn={round.options[round.correctIndex] ?? ""}
            />
            <p className="text-lg font-medium tracking-normal text-muted-foreground">
              <BoldMessageText text={round.meaningTr} />
            </p>
          </div>
        }
        promptLarge
        listenText={
          checked
            ? round.patternEn
                .replace(BLANK_TOKEN, round.options[round.correctIndex] ?? "")
                .replaceAll("**", "")
            : null
        }
      />

      <p id={selectPromptId} className="sr-only">
        {<BoldMessageText text={t("wordWebStepPrompt")} />} {round.meaningTr}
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
