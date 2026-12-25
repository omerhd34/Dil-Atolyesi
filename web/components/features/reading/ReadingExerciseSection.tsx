"use client";

import { ListChecks, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { ExerciseQuestionHeader } from "@/components/features/exercises/ExerciseQuestionHeader";
import { TrueFalseChoiceButtons } from "@/components/features/exercises/TrueFalseChoiceButtons";
import { ExercisePercentBadge } from "@/components/features/topics/ExercisePercentBadge";
import { ExerciseResultDialog } from "@/components/features/topics/ExerciseResultDialog";
import { ExerciseStepNav } from "@/components/features/topics/ExerciseStepNav";
import { Button } from "@/components/ui/Button";
import type { ReadingExerciseBlock } from "@/data/readings/types";
import { useExerciseNavigation } from "@/hooks/useExerciseNavigation";
import { isReadingAnswerAccepted } from "@/lib/readingAnswerCheck";
import {
  flattenReadingExerciseBlock,
  type FlatReadingExercise,
} from "@/lib/reading/flattenReadingExercises";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { cn } from "@/lib/utils";
import { recordReadingCorrectAnswer } from "@/lib/points/correctAnswerMetricAward";
import { ensureNrg, trySpendNrg } from "@/store/nrgStore";
import { requiredNrgForQuestions } from "@/lib/gamification/rules";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const PASS_PERCENT = EXAM_PASS_PERCENT;

type ReadingExerciseSectionProps = {
  sectionId: string;
  block: ReadingExerciseBlock;
  onComplete?: (passed: boolean, percent: number, correctCount: number) => void;
};

function readingQuestionId(item: FlatReadingExercise): string {
  return item.question.id;
}

type ReadingAnswerSlot = {
  answer: string;
  trueFalse: boolean | null;
  checked: boolean;
};

function createAnswerSlot(): ReadingAnswerSlot {
  return { answer: "", trueFalse: null, checked: false };
}

function isSlotCorrect(
  item: FlatReadingExercise,
  slot: ReadingAnswerSlot,
): boolean {
  switch (item.kind) {
    case "reference":
      return isReadingAnswerAccepted(
        slot.answer,
        item.question.acceptedAnswers,
      );
    case "shortAnswer":
      return isReadingAnswerAccepted(
        slot.answer,
        item.question.acceptedAnswers,
      );
    case "trueFalse":
      return slot.trueFalse === item.question.answer;
    case "fillBlank": {
      const accepted = [
        item.question.answer,
        ...(item.question.acceptedAnswers ?? []),
      ];
      return isReadingAnswerAccepted(slot.answer, accepted);
    }
    default:
      return false;
  }
}

function countCorrect(
  items: FlatReadingExercise[],
  slots: ReadingAnswerSlot[],
): number {
  return items.reduce((count, item, index) => {
    const slot = slots[index];
    if (slot?.checked && isSlotCorrect(item, slot)) {
      return count + 1;
    }
    return count;
  }, 0);
}

function canCheckItem(
  item: FlatReadingExercise,
  slot: ReadingAnswerSlot,
): boolean {
  if (item.kind === "trueFalse") {
    return slot.trueFalse !== null;
  }
  return slot.answer.trim() !== "";
}

export function ReadingExerciseSection({
  sectionId,
  block,
  onComplete,
}: ReadingExerciseSectionProps) {
  const tReading = useTranslations("Reading");
  const tTopic = useTranslations("Topic");

  const items = useMemo(() => flattenReadingExerciseBlock(block), [block]);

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
    length: items.length,
    createSlot: createAnswerSlot,
  });

  const item = items.length > 0 ? items[index] : undefined;
  const isCorrect =
    item != null &&
    current != null &&
    current.checked &&
    isSlotCorrect(item, current);
  const questionId = item != null ? readingQuestionId(item) : "";

  const metricInflightRef = useRef<string | null>(null);
  useEffect(() => {
    metricInflightRef.current = null;
  }, [questionId]);

  useEffect(() => {
    if (!item || !resultOpen || !isCorrect) {
      return;
    }
    const inflightKey = `${sectionId}:${readingQuestionId(item)}`;
    if (metricInflightRef.current === inflightKey) {
      return;
    }
    metricInflightRef.current = inflightKey;
    void recordReadingCorrectAnswer(sectionId, readingQuestionId(item));
  }, [isCorrect, item, resultOpen, sectionId]);

  if (items.length === 0) {
    return (
      <p className="page-subtitle mt-0">
        {<BoldMessageText text={tReading("noExercises")} />}
      </p>
    );
  }

  if (!item || !current) {
    return null;
  }

  const canRestart = index > 0;
  const continueLabel = tTopic(nextLabelKey);

  function handleRestart() {
    if (ensureNrg(requiredNrgForQuestions(items.length))) {
      resetSession();
    }
  }

  const answered = slots.filter((slot) => slot.checked).length;
  const percent =
    items.length === 0 ? 0 : Math.round((answered / items.length) * 100);
  const correctCount = countCorrect(items, slots);
  const scorePercent =
    items.length === 0 ? 0 : Math.round((correctCount / items.length) * 100);
  const passed = scorePercent >= PASS_PERCENT;

  if (finished) {
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
        <h2 className="page-title">
          {<BoldMessageText text={tTopic("finishedTitle")} />}
        </h2>
        <p className="page-subtitle mt-0">
          {
            <BoldMessageText
              text={tReading("scoreSummary", {
                correct: correctCount,
                total: items.length,
                percent: scorePercent,
              })}
            />
          }
        </p>
        <Button type="button" onClick={handleRestart}>
          {<BoldMessageText text={tTopic("retry")} />}
        </Button>
      </div>
    );
  }

  function handleCheck(event?: FormEvent) {
    event?.preventDefault();
    if (!item || !current || !canCheckItem(item, current) || current.checked) {
      return;
    }
    if (!trySpendNrg()) {
      return;
    }
    updateCurrent({ checked: true });
    setResultOpen(true);
  }

  function handleNext() {
    handleAdvance((answeredSlots) => {
      const correct = countCorrect(items, answeredSlots);
      const total = items.length;
      const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
      onComplete?.(pct >= PASS_PERCENT, pct, correct);
    });
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-brand-500 dark:text-brand-400">
          {
            <BoldMessageText
              text={tTopic("progress", {
                current: index + 1,
                total: items.length,
              })}
            />
          }
        </p>
        <ExercisePercentBadge percent={percent} />
      </div>

      <article className="workshop-card space-y-5">
        <ExerciseQuestionBody
          item={item}
          slot={current}
          checked={current.checked}
          isCorrect={isCorrect}
          onAnswerChange={(answer) => updateCurrent({ answer })}
          onTrueFalseChange={(trueFalse) => updateCurrent({ trueFalse })}
        />

        <form className="space-y-4" onSubmit={handleCheck}>
          <ExerciseStepNav
            canGoPrevious={canGoPrevious}
            canGoNext={canGoNext}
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
                  onClick={handleRestart}
                >
                  <RotateCcw className="size-4" aria-hidden />
                  {<BoldMessageText text={tTopic("restart")} />}
                </Button>
              ) : null
            }
          >
            {!current.checked ? (
              <ExerciseCheckButton
                type="submit"
                disabled={!canCheckItem(item, current)}
              >
                <ListChecks className="size-4" aria-hidden />
                {<BoldMessageText text={tTopic("check")} />}
              </ExerciseCheckButton>
            ) : null}
          </ExerciseStepNav>
        </form>
      </article>

      <ExerciseResultDialog
        open={resultOpen && current.checked}
        variant={isCorrect ? "correct" : "incorrect"}
        onOpenChange={setResultOpen}
        onContinue={handleNext}
        continueLabel={continueLabel}
      />
    </div>
  );
}

function ExerciseQuestionBody({
  item,
  slot,
  checked,
  isCorrect,
  onAnswerChange,
  onTrueFalseChange,
}: {
  item: FlatReadingExercise;
  slot: ReadingAnswerSlot;
  checked: boolean;
  isCorrect: boolean;
  onAnswerChange: (value: string) => void;
  onTrueFalseChange: (value: boolean) => void;
}) {
  const tReading = useTranslations("Reading");

  switch (item.kind) {
    case "reference":
      return (
        <div className="space-y-4">
          <ExerciseQuestionHeader
            title={
              <>
                {item.question.prompt}{" "}
                <span className="text-base font-normal text-brand-500">
                  (
                  {
                    <BoldMessageText
                      text={tReading("paragraphRef", {
                        number: item.question.paragraphRef,
                      })}
                    />
                  }
                  )
                </span>
              </>
            }
            hint={item.question.hint}
          />
          <label className="flex w-full flex-col gap-1.5 text-sm">
            <input
              type="text"
              value={slot.answer}
              disabled={checked}
              onChange={(event) => onAnswerChange(event.target.value)}
              placeholder={tReading("answerPlaceholder")}
              autoComplete="off"
              spellCheck={false}
              className={inputClassName(checked, isCorrect)}
            />
          </label>
        </div>
      );
    case "shortAnswer":
      return (
        <div className="space-y-4">
          <ExerciseQuestionHeader
            title={item.question.prompt}
            hint={item.question.hint}
          />
          <label className="flex w-full flex-col gap-1.5 text-sm">
            <textarea
              rows={3}
              value={slot.answer}
              disabled={checked}
              onChange={(event) => onAnswerChange(event.target.value)}
              placeholder={tReading("answerPlaceholderLong")}
              className={cn(
                "w-full resize-y rounded-lg border bg-surface px-3 py-2 text-sm text-brand-950 outline-none transition-colors",
                "placeholder:text-brand-600/60 dark:bg-brand-900 dark:text-brand-100",
                inputBorderClassName(checked, isCorrect),
              )}
            />
          </label>
        </div>
      );
    case "trueFalse":
      return (
        <div className="space-y-4">
          <ExerciseQuestionHeader
            title={item.question.statement}
            hint={item.question.hint}
          />
          <TrueFalseChoiceButtons
            trueLabel={tReading("trueLabel")}
            falseLabel={tReading("falseLabel")}
            trueCaption={tReading("trueCaption")}
            falseCaption={tReading("falseCaption")}
            selected={slot.trueFalse}
            correctAnswer={item.question.answer}
            revealed={checked}
            onSelect={onTrueFalseChange}
          />
        </div>
      );
    case "fillBlank":
      return (
        <div className="space-y-4">
          <ExerciseQuestionHeader
            title={tReading("sectionFillBlank")}
            hint={item.question.hint}
          />
          <p className="flex flex-wrap items-center gap-1 text-base leading-7 text-brand-800 dark:text-brand-200">
            <span>{item.question.before}</span>
            <input
              type="text"
              value={slot.answer}
              disabled={checked}
              onChange={(event) => onAnswerChange(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              className={cn(
                "inline-flex h-11 max-w-48 min-w-28 rounded-lg border bg-surface px-3 text-sm outline-none",
                inputBorderClassName(checked, isCorrect),
              )}
            />
            <span>{item.question.after}</span>
          </p>
        </div>
      );
    default:
      return null;
  }
}

function inputClassName(checked: boolean, isCorrect: boolean): string {
  return cn(
    "h-11 rounded-lg border bg-surface px-3 text-brand-950 outline-none transition-colors",
    "placeholder:text-brand-600/60 focus:ring-2",
    "dark:bg-brand-900 dark:text-brand-100 dark:placeholder:text-brand-400/70",
    inputBorderClassName(checked, isCorrect),
  );
}

function inputBorderClassName(checked: boolean, isCorrect: boolean): string {
  if (checked && isCorrect) {
    return "border-emerald-500/60 focus:border-emerald-500 focus:ring-emerald-500/20";
  }
  if (checked && !isCorrect) {
    return "border-red-500/60 focus:border-red-500 focus:ring-red-500/20";
  }
  return "border-brand-400/70 focus:border-brand-800 focus:ring-brand-800/20 dark:border-brand-600 dark:focus:border-brand-400 dark:focus:ring-brand-400/20";
}
