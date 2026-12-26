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
import { TopicMixedTestExercises } from "@/components/features/topics/TopicMixedTestExercises";
import type {
  CrosswordExercise,
  ErrorCorrectionExercise,
  ExerciseType,
  FillBlankExercise,
  ListeningExercise,
  MultipleChoiceExercise,
  TopicTestExercise,
} from "@/data/grammar/types";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";
import type { ExercisePointsScope } from "@/hooks/useCorrectAnswerXpAward";
import {
  clearCrosswordDraft,
  readCrosswordDraft,
} from "@/lib/exerciseDraftStorage";
import { totalCrosswordClueCount } from "@/lib/exerciseTypeProgress";
import { examPassCopy } from "@/lib/examPassThreshold";
import { getGrammarTopicXp } from "@/lib/points/grammarXp";
import { GRAMMAR_LEVEL_EXAM_XP } from "@/lib/points/xpAmounts";
import { NrgAmountTag } from "@/components/features/nrg/NrgAmountTag";
import { cn } from "@/lib/utils";
import { useEarnedXp } from "@/hooks/useEarnedXp";
import { useNrgGate } from "@/hooks/useNrgGate";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { trySpendNrg } from "@/store/nrgStore";
import { didPassTopicExamScore } from "@/lib/topicExam";
import {
  emptyTopicExamDraft,
  readTopicExamDraft,
  writeTopicExamDraft,
  type TopicExamDraft,
  type TopicExamPartDraft,
  type TopicTestPart,
} from "@/lib/topicExamDraftStorage";
import {
  isTopicExamPassed,
  markTopicExamPassed,
} from "@/lib/topicProgressStorage";
import {
  isTestSessionOrder,
  orderItemsByIds,
  testPartProgressPercent,
  testPartSessionStarted,
  resolveTestSessionOrderIds,
} from "@/lib/topicTestOrder";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { TopicExamIntroSkeleton } from "@/components/features/topics/TopicExamIntroSkeleton";

type TopicExamViewProps = {
  topicId: string;
  multipleChoice: MultipleChoiceExercise[];
  fillBlanks: FillBlankExercise[];
  crosswords: CrosswordExercise[];
  mixedTest?: TopicTestExercise[];
  listeningTest?: ListeningExercise[];
  errorCorrectionTest?: ErrorCorrectionExercise[];
};

type PartOutcome = "passed" | "failed";

type PartSession = {
  index: number;
  correct: number;
  total: number;
  slots: TopicExamPartDraft["slots"];
};

function topicTestPartToExerciseType(part: TopicTestPart): ExerciseType {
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

function defaultTestPart(
  multipleChoice: MultipleChoiceExercise[],
  fillBlanks: FillBlankExercise[],
  crosswords: CrosswordExercise[],
): TopicTestPart {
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
  mixedTest = [],
  listeningTest = [],
  errorCorrectionTest = [],
}: TopicExamViewProps) {
  const t = useTranslations("Topic");
  const { busy: gateBusy, payEntry } = useNrgGate();
  const examCrosswordDraftKey = `topic:${topicId}:exam:crossword`;
  const isMixedTest = mixedTest.length > 0;
  const isListeningTest = listeningTest.length > 0;
  const isErrorCorrectionTest = errorCorrectionTest.length > 0;
  const requiredParts = useMemo<TopicTestPart[]>(() => {
    if (isListeningTest) {
      return ["listening"];
    }
    if (isErrorCorrectionTest) {
      return ["error_correction"];
    }
    if (isMixedTest) {
      return ["mixed"];
    }
    const parts: TopicTestPart[] = [];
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
    errorCorrectionTest.length,
    fillBlanks.length,
    isErrorCorrectionTest,
    isListeningTest,
    isMixedTest,
    multipleChoice.length,
  ]);
  const [ready, setReady] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const earnedXp = useEarnedXp(
    isLevelExamTopicId(topicId) ? "grammar:level-exam" : "grammar:topic-exam",
    !testStarted,
  )?.[topicId];
  const [examPaid, setExamPaid] = useState(false);
  const [draft, setDraft] = useState<TopicExamDraft>(emptyTopicExamDraft());
  const [examPointsEarned, setExamPointsEarned] = useState<number | null>(null);
  const [examPointsAlreadyCounted, setExamPointsAlreadyCounted] =
    useState(false);
  const [selected, setSelected] = useState<TopicTestPart | null>(null);
  const [partOutcome, setPartOutcome] = useState<PartOutcome | null>(null);
  const [testDraw, setTestDraw] = useState(0);

  const resolvedActivePart = useMemo<TopicTestPart>(() => {
    if (isListeningTest) {
      return "listening";
    }
    if (isErrorCorrectionTest) {
      return "error_correction";
    }
    if (isMixedTest) {
      return "mixed";
    }
    return selected ?? defaultTestPart(multipleChoice, fillBlanks, crosswords);
  }, [
    crosswords,
    fillBlanks,
    isErrorCorrectionTest,
    isListeningTest,
    isMixedTest,
    multipleChoice,
    selected,
  ]);

  const testPointsScope = useMemo((): ExercisePointsScope => {
    return {
      topicId,
      exerciseType: topicTestPartToExerciseType(resolvedActivePart),
      topicTestPart: resolvedActivePart,
    };
  }, [resolvedActivePart, topicId]);
  const freshMixedOrderRef = useRef<string[] | null>(null);
  const freshListeningOrderRef = useRef<string[] | null>(null);
  const freshErrorCorrectionOrderRef = useRef<string[] | null>(null);
  const freshMultipleChoiceOrderRef = useRef<string[] | null>(null);

  const mixedSessionStarted = useMemo(
    () => testPartSessionStarted("mixed", draft.parts.mixed),
    [draft.parts.mixed],
  );

  const multipleChoiceSessionStarted = useMemo(
    () =>
      testPartSessionStarted("multiple_choice", draft.parts.multiple_choice),
    [draft.parts.multiple_choice],
  );

  const mixedOrderIds = useMemo(
    () =>
      resolveTestSessionOrderIds(
        mixedTest,
        draft.testOrderByPart?.mixed,
        mixedSessionStarted,
        freshMixedOrderRef,
      ),
    [draft.testOrderByPart?.mixed, mixedTest, mixedSessionStarted, testDraw],
  );

  const orderedMixedTest = useMemo(
    () => orderItemsByIds(mixedTest, mixedOrderIds),
    [mixedOrderIds, mixedTest],
  );

  const listeningSessionStarted = useMemo(
    () => testPartSessionStarted("listening", draft.parts.listening),
    [draft.parts.listening],
  );

  const listeningOrderIds = useMemo(
    () =>
      resolveTestSessionOrderIds(
        listeningTest,
        draft.testOrderByPart?.listening,
        listeningSessionStarted,
        freshListeningOrderRef,
      ),
    [
      draft.testOrderByPart?.listening,
      listeningTest,
      listeningSessionStarted,
      testDraw,
    ],
  );

  const orderedListeningTest = useMemo(
    () => orderItemsByIds(listeningTest, listeningOrderIds),
    [listeningOrderIds, listeningTest],
  );

  const errorCorrectionSessionStarted = useMemo(
    () =>
      testPartSessionStarted("error_correction", draft.parts.error_correction),
    [draft.parts.error_correction],
  );

  const errorCorrectionOrderIds = useMemo(
    () =>
      resolveTestSessionOrderIds(
        errorCorrectionTest,
        draft.testOrderByPart?.error_correction,
        errorCorrectionSessionStarted,
        freshErrorCorrectionOrderRef,
      ),
    [
      draft.testOrderByPart?.error_correction,
      errorCorrectionTest,
      errorCorrectionSessionStarted,
      testDraw,
    ],
  );

  const orderedErrorCorrectionTest = useMemo(
    () => orderItemsByIds(errorCorrectionTest, errorCorrectionOrderIds),
    [errorCorrectionOrderIds, errorCorrectionTest],
  );

  const multipleChoiceOrderIds = useMemo(
    () =>
      resolveTestSessionOrderIds(
        multipleChoice,
        draft.testOrderByPart?.multiple_choice,
        multipleChoiceSessionStarted,
        freshMultipleChoiceOrderRef,
      ),
    [
      draft.testOrderByPart?.multiple_choice,
      multipleChoice,
      multipleChoiceSessionStarted,
      testDraw,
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
    setTestStarted(false);
    setExamPaid(false);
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
      part: TopicTestPart,
      session: PartSession,
      lockOrderIds?: readonly string[],
    ) => {
      const current = readTopicExamDraft(topicId) ?? emptyTopicExamDraft();
      const hasProgress =
        session.index > 0 || session.slots.some((slot) => slot.checked);
      const testOrderByPart = { ...current.testOrderByPart };
      const savedOrder = testOrderByPart[part];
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
        testOrderByPart[part] = [...lockOrderIds];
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
        testOrderByPart,
        parts: nextParts,
      };

      const prevPart = current.parts[part];
      const orderUnchanged =
        testOrderByPart[part]?.join("|") ===
        current.testOrderByPart?.[part]?.join("|");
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

  const handleMixedTestSession = useCallback(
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
    (part: TopicTestPart) => {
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
      const testOrderByPart = { ...current.testOrderByPart };
      delete testOrderByPart[part];
      saveDraft({
        ...current,
        passedParts: current.passedParts.filter((item) => item !== part),
        parts: {
          ...current.parts,
          [part]: undefined,
        },
        testOrderByPart,
      });
    },
    [examCrosswordDraftKey, saveDraft, topicId],
  );

  if (!ready) {
    return <TopicExamIntroSkeleton />;
  }

  if (
    !isMixedTest &&
    !isListeningTest &&
    !isErrorCorrectionTest &&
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
    part: TopicTestPart,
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

  function partQuestionCount(part: TopicTestPart): number {
    switch (part) {
      case "listening":
        return orderedListeningTest.length;
      case "error_correction":
        return orderedErrorCorrectionTest.length;
      case "mixed":
        return orderedMixedTest.length;
      case "fill_blank":
        return fillBlanks.length;
      case "crossword":
        return totalCrosswordClueCount(crosswords);
      default:
        return orderedMultipleChoice.length;
    }
  }

  function isPartStarted(part: TopicTestPart): boolean {
    const saved = draft.parts[part];
    if (testPartSessionStarted(part, saved)) {
      return true;
    }
    if (part === "crossword") {
      return readCrosswordDraft(examCrosswordDraftKey) !== null;
    }
    return (
      saved !== undefined &&
      saved.slots.length === partQuestionCount(part) &&
      saved.slots.some((slot) => slot.checked)
    );
  }

  function isPartPaid(part: TopicTestPart): boolean {
    if (examPaid || isPartStarted(part)) {
      return true;
    }
    return (
      !allPassed &&
      requiredParts.some(
        (item) => draft.passedParts.includes(item) || isPartStarted(item),
      )
    );
  }

  async function payExam(alreadyPaid: boolean): Promise<boolean> {
    if (alreadyPaid) {
      return true;
    }
    const ok = await payEntry("topicExam");
    if (ok) {
      setExamPaid(true);
    }
    return ok;
  }

  function restartPart(part: TopicTestPart): boolean {
    if (!trySpendNrg("topicExam")) {
      return false;
    }
    clearPartPass(part);
    setPartOutcome(null);
    return true;
  }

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
            ): part is Exclude<TopicTestPart, "mixed" | "error_correction"> =>
              part !== "mixed" && part !== "error_correction",
          )}
          progressPercents={{
            multiple_choice: testPartProgressPercent(
              "multiple_choice",
              draft.parts.multiple_choice,
              draft.passedParts.includes("multiple_choice"),
            ),
            fill_blank: testPartProgressPercent(
              "fill_blank",
              draft.parts.fill_blank,
              draft.passedParts.includes("fill_blank"),
            ),
            crossword: testPartProgressPercent(
              "crossword",
              draft.parts.crossword,
              draft.passedParts.includes("crossword"),
            ),
          }}
          title={t("testChooseTitle")}
          subtitle={t("testChooseSubtitle", examPassCopy)}
          onSelect={(type) => {
            if (
              type !== "multiple_choice" &&
              type !== "fill_blank" &&
              type !== "crossword"
            ) {
              return;
            }
            void payExam(isPartPaid(type)).then((ok) => {
              if (!ok) {
                return;
              }
              setPartOutcome(null);
              setSelected(type);
            });
          }}
        />
      </div>
    );
  }

  const activePart = resolvedActivePart;
  const partDraft = draft.parts[activePart];
  const activePartItems =
    activePart === "listening"
      ? listeningTest
      : activePart === "error_correction"
        ? errorCorrectionTest
        : activePart === "mixed"
          ? mixedTest
          : activePart === "multiple_choice"
            ? multipleChoice
            : [];
  const sessionOrderReady =
    activePart === "fill_blank" ||
    activePart === "crossword" ||
    isTestSessionOrder(draft.testOrderByPart?.[activePart], activePartItems);
  const sessionInProgress =
    testPartSessionStarted(activePart, partDraft) && sessionOrderReady;
  const testQuestionTotal = isListeningTest
    ? orderedListeningTest.length
    : isErrorCorrectionTest
      ? orderedErrorCorrectionTest.length
      : isMixedTest
        ? orderedMixedTest.length
        : activePart === "fill_blank"
          ? fillBlanks.length
          : activePart === "crossword"
            ? totalCrosswordClueCount(crosswords)
            : orderedMultipleChoice.length;

  if (!showPicker && !testStarted) {
    const examXp = isLevelExamTopicId(topicId)
      ? GRAMMAR_LEVEL_EXAM_XP
      : getGrammarTopicXp(topicId).test;

    return (
      <div className="workshop-card relative mx-auto max-w-2xl text-center">
        <p className="absolute top-5 right-5 text-sm font-medium text-muted-foreground sm:top-6 sm:right-6">
          {
            <BoldMessageText
              text={t("questionCount", { count: testQuestionTotal })}
            />
          }
        </p>
        <span
          className={cn(
            "absolute right-5 bottom-5 inline-flex items-center gap-1 text-xs font-semibold tabular-nums sm:right-6 sm:bottom-6",
            earnedXp === undefined
              ? "text-sky-700 dark:text-sky-300"
              : "text-emerald-700 dark:text-emerald-300",
          )}
        >
          <Sparkles className="size-3.5" aria-hidden />
          {
            <BoldMessageText
              text={t(
                earnedXp === undefined ? "typeXpReward" : "typeXpEarned",
                { count: earnedXp ?? examXp },
              )}
            />
          }
        </span>
        {sessionInProgress ? null : (
          <span className="absolute bottom-5 left-5 inline-flex sm:bottom-6 sm:left-6">
            <NrgAmountTag amount={NRG_SPEND_COSTS.topicExam} />
          </span>
        )}
        <div className="space-y-4 px-10 pt-1 pb-6 sm:px-16">
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
            <Play className="size-5" aria-hidden />
          </span>
          <h2 className="section-title">
            {<BoldMessageText text={t("testStartTitle")} />}
          </h2>
          <p className="page-subtitle mt-0">
            <LessonBoldText text={t("testSingleIntro", examPassCopy)} />
          </p>
          {allPassed && !sessionInProgress ? (
            <p className="text-sm text-emerald-700 dark:text-emerald-300">
              {<BoldMessageText text={t("typeCompletedDesc")} />}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              type="button"
              disabled={gateBusy}
              onClick={async () => {
                if (!(await payExam(sessionInProgress))) {
                  return;
                }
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
                  setTestDraw((value) => value + 1);
                }
                setTestStarted(true);
              }}
            >
              <Play className="size-4" aria-hidden />
              {sessionInProgress
                ? t("testResume")
                : allPassed
                  ? t("retry")
                  : t("testStart")}
            </Button>
            {sessionInProgress ? (
              <Button
                type="button"
                variant="outline"
                disabled={gateBusy}
                onClick={async () => {
                  if (!(await payExam(false))) {
                    return;
                  }
                  clearPartPass(activePart);
                  setPartOutcome(null);
                  setTestStarted(true);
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
          {<BoldMessageText text={t("testBackToParts")} />}
        </Button>
      ) : (
        <p className="page-subtitle mt-0">
          <LessonBoldText text={t("testSingleIntro", examPassCopy)} />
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
            {allPassed ? t("topicExamPassedTitle") : t("testPartPassedTitle")}
          </AlertTitle>
          <AlertDescription className="space-y-2">
            <p>
              {allPassed
                ? t("topicExamPassedBody")
                : t("testPartPassedBody", examPassCopy)}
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
          key={`listening-test-${listeningOrderIds.join("|")}`}
          exercises={orderedListeningTest}
          initialIndex={
            listeningSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedListeningTest.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            listeningSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedListeningTest.length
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
          onRestart={() => restartPart("listening")}
          onComplete={(result) => handleComplete("listening", result)}
          pointsScope={testPointsScope}
        />
      ) : activePart === "error_correction" ? (
        <ErrorCorrectionExercises
          key={`error-correction-${errorCorrectionOrderIds.join("|")}`}
          exercises={orderedErrorCorrectionTest}
          showHint={false}
          liveProgressPercent={false}
          initialIndex={
            errorCorrectionSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedErrorCorrectionTest.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            errorCorrectionSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedErrorCorrectionTest.length
              ? partDraft.slots.map((slot) => ({
                  selected: slot.selected,
                  answer: slot.answer,
                  checked: slot.checked,
                }))
              : undefined
          }
          onSessionChange={handleErrorCorrectionSession}
          onRestart={() => restartPart("error_correction")}
          onComplete={(result) => handleComplete("error_correction", result)}
          pointsScope={testPointsScope}
        />
      ) : activePart === "mixed" ? (
        <TopicMixedTestExercises
          key={`mixed-test-${mixedOrderIds.join("|")}`}
          exercises={orderedMixedTest}
          showHint={false}
          liveProgressPercent={false}
          initialIndex={
            mixedSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedMixedTest.length
              ? partDraft.index
              : 0
          }
          initialSlots={
            mixedSessionStarted &&
            partDraft &&
            partDraft.slots.length === orderedMixedTest.length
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
          onSessionChange={handleMixedTestSession}
          onRestart={() => restartPart("mixed")}
          onComplete={(result) => handleComplete("mixed", result)}
          pointsScope={testPointsScope}
        />
      ) : activePart === "crossword" ? (
        <CrosswordExerciseView
          key={`exam-cw-${crosswords[0]?.id ?? "cw"}`}
          exercises={crosswords}
          draftKey={examCrosswordDraftKey}
          liveProgressPercent={false}
          onProgress={handleCrosswordProgress}
          onRestart={() => restartPart("crossword")}
          onComplete={(result) => handleComplete("crossword", result)}
          pointsScope={testPointsScope}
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
          onRestart={() => restartPart("fill_blank")}
          onComplete={(result) => handleComplete("fill_blank", result)}
          pointsScope={testPointsScope}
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
          onRestart={() => restartPart("multiple_choice")}
          onComplete={(result) => handleComplete("multiple_choice", result)}
          pointsScope={testPointsScope}
        />
      )}
    </div>
  );
}
