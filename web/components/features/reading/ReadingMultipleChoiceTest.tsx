"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, CheckCircle2, RotateCcw, X, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ExerciseQuestionHeader } from "@/components/features/exercises/ExerciseQuestionHeader";
import type { ReadingMultipleChoiceQuestion } from "@/data/readings/types";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { InstantMultipleChoiceOptions } from "@/components/features/exercises/InstantMultipleChoiceOptions";
import { cn } from "@/lib/utils";
import { recordReadingCorrectAnswer } from "@/lib/points/correctAnswerMetricAward";
import { ensureNrg, trySpendNrg } from "@/store/nrgStore";
import { requiredNrgForQuestions } from "@/lib/gamification/rules";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";


const PRACTICE_PASS_PERCENT = EXAM_PASS_PERCENT;

type QuestionSlot = {
  selected: number;
  revealed: boolean;
};

type SkillTestNamespace = "Reading" | "Listening";

type ReadingMultipleChoiceTestProps = {
  sectionId: string;
  questions: ReadingMultipleChoiceQuestion[];
  onComplete?: (passed: boolean, percent: number, correctCount: number) => void;
  messageNamespace?: SkillTestNamespace;
};

function scoreFromSlots(
  questions: ReadingMultipleChoiceQuestion[],
  slots: Array<QuestionSlot | null>,
): { correct: number; percent: number } {
  const correct = questions.reduce((count, question, index) => {
    const slot = slots[index];
    if (slot?.revealed && slot.selected === question.correctIndex) {
      return count + 1;
    }
    return count;
  }, 0);
  const answered = slots.filter((slot) => slot?.revealed).length;
  const percent =
    answered === 0 ? 0 : Math.round((correct / questions.length) * 100);
  return { correct, percent };
}

export function ReadingMultipleChoiceTest({
  sectionId,
  questions,
  onComplete,
  messageNamespace = "Reading",
}: ReadingMultipleChoiceTestProps) {
  const t = useTranslations(messageNamespace);
  const completionSentRef = useRef(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [slots, setSlots] = useState<Array<QuestionSlot | null>>(() =>
    questions.map(() => null),
  );

  const allRevealed = slots.every((slot) => slot?.revealed === true);
  const { correct, percent } = useMemo(
    () => scoreFromSlots(questions, slots),
    [questions, slots],
  );
  const passed = percent >= PRACTICE_PASS_PERCENT;
  const sectionComplete = passed;

  useEffect(() => {
    if (allRevealed) {
      setSummaryOpen(true);
    }
  }, [allRevealed]);

  useEffect(() => {
    if (!allRevealed || completionSentRef.current) {
      return;
    }
    const result = scoreFromSlots(questions, slots);
    completionSentRef.current = true;
    onComplete?.(
      result.percent >= PRACTICE_PASS_PERCENT,
      result.percent,
      result.correct,
    );
  }, [allRevealed, onComplete, questions, slots]);

  if (questions.length === 0) {
    return <p className="page-subtitle mt-0">{<BoldMessageText text={t("noExercises")} />}</p>;
  }

  function handleSelect(questionIndex: number, optionIndex: number) {
    const current = slots[questionIndex];
    if (current?.revealed || !trySpendNrg()) {
      return;
    }
    const question = questions[questionIndex];
    const isCorrect = optionIndex === question.correctIndex;
    setSlots((prev) =>
      prev.map((slot, index) =>
        index === questionIndex
          ? { selected: optionIndex, revealed: true }
          : slot,
      ),
    );
    if (isCorrect) {
      void recordReadingCorrectAnswer(sectionId, question.id);
    }
  }

  function handleReset() {
    setSummaryOpen(false);
    if (!ensureNrg(requiredNrgForQuestions(questions.length))) {
      return;
    }
    completionSentRef.current = false;
    setSlots(questions.map(() => null));
  }

  const hasAnyAnswer = slots.some((slot) => slot?.revealed);

  return (
    <div className="space-y-4">
      <p className="page-subtitle mt-0">{<BoldMessageText text={t("sectionMultipleChoice")} />}</p>

      <div className="workshop-card space-y-0 p-4 sm:p-6">
        {questions.map((question, questionIndex) => {
          const slot = slots[questionIndex];
          return (
            <div key={question.id}>
              {questionIndex > 0 ? <Separator className="my-6" /> : null}
              <ReadingChoiceQuestion
                question={question}
                number={questionIndex + 1}
                selected={slot?.selected ?? null}
                revealed={slot?.revealed === true}
                messageNamespace={messageNamespace}
                onSelect={(optionIndex) =>
                  handleSelect(questionIndex, optionIndex)
                }
              />
            </div>
          );
        })}
      </div>

      <Dialog open={summaryOpen} onOpenChange={setSummaryOpen}>
        <DialogContent showCloseButton={false} className="sm:max-w-sm">
          <DialogHeader className="items-center text-center sm:items-center sm:text-center">
            <span
              className={cn(
                "mx-auto mb-1 flex size-14 items-center justify-center rounded-full",
                passed
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                  : "bg-red-500/15 text-red-600 dark:text-red-300",
              )}
            >
              {passed ? (
                <CheckCircle2 className="size-7" aria-hidden />
              ) : (
                <XCircle className="size-7" aria-hidden />
              )}
            </span>
            <DialogTitle
              className={cn(
                "font-display text-2xl",
                passed
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-red-700 dark:text-red-300",
              )}
            >
              {sectionComplete
                ? t("sectionPassedTitle")
                : passed
                  ? t("practicePassedTitle")
                  : t("practiceMissedTitle")}
            </DialogTitle>
            <DialogDescription className="text-base text-brand-700 dark:text-brand-300">
              {<BoldMessageText text={t("scoreSummary", {
                correct,
                total: questions.length,
                percent,
              })} />}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={handleReset}
            >
              <RotateCcw aria-hidden />
              {<BoldMessageText text={t("resetAnswers")} />}
            </Button>
            <Button
              type="button"
              className="w-full sm:w-auto"
              onClick={() => setSummaryOpen(false)}
            >
              <Check aria-hidden />
              {<BoldMessageText text={t("continue")} />}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {hasAnyAnswer && !summaryOpen ? (
        <Button type="button" variant="outline" onClick={handleReset}>
          <RotateCcw aria-hidden />
          {<BoldMessageText text={t("resetAnswers")} />}
        </Button>
      ) : null}
    </div>
  );
}

function ReadingChoiceQuestion({
  question,
  number,
  selected,
  revealed,
  messageNamespace = "Reading",
  onSelect,
}: {
  question: ReadingMultipleChoiceQuestion;
  number: number;
  selected: number | null;
  revealed: boolean;
  messageNamespace?: SkillTestNamespace;
  onSelect: (optionIndex: number) => void;
}) {
  const t = useTranslations(messageNamespace);
  const headingId = `${question.id}-prompt`;

  return (
    <div className="space-y-3">
      <ExerciseQuestionHeader
        number={number}
        title={question.prompt}
        hint={question.hint}
        headingId={headingId}
      />

      <InstantMultipleChoiceOptions
        options={question.options}
        correctIndex={question.correctIndex}
        selected={selected}
        revealed={revealed}
        onSelect={onSelect}
        labelledBy={headingId}
        optionsAriaLabel={t("optionsAria")}
      />
    </div>
  );
}
