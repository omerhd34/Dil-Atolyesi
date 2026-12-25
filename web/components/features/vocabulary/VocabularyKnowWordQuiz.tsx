"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import {
  Check,
  CircleCheck,
  CircleX,
  Hourglass,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import type { VocabularyWord } from "@/data/vocabulary";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/Button";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  KNOW_WORD_QUIZ_LENGTH,
  generateKnowWordQuiz,
  gradeKnowWordAnswer,
  type KnowWordQuizQuestion,
} from "@/lib/vocabulary/knowWordQuiz";
import {
  KNOW_WORD_QUIZ_COOLDOWN_MINUTES,
  formatKnowWordQuizCooldown,
  readKnowWordQuizCooldownUntil,
  startKnowWordQuizCooldown,
} from "@/lib/vocabulary/knowWordQuizCooldown";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import { useNrgGate } from "@/hooks/useNrgGate";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { cn } from "@/lib/utils";
import { useNrgStore } from "@/store/nrgStore";

type VocabularyKnowWordQuizProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  word: VocabularyWord;
  pool: VocabularyWord[];
  onPassed: () => void | Promise<void>;
};

type Feedback = {
  correct: boolean;
  selectedIndex?: number;
  inputResults?: boolean[];
};

const CORRECT_ADVANCE_DELAY_MS = 700;

type Phase = "start" | "question" | "failed" | "locked" | "passed";

export function VocabularyKnowWordQuiz({
  open,
  onOpenChange,
  word,
  pool,
  onPassed,
}: VocabularyKnowWordQuizProps) {
  const t = useTranslations("Vocabulary");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open ? (
          <KnowWordQuizBody
            key={word.id}
            word={word}
            pool={pool}
            onPassed={onPassed}
            onClose={() => onOpenChange(false)}
          />
        ) : (
          <DialogTitle className="sr-only">{t("knowQuizTitle")}</DialogTitle>
        )}
      </DialogContent>
    </Dialog>
  );
}

function KnowWordQuizBody({
  word,
  pool,
  onPassed,
  onClose,
}: {
  word: VocabularyWord;
  pool: VocabularyWord[];
  onPassed: () => void | Promise<void>;
  onClose: () => void;
}) {
  const t = useTranslations("Vocabulary");
  const { busy, payEntry } = useNrgGate();
  const [questions, setQuestions] = useState(() =>
    generateKnowWordQuiz(word, pool),
  );
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [typed, setTyped] = useState<string[]>([]);
  const [lockedUntil, setLockedUntil] = useState<number | null>(() =>
    readKnowWordQuizCooldownUntil(word.id),
  );
  const [now, setNow] = useState(() => Date.now());
  const [phase, setPhase] = useState<Phase>(() =>
    lockedUntil !== null ? "locked" : "start",
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const question = questions[index]!;
  const isLast = index === questions.length - 1;
  const remainingMs = lockedUntil !== null ? lockedUntil - now : 0;
  const canRetry = remainingMs <= 0;

  useEffect(() => {
    if (lockedUntil === null) {
      return;
    }
    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= lockedUntil) {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [lockedUntil]);

  useEffect(() => {
    if (phase !== "question") {
      return;
    }
    if (question.mode === "write") {
      inputRef.current?.focus();
    }
  }, [question, phase]);

  useEffect(
    () => () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
    },
    [],
  );

  function scheduleAdvance() {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      if (isLast) {
        void finishPassed();
        return;
      }
      setIndex((current) => current + 1);
      setFeedback(null);
      setTyped([]);
    }, CORRECT_ADVANCE_DELAY_MS);
  }

  function applyFeedback(nextFeedback: Feedback) {
    setFeedback(nextFeedback);
    if (nextFeedback.correct) {
      scheduleAdvance();
      return;
    }
    setLockedUntil(startKnowWordQuizCooldown(word.id));
    setNow(Date.now());
  }

  async function begin() {
    if (!canRetry || busy) {
      return;
    }
    if (!(await payEntry("wordQuiz"))) {
      if (useNrgStore.getState().dialogOpen) {
        onClose();
      }
      return;
    }
    setLockedUntil(null);
    setQuestions(generateKnowWordQuiz(word, pool));
    setIndex(0);
    setFeedback(null);
    setTyped([]);
    setPhase("question");
  }

  async function finishPassed() {
    try {
      await onPassed();
      setPhase("passed");
    } catch {}
  }

  function next() {
    if (!feedback) {
      return;
    }
    if (!feedback.correct) {
      setPhase("failed");
      return;
    }
    if (isLast) {
      void finishPassed();
      return;
    }
    setIndex((current) => current + 1);
    setFeedback(null);
    setTyped([]);
  }

  function answerChoice(optionIndex: number) {
    if (feedback || question.mode !== "choice") {
      return;
    }
    applyFeedback({
      correct: optionIndex === question.correctIndex,
      selectedIndex: optionIndex,
    });
  }

  function submitWrite(event: FormEvent) {
    event.preventDefault();
    if (question.mode !== "write") {
      return;
    }
    if (feedback) {
      if (!feedback.correct) {
        next();
      }
      return;
    }
    const values = Array.from(
      { length: question.inputCount },
      (_, inputIndex) => typed[inputIndex] ?? "",
    );
    if (values.some((value) => !value.trim())) {
      return;
    }
    const inputResults = gradeKnowWordAnswer(question, values);
    applyFeedback({
      correct: inputResults.every(Boolean),
      inputResults,
    });
  }

  if (phase === "start") {
    return (
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        <DialogTitle>{t("knowQuizTitle")}</DialogTitle>
        <DialogDescription className="whitespace-pre-line">
          <BoldMessageText
            text={t("knowQuizSubtitle", { count: KNOW_WORD_QUIZ_LENGTH })}
          />
        </DialogDescription>
        <NrgEntryNotice amount={NRG_SPEND_COSTS.wordQuiz} mode="cost" />
        <Button
          type="button"
          className="rounded-full"
          disabled={busy}
          onClick={() => void begin()}
        >
          <Play className="size-4" aria-hidden />
          {t("knowQuizStart")}
        </Button>
      </div>
    );
  }

  if (phase === "passed") {
    return (
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
          <CircleCheck className="size-7" aria-hidden />
        </span>
        <DialogTitle>{t("knowQuizPassedTitle")}</DialogTitle>
        <DialogDescription>
          <BoldMessageText text={t("knowQuizPassedBody", { word: word.en })} />
        </DialogDescription>
        <Button type="button" className="rounded-full" onClick={onClose}>
          {t("knowQuizClose")}
        </Button>
      </div>
    );
  }

  if (phase === "failed" || phase === "locked") {
    const isLocked = phase === "locked";
    return (
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        {isLocked ? (
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
            <Hourglass className="size-7" aria-hidden />
          </span>
        ) : (
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300">
            <CircleX className="size-7" aria-hidden />
          </span>
        )}
        <DialogTitle>
          {t(isLocked ? "knowQuizLockedTitle" : "knowQuizFailedTitle")}
        </DialogTitle>
        <DialogDescription>
          <BoldMessageText
            text={
              isLocked
                ? canRetry
                  ? t("knowQuizUnlockedBody", { word: word.en })
                  : t("knowQuizLockedBody", {
                      word: word.en,
                      time: formatKnowWordQuizCooldown(remainingMs),
                    })
                : t("knowQuizFailedBody", {
                    count: KNOW_WORD_QUIZ_LENGTH,
                    minutes: KNOW_WORD_QUIZ_COOLDOWN_MINUTES,
                    word: word.en,
                  })
            }
          />
        </DialogDescription>
        {canRetry ? (
          <NrgEntryNotice amount={NRG_SPEND_COSTS.wordQuiz} mode="cost" />
        ) : null}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            className="rounded-full"
            onClick={onClose}
          >
            <X className="size-4" aria-hidden />
            {t("knowQuizClose")}
          </Button>
          <Button
            type="button"
            className="rounded-full tabular-nums"
            onClick={() => void begin()}
            disabled={!canRetry || busy}
          >
            {canRetry ? (
              <RotateCcw className="size-4" aria-hidden />
            ) : (
              <Hourglass className="size-4" aria-hidden />
            )}
            {canRetry
              ? t("knowQuizRetry")
              : t("knowQuizRetryIn", {
                  time: formatKnowWordQuizCooldown(remainingMs),
                })}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <DialogHeader>
        <DialogTitle>{t("knowQuizTitle")}</DialogTitle>
        <DialogDescription className="whitespace-pre-line">
          <BoldMessageText
            text={t("knowQuizSubtitle", { count: KNOW_WORD_QUIZ_LENGTH })}
          />
        </DialogDescription>
      </DialogHeader>

      <ol
        className="flex items-center gap-1.5"
        aria-label={t("knowQuizProgress", {
          current: index + 1,
          total: questions.length,
        })}
      >
        {questions.map((item, itemIndex) => (
          <li
            key={item.id}
            className={cn(
              "h-1.5 flex-1 rounded-full bg-brand-200/80 dark:bg-brand-800/70",
              itemIndex < index && "bg-emerald-500 dark:bg-emerald-400",
              itemIndex === index &&
                (feedback
                  ? feedback.correct
                    ? "bg-emerald-500 dark:bg-emerald-400"
                    : "bg-rose-500 dark:bg-rose-400"
                  : "bg-sky-500 dark:bg-sky-400"),
            )}
          />
        ))}
      </ol>

      <QuestionPrompt question={question} word={word} />

      {question.mode === "choice" ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {question.options.map((option, optionIndex) => {
            const isCorrectOption = optionIndex === question.correctIndex;
            const isSelected = feedback?.selectedIndex === optionIndex;
            return (
              <li key={`${option}-${optionIndex}`}>
                <Button
                  type="button"
                  variant="outline"
                  disabled={Boolean(feedback)}
                  onClick={() => answerChoice(optionIndex)}
                  className={cn(
                    "h-auto min-h-11 w-full justify-start rounded-xl px-4 py-2.5 text-left text-base whitespace-normal disabled:opacity-100",
                    feedback &&
                      isCorrectOption &&
                      "border-emerald-500/50 bg-emerald-500/12 text-emerald-800 dark:text-emerald-200",
                    feedback &&
                      isSelected &&
                      !isCorrectOption &&
                      "border-rose-500/50 bg-rose-500/12 text-rose-800 dark:text-rose-200",
                  )}
                >
                  {option}
                </Button>
              </li>
            );
          })}
        </ul>
      ) : (
        <form onSubmit={submitWrite} className="space-y-2">
          {Array.from({ length: question.inputCount }, (_, inputIndex) => {
            const inputId = `know-quiz-input-${inputIndex}`;
            const result = feedback?.inputResults?.[inputIndex];
            return (
              <div key={inputId}>
                <label htmlFor={inputId} className="sr-only">
                  {question.inputCount > 1
                    ? t("knowQuizInputLabelNumbered", {
                        number: inputIndex + 1,
                      })
                    : t("knowQuizInputLabel")}
                </label>
                <input
                  ref={inputIndex === 0 ? inputRef : undefined}
                  id={inputId}
                  type="text"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  value={typed[inputIndex] ?? ""}
                  readOnly={Boolean(feedback)}
                  onChange={(event) => {
                    const value = event.target.value;
                    setTyped((current) => {
                      const nextValues = [...current];
                      nextValues[inputIndex] = value;
                      return nextValues;
                    });
                  }}
                  placeholder={
                    question.inputCount > 1
                      ? t("knowQuizInputPlaceholderNumbered", {
                          number: inputIndex + 1,
                        })
                      : t("knowQuizInputPlaceholder")
                  }
                  className={cn(
                    "h-12 w-full rounded-xl border border-brand-200 bg-white/80 px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 dark:border-brand-800 dark:bg-brand-950/40",
                    feedback &&
                      result &&
                      "border-emerald-500/60 bg-emerald-500/10 dark:bg-emerald-400/10",
                    feedback &&
                      !result &&
                      "border-rose-500/60 bg-rose-500/10 dark:bg-rose-400/10",
                  )}
                />
              </div>
            );
          })}
          {feedback && !feedback.correct ? (
            <p className="text-sm text-brand-700 dark:text-brand-200">
              <BoldMessageText
                text={t("knowQuizCorrectAnswer", { answer: question.answer })}
              />
            </p>
          ) : null}
          {!feedback ? (
            <div className="flex justify-end">
              <Button
                type="submit"
                className="rounded-full"
                disabled={Array.from(
                  { length: question.inputCount },
                  (_, inputIndex) => typed[inputIndex] ?? "",
                ).some((value) => !value.trim())}
              >
                <Check className="size-4" aria-hidden />
                {t("knowQuizCheck")}
              </Button>
            </div>
          ) : null}
        </form>
      )}

      {feedback && !feedback.correct ? (
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            className="rounded-full"
            onClick={next}
            autoFocus
          >
            {t("knowQuizSeeResult")}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function QuestionPrompt({
  question,
  word,
}: {
  question: KnowWordQuizQuestion;
  word: VocabularyWord;
}) {
  const t = useTranslations("Vocabulary");
  const isMulti = question.mode === "write" && question.inputCount > 1;
  const key =
    question.kind === "enToTrWrite" && isMulti
      ? "enToTrWriteMulti"
      : question.kind;

  return (
    <div className="rounded-2xl border border-brand-200/80 bg-brand-50/60 p-4 dark:border-brand-800/70 dark:bg-brand-950/40">
      <p className="text-base font-medium text-brand-950 dark:text-brand-50">
        <BoldMessageText
          text={t(`knowQuizPrompt.${key}`, {
            en: word.en,
            tr: word.tr,
            count: question.mode === "write" ? question.inputCount : 1,
          })}
        />
      </p>
    </div>
  );
}
