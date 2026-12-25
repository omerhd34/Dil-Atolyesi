"use client";

import { ListChecks, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, type FormEvent } from "react";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { ExerciseFinishedSection } from "@/components/features/exercises/ExerciseFinishedSection";
import { ExerciseListenWordButton } from "@/components/features/exercises/ExerciseListenWordButton";
import { ExerciseQuestionHeader } from "@/components/features/exercises/ExerciseQuestionHeader";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { ExercisePercentBadge } from "@/components/features/topics/ExercisePercentBadge";
import { ExerciseResultDialog } from "@/components/features/topics/ExerciseResultDialog";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { MultipleChoiceExercise } from "@/data/grammar/types";
import {
  useExerciseCompletionPoints,
  type ExerciseOnComplete,
} from "@/hooks/useExerciseCompletionPoints";
import { useExerciseNavigation } from "@/hooks/useExerciseNavigation";
import type { ExercisePointsScope } from "@/hooks/useCorrectAnswerXpAward";
import { useCorrectAnswerMetricAward } from "@/hooks/useCorrectAnswerMetricAward";
import { multipleChoiceSpeakText } from "@/lib/exerciseSpeakText";
import { cn } from "@/lib/utils";
import { ensureNrg, trySpendNrg } from "@/store/nrgStore";
import { requiredNrgForQuestions } from "@/lib/gamification/rules";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export type ExerciseSessionResult = {
  correct: number;
  total: number;
};

type ChoiceSlot = {
  selected: number | null;
  checked: boolean;
};

type MultipleChoiceExercisesProps = {
  exercises: MultipleChoiceExercise[];
  onComplete?: ExerciseOnComplete;
  onRestart?: () => void | boolean;
  initialIndex?: number;
  initialSlots?: ChoiceSlot[];
  progressShare?: number;
  onSessionChange?: (session: {
    index: number;
    correct: number;
    total: number;
    slots: ChoiceSlot[];
  }) => void;
  showHint?: boolean;
  onBackToTypes?: () => void;
  liveProgressPercent?: boolean;
  pointsScope?: ExercisePointsScope;
};

function createChoiceSlot(): ChoiceSlot {
  return { selected: null, checked: false };
}

function countCorrect(
  exercises: MultipleChoiceExercise[],
  slots: ChoiceSlot[],
) {
  return exercises.reduce((count, exercise, exerciseIndex) => {
    const slot = slots[exerciseIndex];
    if (slot?.checked && slot.selected === exercise.correctIndex) {
      return count + 1;
    }
    return count;
  }, 0);
}

export function MultipleChoiceExercises({
  exercises,
  onComplete,
  onRestart,
  initialIndex = 0,
  initialSlots,
  progressShare = 100,
  onSessionChange,
  showHint = true,
  onBackToTypes,
  liveProgressPercent = true,
  pointsScope,
}: MultipleChoiceExercisesProps) {
  const t = useTranslations("Topic");
  const skipSessionSave = useRef(true);
  const {
    pointsEarned,
    pointsAlreadyCounted,
    pointsBelowPassThreshold,
    runComplete,
  } = useExerciseCompletionPoints(onComplete);
  const completionRecorded = useRef(false);
  const {
    index,
    slots,
    current,
    finished,
    resultOpen,
    setResultOpen,
    nextLabelKey,
    canGoPrevious,
    canGoNext,
    updateCurrent,
    handlePrevious,
    handleAdvance,
    resetSession,
  } = useExerciseNavigation({
    length: exercises.length,
    createSlot: createChoiceSlot,
    initialIndex,
    initialSlots,
  });

  useEffect(() => {
    if (!onSessionChange) {
      return;
    }
    if (skipSessionSave.current) {
      skipSessionSave.current = false;
      return;
    }

    onSessionChange({
      index,
      correct: countCorrect(exercises, slots),
      total: exercises.length,
      slots: slots.map((slot) => ({
        selected: slot.selected,
        checked: slot.checked,
      })),
    });
  }, [exercises, index, onSessionChange, slots]);

  useEffect(() => {
    if (!finished || completionRecorded.current) {
      return;
    }
    completionRecorded.current = true;
    void runComplete({
      correct: countCorrect(exercises, slots),
      total: exercises.length,
    });
  }, [exercises, finished, runComplete, slots]);

  const exercise = exercises[index];
  const isCorrect =
    Boolean(current?.checked) &&
    exercise != null &&
    current.selected === exercise.correctIndex;
  const resultDialogOpen = resultOpen && Boolean(current?.checked);
  useCorrectAnswerMetricAward({
    scope: pointsScope,
    exerciseId: exercise?.id ?? "",
    isCorrect,
    active: resultDialogOpen && isCorrect,
  });
  function handleRetry() {
    if (!ensureNrg(requiredNrgForQuestions(exercises.length))) {
      return;
    }
    completionRecorded.current = false;
    resetSession();
  }

  if (exercises.length === 0 || !current) {
    return (
      <p className="page-subtitle mt-0">
        {<BoldMessageText text={t("noExercisesForType")} />}
      </p>
    );
  }

  if (!exercise) {
    return null;
  }

  const promptId = `${exercise.id}-prompt`;
  const listenWord = multipleChoiceSpeakText(exercise);
  const canRestart = index > 0;
  const continueLabel = t(nextLabelKey);
  const answered = slots.filter((slot) => slot.checked).length;
  const percent =
    exercises.length === 0
      ? 0
      : Math.round((answered / exercises.length) * progressShare);

  if (finished) {
    const correctCount = countCorrect(exercises, slots);
    return (
      <ExerciseFinishedSection
        correct={correctCount}
        total={exercises.length}
        onRetry={handleRetry}
        onBackToTypes={onBackToTypes}
        pointsEarned={pointsEarned}
        pointsAlreadyCounted={pointsAlreadyCounted}
        pointsBelowPassThreshold={pointsBelowPassThreshold}
      />
    );
  }

  function handleOptionSelect(optionIndex: number) {
    if (current.checked) {
      return;
    }
    if (!trySpendNrg()) {
      return;
    }
    updateCurrent({ selected: optionIndex, checked: true });
    setResultOpen(true);
  }

  function handleCheck(event?: FormEvent) {
    event?.preventDefault();
    if (current.selected === null || current.checked) {
      return;
    }
    if (!trySpendNrg()) {
      return;
    }
    updateCurrent({ checked: true });
    setResultOpen(true);
  }

  function handleNext() {
    handleAdvance(() => undefined);
  }

  return (
    <div
      className={cn(
        "mx-auto space-y-4",
        exercises.some((item) => item.options.length >= 6)
          ? "max-w-3xl"
          : "max-w-2xl",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-brand-500 dark:text-brand-400">
          {
            <BoldMessageText
              text={t("progress", {
                current: index + 1,
                total: exercises.length,
              })}
            />
          }
        </p>
        {liveProgressPercent ? (
          <ExercisePercentBadge percent={percent} />
        ) : null}
      </div>

      <article className="workshop-card space-y-5">
        <ExerciseQuestionHeader
          title={exercise.prompt}
          hint={exercise.hint}
          showHint={showHint}
          headingId={promptId}
          actions={
            current.checked && listenWord ? (
              <ExerciseListenWordButton text={listenWord} />
            ) : null
          }
        />

        <InstantMultipleChoiceOptions
          options={exercise.options}
          correctIndex={exercise.correctIndex}
          selected={current.selected}
          revealed={current.checked}
          onSelect={handleOptionSelect}
          labelledBy={promptId}
          optionsAriaLabel={t("optionsAria")}
        />

        <form className="space-y-4" onSubmit={handleCheck}>
          <ExerciseStepNav
            canGoPrevious={canGoPrevious}
            canGoNext={canGoNext && current.checked}
            nextLabel={continueLabel}
            nextVariant={current.checked ? "default" : "outline"}
            onPrevious={handlePrevious}
            onNext={handleNext}
            leading={
              canRestart ? (
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2"
                  onClick={() => {
                    if (onRestart?.() === false) {
                      return;
                    }
                    resetSession();
                  }}
                >
                  <RotateCcw className="size-4" aria-hidden />
                  {<BoldMessageText text={t("restart")} />}
                </Button>
              ) : null
            }
          >
            {!current.checked ? (
              <ExerciseCheckButton
                type="submit"
                disabled={current.selected === null}
              >
                <ListChecks className="size-4" aria-hidden />
                {<BoldMessageText text={t("check")} />}
              </ExerciseCheckButton>
            ) : null}
          </ExerciseStepNav>
        </form>
      </article>

      <ExerciseResultDialog
        open={resultOpen && Boolean(current?.checked)}
        variant={isCorrect ? "correct" : "incorrect"}
        explanation={exercise.explanation}
        onOpenChange={setResultOpen}
        onContinue={handleNext}
        continueLabel={continueLabel}
      />
    </div>
  );
}
