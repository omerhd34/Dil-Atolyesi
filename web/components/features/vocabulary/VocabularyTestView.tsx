"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { resolveAppLocale } from "@/lib/i18n/appLocale";
import {
  ArrowLeft,
  LayoutDashboard,
  Notebook,
  Play,
  Plus,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { useVocabularyTestQuery } from "@/store/api";
import { useVocabularyStore } from "@/store/vocabularyStore";
import type { VocabularyTestWord } from "@/types/api";
import { VocabularyTestViewSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ExerciseQuestionHeader } from "@/components/features/exercises/ExerciseQuestionHeader";
import { ExerciseResultDialog } from "@/components/features/topics/ExerciseResultDialog";
import { useCountdown } from "@/hooks/useCountdown";
import { formatDurationHms } from "@/lib/formatDuration";
import { speakIconButtonClasses } from "@/lib/speakIconButton";
import { speakText, stopSpeaking } from "@/lib/speakText";
import {
  generateMixedTestItems,
  type VocabularyTestItem,
} from "@/lib/vocabulary/generateTestQuestions";
import { writeLastVocabularyTestResult } from "@/lib/vocabularyTestResultStorage";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import { useNrgGate } from "@/hooks/useNrgGate";
import { requiredNrgForVocabularyTest } from "@/lib/gamification/rules";
import { cn } from "@/lib/utils";
import { trySpendNrg } from "@/store/nrgStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function VocabularyTestView() {
  const t = useTranslations("Vocabulary");
  const locale = resolveAppLocale(useLocale());
  const { data, isLoading, isError, refetch } = useVocabularyTestQuery();
  const answerTest = useVocabularyStore((state) => state.answerTest);
  const isSubmitting = useVocabularyStore((state) => state.isAnsweringTest);

  const [items, setItems] = useState<VocabularyTestItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [textAnswer, setTextAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [lastNewlyKnown, setLastNewlyKnown] = useState(false);
  const [lastWordCorrectCount, setLastWordCorrectCount] = useState(0);
  const [expected, setExpected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const { busy: gateBusy, checkRequirement } = useNrgGate();
  const [resultOpen, setResultOpen] = useState(false);

  const remainingMs = useCountdown(data?.nextDueAt);
  const words: VocabularyTestWord[] = data?.words ?? [];
  const wordKey = words.map((word) => word.id).join("|");
  const question = items[index];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  useEffect(() => {
    stopSpeaking();
  }, [index, question?.id]);

  const sessionStarted = items.length > 0;
  const knownThreshold = data?.knownThreshold ?? 5;
  const practiceMinWords = data?.practiceMinWords ?? 10;
  const practiceAvailable = words.length >= practiceMinWords;

  useEffect(() => {
    if (
      !started ||
      !wordKey ||
      finished ||
      sessionStarted ||
      !practiceAvailable
    ) {
      return;
    }

    setItems(generateMixedTestItems(words, locale));
    setIndex(0);
    setSelected(null);
    setTextAnswer("");
    setChecked(false);
    setLastCorrect(null);
    setLastNewlyKnown(false);
    setExpected(null);
    setResultOpen(false);
    setCorrectCount(0);
  }, [started, wordKey, finished, sessionStarted, practiceAvailable, locale]);

  async function handleCheck() {
    if (!question || checked) {
      return;
    }

    const answer = question.inputMode === "text" ? textAnswer.trim() : selected;
    if (!answer || !trySpendNrg()) {
      return;
    }

    try {
      const result = await answerTest({
        wordId: question.wordId,
        answer,
        testType: question.type,
      });

      setChecked(true);
      setLastCorrect(result.correct);
      setLastNewlyKnown(result.newlyKnown);
      setLastWordCorrectCount(result.correctCount);
      setExpected(question.expectedDisplay);
      setResultOpen(true);
      if (result.correct) {
        setCorrectCount((value) => value + 1);
      }
      if (result.newlyKnown) {
        const currentIndex = index;
        const learnedWordId = question.wordId;
        setItems((prev) =>
          prev.filter(
            (item, itemIndex) =>
              itemIndex <= currentIndex || item.wordId !== learnedWordId,
          ),
        );
      }
    } catch {
      setChecked(true);
      setLastCorrect(false);
      setLastNewlyKnown(false);
      setExpected(question.expectedDisplay);
      setResultOpen(true);
    }
  }

  async function handleNext() {
    if (index >= items.length - 1) {
      const total = items.length;
      const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      writeLastVocabularyTestResult({
        score,
        correct: correctCount,
        total,
        finishedAt: new Date().toISOString(),
      });
      setFinished(true);
      void refetch();
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
    setTextAnswer("");
    setChecked(false);
    setLastCorrect(null);
    setLastNewlyKnown(false);
    setExpected(null);
    setResultOpen(false);
  }

  const totalQuestions = items.length;
  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  if (finished && totalQuestions > 0) {
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-5 text-center">
        <h2 className="page-title">
          {<BoldMessageText text={t("testFinishedTitle")} />}
        </h2>
        <p
          className="font-display text-5xl font-semibold tabular-nums tracking-tight text-brand-950 dark:text-brand-100"
          aria-label={t("testFinishedScorePercent", { score: scorePercent })}
        >
          {scorePercent}
          <span className="ml-1 text-2xl font-medium text-brand-500 dark:text-brand-400">
            / 100
          </span>
        </p>
        <p className="page-subtitle mt-0">
          {
            <BoldMessageText
              text={t("testFinishedScoreDetail", {
                correct: correctCount,
                total: totalQuestions,
              })}
            />
          }
        </p>
        <p className="page-subtitle mt-0">
          {
            <BoldMessageText
              text={t("testFinishedHint", { threshold: knownThreshold })}
            />
          }
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {practiceAvailable ? (
            <Button
              type="button"
              onClick={() => {
                setItems([]);
                setStarted(false);
                setFinished(false);
              }}
            >
              <RotateCcw className="size-4" aria-hidden />
              {<BoldMessageText text={t("testPracticeAgain")} />}
            </Button>
          ) : null}
          <ButtonLink href="/vocabulary/word-notebook" variant="outline">
            <Notebook className="size-4" aria-hidden />
            {<BoldMessageText text={t("testBackToStudied")} />}
          </ButtonLink>
          <ButtonLink
            href="/dashboard"
            onClick={() => {
              void refetch();
            }}
          >
            <LayoutDashboard className="size-4" aria-hidden />
            {<BoldMessageText text={t("backToDashboard")} />}
          </ButtonLink>
        </div>
      </div>
    );
  }

  const testInProgress = totalQuestions > 0;

  if (!testInProgress && isLoading && words.length === 0) {
    return <VocabularyTestViewSkeleton label={t("testLoading")} />;
  }

  if (!testInProgress && isError && words.length === 0) {
    return (
      <p className="text-sm text-destructive" role="alert">
        {<BoldMessageText text={t("testError")} />}
      </p>
    );
  }

  if (!testInProgress && words.length > 0 && !practiceAvailable) {
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
        <h2 className="page-title">
          {<BoldMessageText text={t("testLockedTitle")} />}
        </h2>
        <p className="page-subtitle mt-0">
          {
            <BoldMessageText
              text={t("testLockedBody", {
                count: words.length,
                min: practiceMinWords,
              })}
            />
          }
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <ButtonLink href="/vocabulary" size="sm">
            <Plus className="size-4" aria-hidden />
            {<BoldMessageText text={t("testLockedAddWords")} />}
          </ButtonLink>
          <ButtonLink
            href="/vocabulary/word-notebook"
            variant="outline"
            size="sm"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {<BoldMessageText text={t("testBackToStudied")} />}
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (!testInProgress && words.length === 0) {
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
        <h2 className="page-title">
          {<BoldMessageText text={t("testEmptyTitle")} />}
        </h2>
        <p className="page-subtitle mt-0">
          {<BoldMessageText text={t("testEmptyBody")} />}
        </p>
        {data?.nextDueAt && remainingMs > 0 ? (
          <p className="font-mono text-sm font-semibold tabular-nums text-amber-800 dark:text-amber-200">
            {
              <BoldMessageText
                text={t("testNextDue", {
                  time: formatDurationHms(remainingMs),
                })}
              />
            }
          </p>
        ) : null}
        <ButtonLink href="/dashboard" variant="outline">
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("backToDashboard")} />}
        </ButtonLink>
      </div>
    );
  }

  if (!testInProgress && !started) {
    const requiredNrg = requiredNrgForVocabularyTest(words.length);
    return (
      <div className="workshop-card mx-auto flex max-w-lg flex-col items-center gap-4 text-center">
        <h2 className="page-title">{t("testStartTitle")}</h2>
        <p className="page-subtitle mt-0">
          <BoldMessageText text={t("testStartBody", { count: words.length })} />
        </p>
        <NrgEntryNotice amount={requiredNrg} mode="requirement" />
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            disabled={gateBusy}
            onClick={() => {
              void checkRequirement(requiredNrg).then((ok) => {
                if (ok) setStarted(true);
              });
            }}
          >
            <Play className="size-4" aria-hidden />
            {t("testStartButton")}
          </Button>
          <ButtonLink href="/vocabulary/word-notebook" variant="outline">
            <ArrowLeft className="size-4" aria-hidden />
            {t("testBackToStudied")}
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (!question) {
    return <VocabularyTestViewSkeleton label={t("testLoading")} />;
  }

  const canCheck =
    question.inputMode === "text"
      ? textAnswer.trim().length > 0
      : selected !== null;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ButtonLink
          href="/vocabulary/word-notebook"
          variant="outline"
          size="sm"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("testBackToStudied")} />}
        </ButtonLink>

        <p className="text-sm text-brand-500 dark:text-brand-400">
          {
            <BoldMessageText
              text={t("testProgress", {
                current: index + 1,
                total: items.length,
              })}
            />
          }
        </p>
      </div>

      <article className="workshop-card space-y-5">
        <ExerciseQuestionHeader
          title={question.prompt}
          actions={
            question.type === "listening" && question.speakText ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                data-btn-motion="off"
                className={speakIconButtonClasses()}
                onClick={() => speakText(question.speakText!)}
              >
                <Volume2 className="size-4" aria-hidden />
                {<BoldMessageText text={t("testPlayAudio")} />}
              </Button>
            ) : null
          }
        />

        {question.inputMode === "text" ? (
          <input
            type="text"
            value={textAnswer}
            disabled={checked || isSubmitting}
            onChange={(event) => setTextAnswer(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                void handleCheck();
              }
            }}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40"
            placeholder={t("testFillPlaceholder")}
            autoComplete="off"
            aria-label={t("testFillPlaceholder")}
          />
        ) : (
          <ul
            className="space-y-2"
            role="listbox"
            aria-label={t("testOptionsAria")}
          >
            {(question.options ?? []).map((option) => {
              const isSelected = selected === option;
              const showCorrect =
                checked && expected !== null && option === expected;
              const showWrong = checked && isSelected && lastCorrect === false;

              return (
                <li key={option}>
                  <Button
                    variant="unstyled"
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={checked || isSubmitting}
                    onClick={() => setSelected(option)}
                    className={cn(
                      "w-full cursor-pointer rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                      showCorrect &&
                        "border-emerald-500/50 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100",
                      showWrong &&
                        "border-destructive/40 bg-destructive/10 text-destructive",
                      !showCorrect &&
                        !showWrong &&
                        isSelected &&
                        "border-sky-500 bg-sky-500/10",
                      !showCorrect &&
                        !showWrong &&
                        !isSelected &&
                        "border-border hover:border-sky-500/50",
                    )}
                  >
                    {option}
                  </Button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="flex flex-wrap gap-2">
          {!checked ? (
            <ExerciseCheckButton
              type="button"
              disabled={!canCheck || isSubmitting}
              onClick={() => {
                void handleCheck();
              }}
            >
              {<BoldMessageText text={t("testCheck")} />}
            </ExerciseCheckButton>
          ) : !resultOpen ? (
            <Button
              type="button"
              onClick={() => {
                void handleNext();
              }}
            >
              {index >= items.length - 1 ? t("testFinish") : t("testNext")}
            </Button>
          ) : null}
        </div>
      </article>

      <ExerciseResultDialog
        open={checked && resultOpen && lastCorrect !== null}
        variant={lastCorrect ? "correct" : "incorrect"}
        title={
          lastCorrect
            ? lastNewlyKnown
              ? t("testCorrectFeedback")
              : t("testCorrectPartialFeedback", {
                  count: lastWordCorrectCount,
                  total: knownThreshold,
                })
            : undefined
        }
        explanation={
          lastCorrect
            ? null
            : t("testWrongFeedbackWithAnswer", {
                answer: expected ?? "",
              })
        }
        onOpenChange={setResultOpen}
        onContinue={() => {
          void handleNext();
        }}
        continueLabel={
          index >= items.length - 1 ? t("testFinish") : t("testNext")
        }
      />
    </div>
  );
}
