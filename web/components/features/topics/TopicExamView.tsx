/* eslint-disable react-hooks/refs */
"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PointsOnceEarnedHint } from "@/components/features/points/PointsOnceEarnedHint";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CrosswordExerciseView } from "@/components/features/topics/CrosswordExerciseView";
import { ExerciseTypePicker } from "@/components/features/topics/ExerciseTypePicker";
import { FillBlankExercises } from "@/components/features/topics/FillBlankExercises";
import { MultipleChoiceExercises } from "@/components/features/topics/MultipleChoiceExercises";
import { ErrorCorrectionExercises } from "@/components/features/topics/ErrorCorrectionExercises";
import { ListeningExercises } from "@/components/features/topics/ListeningExercises";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { TopicMixedQuizExercises } from "@/components/features/topics/TopicMixedQuizExercises";
import type {
  CrosswordExercise,
  ErrorCorrectionExercise,
  ExerciseType,
  FillBlankExercise,
  ListeningExercise,
  MultipleChoiceExercise,
  TopicQuizExercise,
} from "@/data/grammar/types";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";
import type { ExercisePointsScope } from "@/hooks/useCorrectAnswerXpAward";
import { clearCrosswordDraft } from "@/lib/exerciseDraftStorage";
import { totalCrosswordClueCount } from "@/lib/exerciseTypeProgress";
import { examPassCopy } from "@/lib/examPassThreshold";
import {
  GRAMMAR_LEVEL_EXAM_XP,
  GRAMMAR_TOPIC_EXAM_COMPLETE_XP,
} from "@/lib/points/xpAmounts";
import { didPassTopicExamScore } from "@/lib/topicExam";
import {
  emptyTopicExamDraft,
  readTopicExamDraft,
  writeTopicExamDraft,
  type TopicExamDraft,
  type TopicExamPartDraft,
  type TopicQuizPart,
} from "@/lib/topicExamDraftStorage";
import {
  isTopicExamPassed,
  markTopicExamPassed,
} from "@/lib/topicProgressStorage";
import {
  isQuizSessionOrder,
  orderItemsByIds,
  quizPartProgressPercent,
  quizPartSessionStarted,
  resolveQuizSessionOrderIds,
} from "@/lib/topicQuizOrder";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type TopicExamViewProps = {
  topicId: string;
  multipleChoice: MultipleChoiceExercise[];
  fillBlanks: FillBlankExercise[];
  crosswords: CrosswordExercise[];
  mixedQuiz?: TopicQuizExercise[];
  listeningQuiz?: ListeningExercise[];
  errorCorrectionQuiz?: ErrorCorrectionExercise[];
  quizIntro?: string;
};

type PartOutcome = "passed" | "failed";

type PartSession = {
  index: number;
  correct: number;
  total: number;
  slots: TopicExamPartDraft["slots"];
};

function topicQuizPartToExerciseType(part: TopicQuizPart): ExerciseType {
  switch (part) {
    case "error_correction":
      return "fill_blank";
    case "listening":
      return "listening";
    case "mixed":
      return "mixed";
    case "multiple_choice":
    case "fill_blank":
    case "crossword":
      return part;
    default:
      return "multiple_choice";
  }
}

function defaultQuizPart(
  multipleChoice: MultipleChoiceExercise[],
  fillBlanks: FillBlankExercise[],
  crosswords: CrosswordExercise[],
): TopicQuizPart {
  if (multipleChoice.length > 0) {
    return "multiple_choice";
  }
  if (fillBlanks.length > 0) {
    return "fill_blank";
  }
  return "crossword";
}

export function TopicExamView({
  topicId,
  multipleChoice,
  fillBlanks,
  crosswords,
  mixedQuiz = [],
  listeningQuiz = [],
  errorCorrectionQuiz = [],
  quizIntro,
}: TopicExamViewProps) {
  const t = useTranslations("Topic");
  const examCrosswordDraftKey = `topic:${topicId}:exam:crossword`;
  const isMixedQuiz = mixedQuiz.length > 0;
  const isListeningQuiz = listeningQuiz.length > 0;
  const isErrorCorrectionQuiz = errorCorrectionQuiz.length > 0;
  const requiredParts = useMemo<TopicQuizPart[]>(() => {
    if (isListeningQuiz) {
      return ["listening"];
    }
    if (isErrorCorrectionQuiz) {
      return ["error_correction"];
    }
    if (isMixedQuiz) {
      return ["mixed"];
    }
    const parts: TopicQuizPart[] = [];
    if (multipleChoice.length > 0) {
      parts.push("multiple_choice");
    }
    if (fillBlanks.length > 0) {
      parts.push("fill_blank");
    }
    if (crosswords.length > 0) {
      parts.push("crossword");
    }
    return parts;
  }, [
    crosswords.length,
    errorCorrectionQuiz.length,
    fillBlanks.length,
    isErrorCorrectionQuiz,
    isListeningQuiz,
    isMixedQuiz,
    multipleChoice.length,
  ]);
  const [ready, setReady] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [draft, setDraft] = useState<TopicExamDraft>(emptyTopicExamDraft());
  const [examPointsEarned, setExamPointsEarned] = useState<number | null>(null);
  const [examPointsAlreadyCounted, setExamPointsAlreadyCounted] =
    useState(false);
  const [selected, setSelected] = useState<TopicQuizPart | null>(null);
  const [partOutcome, setPartOutcome] = useState<PartOutcome | null>(null);
  const [quizDraw, setQuizDraw] = useState(0);

  const resolvedActivePart = useMemo<TopicQuizPart>(() => {
    if (isListeningQuiz) {
      return "listening";
    }
    if (isErrorCorrectionQuiz) {
      return "error_correction";
    }
    if (isMixedQuiz) {
      return "mixed";
    }
    return selected ?? defaultQuizPart(multipleChoice, fillBlanks, crosswords);
  }, [
    crosswords,
    fillBlanks,
    isErrorCorrectionQuiz,
    isListeningQuiz,
    isMixedQuiz,
    multipleChoice,
    selected,
  ]);

  const quizPointsScope = useMemo((): ExercisePointsScope => {
    return {
      topicId,
      exerciseType: topicQuizPartToExerciseType(resolvedActivePart),
      topicQuizPart: resolvedActivePart,
    };
  }, [resolvedActivePart, topicId]);
  const freshMixedOrderRef = useRef<string[] | null>(null);
  const freshListeningOrderRef = useRef<string[] | null>(null);
  const freshErrorCorrectionOrderRef = useRef<string[] | null>(null);
  const freshMultipleChoiceOrderRef = useRef<string[] | null>(null);

  const mixedSessionStarted = useMemo(
    () => quizPartSessionStarted("mixed", draft.parts.mixed),
    [draft.parts.mixed],
  );

  const multipleChoiceSessionStarted = useMemo(
    () =>
      quizPartSessionStarted("multiple_choice", draft.parts.multiple_choice),
    [draft.parts.multiple_choice],
  );

  const mixedOrderIds = useMemo(
    () =>
      resolveQuizSessionOrderIds(
        mixedQuiz,
        draft.quizOrderByPart?.mixed,
        mixedSessionStarted,
        freshMixedOrderRef,
      ),
    [draft.quizOrderByPart?.mixed, mixedQuiz, mixedSessionStarted, quizDraw],
  );

  const orderedMixedQuiz = useMemo(
    () => orderItemsByIds(mixedQuiz, mixedOrderIds),
    [mixedOrderIds, mixedQuiz],
  );

  const listeningSessionStarted = useMemo(
    () => quizPartSessionStarted("listening", draft.parts.listening),
    [draft.parts.listening],
  );

  const listeningOrderIds = useMemo(
    () =>
      resolveQuizSessionOrderIds(
        listeningQuiz,
        draft.quizOrderByPart?.listening,
        listeningSessionStarted,
        freshListeningOrderRef,
      ),
    [
      draft.quizOrderByPart?.listening,
      listeningQuiz,
      listeningSessionStarted,
      quizDraw,
    ],
  );

  const orderedListeningQuiz = useMemo(
    () => orderItemsByIds(listeningQuiz, listeningOrderIds),
    [listeningOrderIds, listeningQuiz],
  );

  const errorCorrectionSessionStarted = useMemo(
    () =>
      quizPartSessionStarted("error_correction", draft.parts.error_correction),
    [draft.parts.error_correction],
  );

  const errorCorrectionOrderIds = useMemo(
    () =>
      resolveQuizSessionOrderIds(
        errorCorrectionQuiz,
        draft.quizOrderByPart?.error_correction,
        errorCorrectionSessionStarted,
        freshErrorCorrectionOrderRef,
      ),
    [
      draft.quizOrderByPart?.error_correction,
      errorCorrectionQuiz,
      errorCorrectionSessionStarted,
      quizDraw,
    ],
  );

  const orderedErrorCorrectionQuiz = useMemo(
    () => orderItemsByIds(errorCorrectionQuiz, errorCorrectionOrderIds),
    [errorCorrectionOrderIds, errorCorrectionQuiz],
  );

  const multipleChoiceOrderIds = useMemo(
    () =>
      resolveQuizSessionOrderIds(
        multipleChoice,
        draft.quizOrderByPart?.multiple_choice,
        multipleChoiceSessionStarted,
        freshMultipleChoiceOrderRef,
      ),
    [
      draft.quizOrderByPart?.multiple_choice,
      multipleChoice,
      multipleChoiceSessionStarted,
      quizDraw,
    ],
  );

  const orderedMultipleChoice = useMemo(
    () => orderItemsByIds(multipleChoice, multipleChoiceOrderIds),
    [multipleChoice, multipleChoiceOrderIds],
  );

  useEffect(() => {
    freshMixedOrderRef.current = null;
    freshListeningOrderRef.current = null;
    freshErrorCorrectionOrderRef.current = null;
    freshMultipleChoiceOrderRef.current = null;
    setQuizStarted(false);
  }, [topicId]);

  useEffect(() => {
    const saved = readTopicExamDraft(topicId) ?? emptyTopicExamDraft();
    let passedParts = saved.passedParts.filter((part) =>
      requiredParts.includes(part),
    );
    const anyActive = requiredParts.some((part) => saved.parts[part]?.active);
    if (passedParts.length === 0 && !anyActive && isTopicExamPassed(topicId)) {
      passedParts = [...requiredParts];
    }

    const next: TopicExamDraft = {
      ...saved,
      requiredParts,
      passedParts,
    };
    setDraft(next);
    setReady(true);
  }, [
    crosswords.length,
    fillBlanks.length,
    multipleChoice.length,
    requiredParts,
    topicId,
  ]);

  const saveDraft = useCallback(
    (next: TopicExamDraft) => {
      writeTopicExamDraft(topicId, next);
      setDraft(next);
    },
    [topicId],
  );

  const handleSessionChange = useCallback(
    (
      part: TopicQuizPart,
      session: PartSession,
      lockOrderIds?: readonly string[],
    ) => {
      const current = readTopicExamDraft(topicId) ?? emptyTopicExamDraft();
      const hasProgress =
        session.index > 0 || session.slots.some((slot) => slot.checked);
      const quizOrderByPart = { ...current.quizOrderByPart };
      const savedOrder = quizOrderByPart[part];
      const orderMatchesSession =
        lockOrderIds !== undefined &&
        savedOrder?.length === lockOrderIds.length &&
        savedOrder.every((id, index) => id === lockOrderIds[index]);
      if (
        hasProgress &&
        lockOrderIds &&
        lockOrderIds.length > 0 &&
        !orderMatchesSession
      ) {
        quizOrderByPart[part] = [...lockOrderIds];
      }

      const partDraft = {
        active: true,
        index: session.index,
        correct: session.correct,
        total: session.total,
        slots: session.slots,
      };

      const nextParts = { ...current.parts, [part]: partDraft };
      const next: TopicExamDraft = {
        ...current,
        requiredParts,
        quizOrderByPart,
        parts: nextParts,
      };

      const prevPart = current.parts[part];
      const orderUnchanged =
        quizOrderByPart[part]?.join("|") ===
        current.quizOrderByPart?.[part]?.join("|");
      const partUnchanged =
        prevPart?.index === partDraft.index &&
        prevPart.correct === partDraft.correct &&
        prevPart.total === partDraft.total &&
        prevPart.slots.length === partDraft.slots.length &&
        prevPart.slots.every((slot, slotIndex) => {
          const nextSlot = partDraft.slots[slotIndex];
          return (
            nextSlot !== undefined &&
            slot.selected === nextSlot.selected &&
            slot.answer === nextSlot.answer &&
            slot.checked === nextSlot.checked
          );
        });

      if (orderUnchanged && partUnchanged) {
        return;
      }

      saveDraft(next);
    },
    [requiredParts, saveDraft, topicId],
  );

  const handleMultipleChoiceSession = useCallback(
    (session: {
      index: number;
      correct: number;
      total: number;
      slots: { selected: number | null; checked: boolean }[];
    }) => {
      handleSessionChange(
        "multiple_choice",
        {
          ...session,
          slots: session.slots.map((slot) => ({
            selected: slot.selected,
            answer: "",
            checked: slot.checked,
          })),
        },
        multipleChoiceOrderIds,
      );
    },
    [handleSessionChange, multipleChoiceOrderIds],
  );

  const handleFillBlankSession = useCallback(
    (session: {
      index: number;
      correct: number;
      total: number;
      slots: { answer: string; checked: boolean }[];
    }) => {
      handleSessionChange("fill_blank", {
        ...session,
        slots: session.slots.map((slot) => ({
          selected: null,
          answer: slot.answer,
          checked: slot.checked,
        })),
      });
    },
    [handleSessionChange],
  );

  const handleMixedQuizSession = useCallback(
    (session: {
      index: number;
      correct: number;
      total: number;
      slots: {
        selected: number | null;
        answer: string;
        checked: boolean;
        englishSelected?: number | null;
        turkishSelected?: number | null;
        matchingCorrect?: boolean;
        assignments?: Record<number, number>;
        revealed?: boolean;
        graded?: boolean;
        dictationAttempts?: number;
      }[];
    }) => {
      handleSessionChange(
        "mixed",
        {
          ...session,
          slots: session.slots.map((slot) => {
            const matchingAssignments: Record<string, number> = {};
            if (slot.assignments) {
              for (const [key, value] of Object.entries(slot.assignments)) {
                matchingAssignments[String(key)] = value;
              }
            }
            return {
              selected: slot.selected,
              answer: slot.answer,
              checked: slot.checked,
              englishSelected: slot.englishSelected ?? null,
              turkishSelected: slot.turkishSelected ?? null,
              dictationAttempts: slot.dictationAttempts,
              matchingCorrect: slot.matchingCorrect,
              matchingAssignments:
                Object.keys(matchingAssignments).length > 0
                  ? matchingAssignments
                  : undefined,
              matchingRevealed: slot.revealed,
              matchingGraded: slot.graded,
            };
          }),
        },
        mixedOrderIds,
      );
    },
    [handleSessionChange, mixedOrderIds],
  );

  const handleListeningSession = useCallback(
    (session: {
      index: number;
      correct: number;
      total: number;
      slots: {
        englishSelected: number | null;
        turkishSelected: number | null;
        v2Selected: number | null;
        writtenAnswer: string;
        dictationAttempts: number;
        checked: boolean;
      }[];
    }) => {
      handleSessionChange(
        "listening",
        {
          index: session.index,
          correct: session.correct,
          total: session.total,
          slots: session.slots.map((slot) => ({
            selected: null,
            answer: slot.writtenAnswer,
            checked: slot.checked,
            englishSelected: slot.englishSelected,
            turkishSelected: slot.turkishSelected,
            v2Selected: slot.v2Selected,
            dictationAttempts: slot.dictationAttempts,
          })),
        },
        listeningOrderIds,
      );
    },
    [handleSessionChange, listeningOrderIds],
  );

  const handleErrorCorrectionSession = useCallback(
    (session: {
      index: number;
      correct: number;
      total: number;
      slots: {
        selected: number | null;
        answer: string;
        checked: boolean;
      }[];
    }) => {
      handleSessionChange("error_correction", session, errorCorrectionOrderIds);
    },
    [errorCorrectionOrderIds, handleSessionChange],
  );

  const handleCrosswordProgress = useCallback(
    (percent: number) => {
      handleSessionChange("crossword", {
        index: 0,
        correct: percent,
        total: 100,
        slots: [],
      });
    },
    [handleSessionChange],
  );

  const clearPartPass = useCallback(
    (part: TopicQuizPart) => {
      if (part === "crossword") {
        clearCrosswordDraft(examCrosswordDraftKey);
      }
      if (part === "mixed") {
        freshMixedOrderRef.current = null;
      }
      if (part === "listening") {
        freshListeningOrderRef.current = null;
      }
      if (part === "error_correction") {
        freshErrorCorrectionOrderRef.current = null;
      }
      if (part === "multiple_choice") {
        freshMultipleChoiceOrderRef.current = null;
      }
      const current = readTopicExamDraft(topicId) ?? emptyTopicExamDraft();
      const quizOrderByPart = { ...current.quizOrderByPart };
      delete quizOrderByPart[part];
      saveDraft({
        ...current,
        passedParts: current.passedParts.filter((item) => item !== part),
        parts: {
          ...current.parts,
          [part]: undefined,
        },
        quizOrderByPart,
      });
    },
    [examCrosswordDraftKey, saveDraft, topicId],
  );

  if (!ready) {
    return null;
  }

  if (
    !isMixedQuiz &&
    !isListeningQuiz &&
    !isErrorCorrectionQuiz &&
    multipleChoice.length === 0 &&
    fillBlanks.length === 0 &&
    crosswords.length === 0
  ) {
    return (
      <p className="page-subtitle mt-0">
        {<BoldMessageText text={t("noExamQuestions")} />}
      </p>
    );
  }

  function handleComplete(
    part: TopicQuizPart,
    result: { correct: number; total: number },
  ) {
    const current = readTopicExamDraft(topicId) ?? draft;
    if (!didPassTopicExamScore(result.correct, result.total)) {
      setPartOutcome("failed");
      return;
    }

    const passedParts = current.passedParts.includes(part)
      ? current.passedParts
      : [...current.passedParts, part];
    const partDraft = current.parts[part];
    const nextPartDraft: TopicExamPartDraft | undefined = partDraft
      ? {
          ...partDraft,
          active: false,
          correct: result.correct,
          total: result.total,
        }
      : {
          active: false,
          index: 0,
          correct: result.correct,
          total: result.total,
          slots: [],
        };
    const next: TopicExamDraft = {
      ...current,
      requiredParts,
      passedParts,
      parts: {
        ...current.parts,
        [part]: nextPartDraft,
      },
    };
    saveDraft(next);

    if (requiredParts.every((item) => passedParts.includes(item))) {
      const correctTotal = passedParts.reduce((sum, partKey) => {
        const partResult = next.parts[partKey];
        return sum + (partResult?.correct ?? 0);
      }, 0);
      const totalQuestions = passedParts.reduce((sum, partKey) => {
        const partResult = next.parts[partKey];
        return sum + (partResult?.total ?? 0);
      }, 0);
      void markTopicExamPassed(topicId, {
        correct: correctTotal,
        total: totalQuestions,
      }).then((outcome) => {
        if (outcome.pointsEarned && outcome.pointsEarned > 0) {
          setExamPointsEarned(outcome.pointsEarned);
        } else if (outcome.pointsAlreadyCounted) {
          setExamPointsAlreadyCounted(true);
        }
      });
    }
    setPartOutcome("passed");
  }

  const allPassed = requiredParts.every((part) =>
    draft.passedParts.includes(part),
  );
  const showPicker = requiredParts.length > 1;

  if (showPicker && !selected) {
    return (
      <div className="space-y-4">
        {allPassed ? (
          <Alert className="border-emerald-500/40 bg-emerald-500/10">
            <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" />
            <AlertTitle>
              {<BoldMessageText text={t("topicExamPassedTitle")} />}
            </AlertTitle>
            <AlertDescription className="space-y-2">
              <p>{<BoldMessageText text={t("topicExamPassedBody")} />}</p>
              {examPointsEarned != null && examPointsEarned > 0 ? (
                <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-800 dark:text-amber-200">
                  <Sparkles className="size-4 shrink-0" aria-hidden />
                  {
                    <BoldMessageText
                      text={t("finishedPointsEarned", {
                        count: examPointsEarned,
                      })}
                    />
                  }
                </p>
              ) : examPointsAlreadyCounted ? (
                <PointsOnceEarnedHint
                  text={t("finishedExamPointsOnceEarned")}
                />
              ) : null}
            </AlertDescription>
          </Alert>
        ) : null}
        <ExerciseTypePicker
          counts={{
            multiple_choice: multipleChoice.length,
            true_false: 0,
            fill_blank: fillBlanks.length,
            crossword: totalCrosswordClueCount(crosswords),
            listening: 0,
            matching: 0,
            mixed: 0,
          }}
          completedTypes={draft.passedParts.filter(
            (
              part,
            ): part is Exclude<TopicQuizPart, "mixed" | "error_correction"> =>
              part !== "mixed" && part !== "error_correction",
          )}
          progressPercents={{
            multiple_choice: quizPartProgressPercent(
              "multiple_choice",
              draft.parts.multiple_choice,
              draft.passedParts.includes("multiple_choice"),
            ),
            fill_blank: quizPartProgressPercent(
              "fill_blank",
              draft.parts.fill_blank,
              draft.passedParts.includes("fill_blank"),
            ),
            crossword: quizPartProgressPercent(
              "crossword",
              draft.parts.crossword,
              draft.passedParts.includes("crossword"),
            ),
          }}
          title={t("quizChooseTitle")}
          subtitle={t("quizChooseSubtitle", examPassCopy)}
          onSelect={(type) => {
            if (
              type !== "multiple_choice" &&
              type !== "fill_blank" &&
              type !== "crossword"
            ) {
              return;
            }
            setPartOutcome(null);
            setSelected(type);
          }}
        />
      </div>
    );
  }

  const activePart = resolvedActivePart;
  const partDraft = draft.parts[activePart];
  const activePartItems =
    activePart === "listening"
      ? listeningQuiz
      : activePart === "error_correction"
        ? errorCorrectionQuiz
        : activePart === "mixed"
          ? mixedQuiz
          : activePart === "multiple_choice"
            ? multipleChoice
            : [];
  const sessionOrderReady =
    activePart === "fill_blank" ||
    activePart === "crossword" ||
    isQuizSessionOrder(draft.quizOrderByPart?.[activePart], activePartItems);
  const sessionInProgress =
    quizPartSessionStarted(activePart, partDraft) && sessionOrderReady;
  const quizQuestionTotal = isListeningQuiz
    ? orderedListeningQuiz.length
    : isErrorCorrectionQuiz
      ? orderedErrorCorrectionQuiz.length
      : isMixedQuiz
        ? orderedMixedQuiz.length
        : activePart === "fill_blank"
          ? fillBlanks.length
          : activePart === "crossword"
            ? totalCrosswordClueCount(crosswords)
            : orderedMultipleChoice.length;

  if (!showPicker && !quizStarted) {
    const examXp = isLevelExamTopicId(topicId)
      ? GRAMMAR_LEVEL_EXAM_XP
      : GRAMMAR_TOPIC_EXAM_COMPLETE_XP;

    return (
      <div className="workshop-card relative mx-auto max-w-lg text-center">
        <p className="absolute top-5 right-5 text-sm font-medium text-muted-foreground sm:top-6 sm:right-6">
          {
            <BoldMessageText
              text={t("questionCount", { count: quizQuestionTotal })}
            />
          }
        </p>
        <span className="absolute right-5 bottom-5 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 tabular-nums sm:right-6 sm:bottom-6 dark:text-sky-300">
          <Sparkles className="size-3.5" aria-hidden />
          {<BoldMessageText text={t("typeXpReward", { count: examXp })} />}
        </span>
        <div className="space-y-4 px-10 pt-1 pb-6 sm:px-14">
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
            <Play className="size-5" aria-hidden />
          </span>
          <h2 className="section-title">
            {<BoldMessageText text={t("quizStartTitle")} />}
          </h2>
          <p className="page-subtitle mt-0">
            <LessonBoldText
              text={quizIntro ?? t("quizSingleIntro", examPassCopy)}
            />
          </p>
          {allPassed && !sessionInProgress ? (
            <p className="text-sm text-emerald-700 dark:text-emerald-300">
              {<BoldMessageText text={t("typeCompletedDesc")} />}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              onClick={() => {
                if (!sessionInProgress) {
                  if (activePart === "mixed") {
                    freshMixedOrderRef.current = null;
                  } else if (activePart === "listening") {
                    freshListeningOrderRef.current = null;
                  } else if (activePart === "error_correction") {
                    freshErrorCorrectionOrderRef.current = null;
                  } else if (activePart === "multiple_choice") {
                    freshMultipleChoiceOrderRef.current = null;
                  }
                  setQuizDraw((value) => value + 1);
                }
                setQuizStarted(true);
              }}
            >
              <Play className="size-4" aria-hidden />
              {sessionInProgress
                ? t("quizResume")
                : allPassed
                  ? t("retry")
                  : t("quizStart")}
            </Button>
            {sessionInProgress ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  clearPartPass(activePart);
                  setPartOutcome(null);
                  setQuizStarted(true);
                }}
              >
                <RotateCcw className="size-4" aria-hidden />
                {<BoldMessageText text={t("restart")} />}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showPicker ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setSelected(null);
            setPartOutcome(null);
          }}
        >
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("quizBackToParts")} />}
        </Button>
      ) : (
        <p className="page-subtitle mt-0">
          <LessonBoldText
            text={quizIntro ?? t("quizSingleIntro", examPassCopy)}
          />
        </p>
      )}

      {partOutcome === "failed" ? (
        <Alert className="border-amber-500/40 bg-amber-500/10">
          <AlertTitle>
            {<BoldMessageText text={t("topicExamFailedTitle")} />}
          </AlertTitle>
          <AlertDescription>
            {<BoldMessageText text={t("topicExamFailedBody", examPassCopy)} />}
          </AlertDescription>
        </Alert>
      ) : null}

      {partOutcome === "passed" ? (
        <Alert className="border-emerald-500/40 bg-emerald-500/10">
          <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" />
          <AlertTitle>
            {allPassed ? t("topicExamPassedTitle") : t("quizPartPassedTitle")}
          </AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              {allPassed
                ? t("topicExamPassedBody")
                : t("quizPartPassedBody", examPassCopy)}
            </p>
            {allPassed &&
            isLevelExamTopicId(topicId) &&
            examPointsEarned != null &&
            examPointsEarned > 0 ? (
              <p className="inline-flex items-center gap-2 text-sm font-medium text-amber-800 dark:text-amber-200">
                <Sparkles className="size-4 shrink-0" aria-hidden />
                {
                  <BoldMessageText
                    text={t("finishedPointsEarned", {
                      count: examPointsEarned,
                    })}
                  />
                }
              </p>
            ) : allPassed &&
              isLevelExamTopicId(topicId) &&
              examPointsAlreadyCounted ? (
              <PointsOnceEarnedHint text={t("finishedExamPointsOnceEarned")} />
            ) : null}
          </AlertDescription>
        </Alert>
      ) : null}

      {partOutcome === "passed" ? (
        showPicker ? null : (
          <ButtonLink href="/grammar" size="sm">
            {<BoldMessageText text={t("examBackToTopics")} />}
          </ButtonLink>
        )
      ) : activePart === "listening" ? (
        <ListeningExercises
          key={`listening-quiz-${listeningOrderIds.join("|")}`}
          exercises={orderedListeningQuiz}
          initialIndex={
            listeningSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedListeningQuiz.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            listeningSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedListeningQuiz.length
              ? partDraft.slots.map((slot) => ({
                  englishSelected:
                    slot.englishSelected ?? slot.selected ?? null,
                  turkishSelected: slot.turkishSelected ?? null,
                  v2Selected: slot.v2Selected ?? null,
                  writtenAnswer:
                    slot.answer && !/^\d+$/.test(slot.answer)
                      ? slot.answer
                      : "",
                  dictationAttempts: slot.dictationAttempts ?? 0,
                  checked: slot.checked,
                }))
              : undefined
          }
          onSessionChange={handleListeningSession}
          onRestart={() => clearPartPass("listening")}
          onComplete={(result) => handleComplete("listening", result)}
          pointsScope={quizPointsScope}
        />
      ) : activePart === "error_correction" ? (
        <ErrorCorrectionExercises
          key={`error-correction-${errorCorrectionOrderIds.join("|")}`}
          exercises={orderedErrorCorrectionQuiz}
          showHint={false}
          liveProgressPercent={false}
          initialIndex={
            errorCorrectionSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedErrorCorrectionQuiz.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            errorCorrectionSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedErrorCorrectionQuiz.length
              ? partDraft.slots.map((slot) => ({
                  selected: slot.selected,
                  answer: slot.answer,
                  checked: slot.checked,
                }))
              : undefined
          }
          onSessionChange={handleErrorCorrectionSession}
          onRestart={() => clearPartPass("error_correction")}
          onComplete={(result) => handleComplete("error_correction", result)}
          pointsScope={quizPointsScope}
        />
      ) : activePart === "mixed" ? (
        <TopicMixedQuizExercises
          key={`mixed-quiz-${mixedOrderIds.join("|")}`}
          exercises={orderedMixedQuiz}
          showHint={false}
          liveProgressPercent={false}
          initialIndex={
            mixedSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedMixedQuiz.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            mixedSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedMixedQuiz.length
              ? partDraft.slots.map((slot) => {
                  const assignments: Record<number, number> = {};
                  if (slot.matchingAssignments) {
                    for (const [key, value] of Object.entries(
                      slot.matchingAssignments,
                    )) {
                      const leftIndex = Number.parseInt(key, 10);
                      if (
                        Number.isInteger(leftIndex) &&
                        leftIndex >= 0 &&
                        typeof value === "number" &&
                        value >= 0
                      ) {
                        assignments[leftIndex] = value;
                      }
                    }
                  }
                  return {
                    selected: slot.selected,
                    answer: slot.answer,
                    checked: slot.checked,
                    englishSelected: slot.englishSelected ?? null,
                    turkishSelected: slot.turkishSelected ?? null,
                    dictationAttempts: slot.dictationAttempts ?? 0,
                    matchingCorrect: slot.matchingCorrect,
                    assignments:
                      Object.keys(assignments).length > 0
                        ? assignments
                        : undefined,
                    revealed: slot.matchingRevealed,
                    graded: slot.matchingGraded,
                  };
                })
              : undefined
          }
          onSessionChange={handleMixedQuizSession}
          onRestart={() => clearPartPass("mixed")}
          onComplete={(result) => handleComplete("mixed", result)}
          pointsScope={quizPointsScope}
        />
      ) : activePart === "crossword" ? (
        <CrosswordExerciseView
          key={`exam-cw-${crosswords[0]?.id ?? "cw"}`}
          exercises={crosswords}
          draftKey={examCrosswordDraftKey}
          liveProgressPercent={false}
          onProgress={handleCrosswordProgress}
          onRestart={() => clearPartPass("crossword")}
          onComplete={(result) => handleComplete("crossword", result)}
          pointsScope={quizPointsScope}
        />
      ) : activePart === "fill_blank" ? (
        <FillBlankExercises
          key="fill_blank"
          exercises={fillBlanks}
          liveProgressPercent={false}
          initialIndex={
            partDraft && partDraft.slots.length === fillBlanks.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            partDraft && partDraft.slots.length === fillBlanks.length
              ? partDraft.slots.map((slot) => ({
                  answer: slot.answer,
                  checked: slot.checked,
                }))
              : undefined
          }
          onSessionChange={handleFillBlankSession}
          onRestart={() => clearPartPass("fill_blank")}
          onComplete={(result) => handleComplete("fill_blank", result)}
          pointsScope={quizPointsScope}
        />
      ) : (
        <MultipleChoiceExercises
          key={`multiple_choice-${multipleChoiceOrderIds.join("|")}`}
          exercises={orderedMultipleChoice}
          liveProgressPercent={false}
          initialIndex={
            partDraft && partDraft.slots.length === orderedMultipleChoice.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            partDraft && partDraft.slots.length === orderedMultipleChoice.length
              ? partDraft.slots.map((slot) => ({
                  selected: slot.selected,
                  checked: slot.checked,
                }))
              : undefined
          }
          onSessionChange={handleMultipleChoiceSession}
          onRestart={() => clearPartPass("multiple_choice")}
          onComplete={(result) => handleComplete("multiple_choice", result)}
          pointsScope={quizPointsScope}
        />
      )}
    </div>
  );
}
