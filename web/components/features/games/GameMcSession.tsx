"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { GameSessionHeader } from "@/components/features/games/GameSessionHeader";
import { GAME_SESSION_CARD_CLASS } from "@/components/features/games/gameSessionLayout";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import type { GameHintFallbackKey } from "@/lib/games/gameHintFallbacks";
import { multipleChoiceSpeakText } from "@/lib/exerciseSpeakText";
import { cn } from "@/lib/utils";

export type GameMcSessionCopy = {
  stepPrompt: string;
  correct: string;
  wrongKey: "mcGameWrong";
};

type GameMcSessionProps = {
  rounds: MultipleChoiceExercise[];
  copy: GameMcSessionCopy;
  optionsClassName?: string;
  hintFallbackKey: GameHintFallbackKey;
  renderPrompt?: (exercise: MultipleChoiceExercise) => ReactNode;
};

export function GameMcSession({
  rounds,
  copy,
  optionsClassName,
  hintFallbackKey,
  renderPrompt,
}: GameMcSessionProps) {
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
  const selectPromptId = `${exercise.id}-mc-prompt`;
  const hintText = exercise.hint?.trim() ?? "";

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
        stepLabel={copy.stepPrompt}
        prompt={renderPrompt ? undefined : exercise.prompt}
        listenText={listenWord}
        hintText={hintText}
        hintFallbackKey={hintFallbackKey}
        hintOpen={hintOpen}
        onHintToggle={() => setHintOpen((value) => !value)}
      />

      {renderPrompt ? renderPrompt(exercise) : null}

      <p id={selectPromptId} className="sr-only">
        {copy.stepPrompt} {exercise.prompt}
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
        className={cn(optionsClassName)}
      />

      {checked ? (
        <p className="text-sm font-medium" role="status" aria-live="polite">
          {isCorrect ? (
            <span className="text-emerald-700 dark:text-emerald-300">
              {copy.correct}
            </span>
          ) : (
            <span className="text-muted-foreground">
              {t(copy.wrongKey, {
                answer: exercise.options[exercise.correctIndex] ?? "",
              })}
            </span>
          )}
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
