"use client";

import type { CSSProperties, FormEvent, ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  RotateCcw,
  X,
} from "lucide-react";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { ExerciseQuestionHeader } from "@/components/features/exercises/ExerciseQuestionHeader";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { Button } from "@/components/ui/Button";

export type ReviewStepResult = "correct" | "wrong" | "open";

type ReviewQuestionStageProps = {
  results: ReviewStepResult[];
  index: number;
  prompt: string;
  promptId: string;
  hint?: string | null;
  showHint?: boolean;
  actions?: ReactNode;
  notice?: ReactNode;
  checked: boolean;
  instant?: boolean;
  canCheck: boolean;
  onCheck: (event?: FormEvent) => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  nextLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  onRestart?: () => void;
  children: ReactNode;
};

export function ReviewQuestionStage({
  results,
  index,
  prompt,
  promptId,
  hint,
  showHint = false,
  actions,
  notice,
  checked,
  instant = false,
  canCheck,
  onCheck,
  canGoPrevious,
  canGoNext,
  nextLabel,
  onPrevious,
  onNext,
  onRestart,
  children,
}: ReviewQuestionStageProps) {
  const t = useTranslations("Topic");
  const correct = results.filter((result) => result === "correct").length;
  const wrong = results.filter((result) => result === "wrong").length;
  const answered = correct + wrong;
  const percent =
    results.length === 0 ? 0 : Math.round((answered / results.length) * 100);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!checked && canCheck) {
      onCheck(event);
    }
  }

  return (
    <article className="workshop-card review-stage">
      <div className="review-stage__top">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="text-base font-semibold text-brand-950 tabular-nums dark:text-brand-100">
            <BoldMessageText
              text={t("progress", {
                current: index + 1,
                total: results.length,
              })}
            />
          </p>
          {answered > 0 ? (
            <div className="flex items-center gap-4 text-sm font-semibold tabular-nums">
              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                <Check className="size-4" strokeWidth={3} aria-hidden />
                {t("reviewCorrectCount", { count: correct })}
              </span>
              <span className="inline-flex items-center gap-1 text-red-700 dark:text-red-300">
                <X className="size-4" strokeWidth={3} aria-hidden />
                {t("reviewWrongCount", { count: wrong })}
              </span>
            </div>
          ) : null}
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label={t("typeProgressAria", { percent })}
          className="review-stage__track"
          style={{ "--steps": results.length } as CSSProperties}
        >
          {results.map((result, step) => (
            <span
              key={step}
              className="review-stage__step"
              data-result={result}
              data-current={step === index}
            />
          ))}
        </div>
      </div>

      <form className="review-stage__form" onSubmit={handleSubmit}>
        <div className="review-stage__body">
          <ExerciseQuestionHeader
            title={prompt}
            hint={hint}
            showHint={showHint}
            headingId={promptId}
            actions={actions}
          />
          {children}
          {notice}
        </div>

        <div className="review-stage__footer">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="lg"
              onClick={onPrevious}
              disabled={!canGoPrevious}
            >
              <ChevronLeft className="size-4" aria-hidden />
              <BoldMessageText text={t("previous")} />
            </Button>
            {onRestart ? (
              <Button variant="ghost" size="lg" onClick={onRestart}>
                <RotateCcw className="size-4" aria-hidden />
                <BoldMessageText text={t("restart")} />
              </Button>
            ) : null}
          </div>
          {checked || instant ? (
            <Button
              key="next"
              variant="check"
              size="lg"
              className="review-stage__primary"
              onClick={onNext}
              disabled={!canGoNext || !checked}
            >
              {nextLabel}
              <ChevronRight className="size-4" aria-hidden />
            </Button>
          ) : (
            <ExerciseCheckButton
              key="check"
              type="submit"
              size="lg"
              className="review-stage__primary"
              disabled={!canCheck}
            >
              <ListChecks className="size-4" aria-hidden />
              <BoldMessageText text={t("check")} />
            </ExerciseCheckButton>
          )}
        </div>
      </form>
    </article>
  );
}
