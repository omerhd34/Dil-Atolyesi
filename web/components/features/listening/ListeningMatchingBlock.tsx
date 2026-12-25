/* eslint-disable react-hooks/refs */
"use client";

import {
  Fragment,
  forwardRef,
  useCallback,
  useLayoutEffect,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";
import {
  Check,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  TriangleAlert,
  X,
} from "lucide-react";
import type { ListeningMatchingQuestion } from "@/data/listenings/types";
import { ExerciseCheckButton } from "@/components/features/exercises/ExerciseCheckButton";
import { ExerciseQuestionHeader } from "@/components/features/exercises/ExerciseQuestionHeader";
import { LessonSpeakButton } from "@/components/features/topics/LessonSpeakButton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/Button";
import { shuffleIndicesSeeded } from "@/lib/shuffleIndices";
import { gameCardClass } from "@/components/features/games/shared/gameCardStyles";
import { cn } from "@/lib/utils";
import { trySpendNrg } from "@/store/nrgStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";


type ListeningMatchingBlockProps = {
  usesNrg?: boolean;
  autoCheck?: boolean;
  question: ListeningMatchingQuestion;
  number?: number;
  titleVariant?: "section" | "prompt";
  onGraded: (
    correctPairs: number,
    totalPairs: number,
    correctLeftIndices?: readonly number[],
  ) => void;
  headerActions?: ReactNode;
  navTrailing?: ReactNode;
  leftListen?: boolean;
  showQuestionHeader?: boolean;
  appearance?: "default" | "card";
  showInQuestionRetry?: boolean;
  wrongMatchHint?: string;
  initialSession?: MatchingBlockSessionState;
  onSessionChange?: (state: MatchingBlockSessionState) => void;
};

type ConnectorSegment = {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

export type MatchingBlockSessionState = {
  assignments: Record<number, number>;
  revealed: boolean;
  graded: boolean;
};

type PendingMatchSelection =
  | { side: "left"; index: number }
  | { side: "right"; index: number };

export function ListeningMatchingBlock({
  usesNrg = true,
  autoCheck = false,
  appearance = "default",
  question,
  number,
  titleVariant,
  onGraded,
  headerActions,
  navTrailing,
  leftListen = false,
  showQuestionHeader = true,
  showInQuestionRetry = true,
  wrongMatchHint,
  initialSession,
  onSessionChange,
}: ListeningMatchingBlockProps) {
  const t = useTranslations("Listening");
  const [pending, setPending] = useState<PendingMatchSelection | null>(null);
  const [assignments, setAssignments] = useState<Record<number, number>>(
    () => initialSession?.assignments ?? {},
  );
  const [revealed, setRevealed] = useState(
    () => initialSession?.revealed ?? false,
  );
  const [graded, setGraded] = useState(() => initialSession?.graded ?? false);
  const [connectors, setConnectors] = useState<ConnectorSegment[]>([]);

  const boardRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<Array<HTMLElement | null>>([]);
  const rightRefs = useRef<Array<HTMLElement | null>>([]);

  const rightOrder = useMemo(
    () => shuffleIndicesSeeded(question.pairs.length, question.id),
    [question.id, question.pairs.length],
  );

  const onSessionChangeRef = useRef(onSessionChange);
  onSessionChangeRef.current = onSessionChange;

  useEffect(() => {
    onSessionChangeRef.current?.({ assignments, revealed, graded });
  }, [assignments, revealed, graded]);

  const shuffledRights = rightOrder.map(
    (index) => question.pairs[index]!.right,
  );

  const allAssigned = Object.keys(assignments).length === question.pairs.length;

  function isPairCorrect(
    leftIndex: number,
    currentAssignments = assignments,
  ): boolean {
    const rightSlot = currentAssignments[leftIndex];
    if (rightSlot === undefined) {
      return false;
    }
    return shuffledRights[rightSlot] === question.pairs[leftIndex]!.right;
  }

  const allCorrect =
    revealed &&
    question.pairs.every((_, leftIndex) => isPairCorrect(leftIndex));

  function leftForRightSlot(rightSlot: number): number | null {
    const entry = Object.entries(assignments).find(
      ([, slot]) => slot === rightSlot,
    );
    return entry ? Number(entry[0]) : null;
  }

  function pairBadgeForLeft(leftIndex: number): number | null {
    if (assignments[leftIndex] === undefined) {
      return null;
    }
    return leftIndex + 1;
  }

  function pairBadgeForRight(rightSlot: number): number | null {
    const left = leftForRightSlot(rightSlot);
    return left === null ? null : left + 1;
  }

  const updateConnectors = useCallback(() => {
    const board = boardRef.current;
    if (!board) {
      return;
    }
    const boardRect = board.getBoundingClientRect();
    const next: ConnectorSegment[] = [];

    for (const [leftKey, rightSlot] of Object.entries(assignments)) {
      const leftIndex = Number(leftKey);
      const leftEl = leftRefs.current[leftIndex];
      const rightEl = rightRefs.current[rightSlot];
      if (!leftEl || !rightEl) {
        continue;
      }
      const l = leftEl.getBoundingClientRect();
      const r = rightEl.getBoundingClientRect();
      const x1 = l.right - boardRect.left;
      const y1 = l.top + l.height / 2 - boardRect.top;
      const x2 = r.left - boardRect.left;
      const y2 = r.top + r.height / 2 - boardRect.top;

      next.push({
        id: `${leftIndex}-${rightSlot}`,
        x1,
        y1,
        x2,
        y2,
      });
    }
    setConnectors(next);
  }, [assignments]);

  useLayoutEffect(() => {
    updateConnectors();
    const board = boardRef.current;
    if (!board) {
      return;
    }
    const observer = new ResizeObserver(() => updateConnectors());
    observer.observe(board);
    window.addEventListener("resize", updateConnectors);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateConnectors);
    };
  }, [updateConnectors, question.pairs.length, pending, revealed]);

  function assignPair(leftIndex: number, rightSlot: number) {
    const takenBy = leftForRightSlot(rightSlot);
    if (takenBy !== null && takenBy !== leftIndex) {
      return;
    }
    const next = { ...assignments };
    if (next[leftIndex] === rightSlot) {
      delete next[leftIndex];
    } else {
      next[leftIndex] = rightSlot;
    }
    setAssignments(next);

    if (autoCheck && Object.keys(next).length === question.pairs.length) {
      grade(next);
    }
  }

  function handleLeftClick(index: number) {
    if (revealed) {
      return;
    }

    if (pending?.side === "right") {
      assignPair(index, pending.index);
      setPending(null);
      return;
    }

    setPending((current) => {
      if (current?.side === "left" && current.index === index) {
        return null;
      }
      return { side: "left", index };
    });
  }

  function handleRightClick(rightSlot: number) {
    if (revealed) {
      return;
    }

    if (pending?.side === "left") {
      assignPair(pending.index, rightSlot);
      setPending(null);
      return;
    }

    if (pending === null) {
      const linkedLeft = leftForRightSlot(rightSlot);
      if (linkedLeft !== null) {
        setAssignments((prev) => {
          const next = { ...prev };
          delete next[linkedLeft];
          return next;
        });
        return;
      }
      setPending({ side: "right", index: rightSlot });
      return;
    }

    if (pending.side === "right") {
      setPending((current) => {
        if (current?.side === "right" && current.index === rightSlot) {
          return null;
        }
        return { side: "right", index: rightSlot };
      });
    }
  }

  function handleCheck() {
    if (!allAssigned || revealed) {
      return;
    }
    if (usesNrg && !trySpendNrg()) {
      return;
    }
    grade(assignments);
  }

  function grade(currentAssignments: Record<number, number>) {
    setRevealed(true);
    const correctLeftIndices = question.pairs
      .map((_, i) => i)
      .filter((i) => isPairCorrect(i, currentAssignments));
    if (!graded) {
      setGraded(true);
      onGraded(
        correctLeftIndices.length,
        question.pairs.length,
        correctLeftIndices,
      );
    }
  }

  function handleRetry() {
    setRevealed(false);
    setPending(null);
    setAssignments({});
    setConnectors([]);
    setGraded(false);
  }

  const rowCount = question.pairs.length;
  const pairingActive = pending !== null && !revealed;

  function isLeftSlotInteractive(leftIndex: number): boolean {
    if (revealed) {
      return false;
    }
    if (pending?.side === "right") {
      const slot = pending.index;
      const mapped = assignments[leftIndex];
      if (mapped !== undefined && mapped !== slot) {
        return false;
      }
      return true;
    }
    return true;
  }

  function isRightSlotInteractive(rightSlot: number): boolean {
    if (revealed) {
      return false;
    }
    const linkedLeft = leftForRightSlot(rightSlot);
    if (pending === null) {
      return true;
    }
    if (pending.side === "left") {
      if (linkedLeft !== null && linkedLeft !== pending.index) {
        return false;
      }
      return true;
    }
    return true;
  }

  return (
    <div className="space-y-4">
      {showQuestionHeader ? (
        <ExerciseQuestionHeader
          number={number}
          title={question.prompt}
          titleVariant={
            titleVariant ?? (number !== undefined ? "prompt" : "section")
          }
          hint={question.hint}
          actions={headerActions}
        />
      ) : null}

      <div ref={boardRef} className="relative">
        {!revealed && connectors.length > 0 ? (
          <svg
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            aria-hidden
          >
            {connectors.map((line) => {
              const midX = (line.x1 + line.x2) / 2;
              return (
                <path
                  key={line.id}
                  d={`M ${line.x1} ${line.y1} C ${midX} ${line.y1}, ${midX} ${line.y2}, ${line.x2} ${line.y2}`}
                  className="listening-match-connector"
                />
              );
            })}
          </svg>
        ) : null}

        <div
          className="relative z-10 grid grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-5 sm:gap-y-4"
          role="group"
          aria-label={t("matchGroupAria")}
        >
          {Array.from({ length: rowCount }, (_, rowIndex) => {
            const leftIndex = rowIndex;
            const pair = question.pairs[leftIndex]!;
            const rightSlot = rowIndex;
            const rightLabel = shuffledRights[rightSlot]!;

            const leftPending =
              pending?.side === "left" && pending.index === leftIndex;
            const rightPending =
              pending?.side === "right" && pending.index === rightSlot;
            const leftBadge = pairBadgeForLeft(leftIndex);
            const rightBadge = pairBadgeForRight(rightSlot);
            const linkedLeft = leftForRightSlot(rightSlot);

            const leftPaired = leftBadge !== null;
            const rightPaired = rightBadge !== null;

            const leftCorrect = revealed && isPairCorrect(leftIndex);
            const leftWrong =
              revealed && assignments[leftIndex] !== undefined && !leftCorrect;
            const rightCorrect =
              revealed && linkedLeft !== null && isPairCorrect(linkedLeft);
            const rightWrong =
              revealed && linkedLeft !== null && !isPairCorrect(linkedLeft);

            const leftTarget =
              pairingActive &&
              pending?.side === "right" &&
              (assignments[leftIndex] === undefined ||
                assignments[leftIndex] === pending.index);

            const rightTarget =
              pairingActive &&
              pending?.side === "left" &&
              (linkedLeft === null || linkedLeft === pending.index);

            return (
              <Fragment key={`${question.id}-row-${rowIndex}`}>
                <MatchPill
                  appearance={appearance}
                  ref={(node) => {
                    leftRefs.current[leftIndex] = node;
                  }}
                  side="left"
                  label={pair.left}
                  listenText={leftListen && revealed ? pair.left : undefined}
                  badge={revealed ? undefined : (leftBadge ?? undefined)}
                  disabled={revealed}
                  selected={leftPending}
                  targetable={leftTarget && !leftPaired}
                  paired={leftPaired && !revealed}
                  correct={leftCorrect}
                  wrong={leftWrong}
                  dimmed={
                    pairingActive && !leftPending && !leftTarget && !leftPaired
                  }
                  clickable={isLeftSlotInteractive(leftIndex)}
                  onClick={() => handleLeftClick(leftIndex)}
                />
                <MatchPill
                  appearance={appearance}
                  ref={(node) => {
                    rightRefs.current[rightSlot] = node;
                  }}
                  side="right"
                  label={rightLabel}
                  badge={revealed ? undefined : (rightBadge ?? undefined)}
                  disabled={revealed}
                  selected={
                    rightPending ||
                    (appearance === "default" && rightTarget && !rightPaired)
                  }
                  paired={rightPaired && !revealed}
                  targetable={rightTarget && !rightPaired}
                  correct={rightCorrect}
                  wrong={rightWrong}
                  dimmed={
                    pairingActive &&
                    !rightPending &&
                    !rightTarget &&
                    !rightPaired
                  }
                  clickable={isRightSlotInteractive(rightSlot)}
                  onClick={() => handleRightClick(rightSlot)}
                />
              </Fragment>
            );
          })}
        </div>
      </div>

      <div className="space-y-3 pt-1">
        {revealed && allCorrect ? (
          <Alert
            role="status"
            className="w-full border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100"
          >
            <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" />
            <AlertTitle>{<BoldMessageText text={t("matchAllCorrect")} />}</AlertTitle>
            <AlertDescription className="text-emerald-800/90 dark:text-emerald-200/90">
              {<BoldMessageText text={t("matchAllCorrectHint")} />}
            </AlertDescription>
          </Alert>
        ) : null}

        {revealed && !allCorrect ? (
          <Alert variant="destructive" role="status" className="w-full">
            <TriangleAlert />
            <AlertTitle>{<BoldMessageText text={t("matchSomeWrong")} />}</AlertTitle>
            <AlertDescription>
              {wrongMatchHint ?? t("matchSomeWrongHint")}
            </AlertDescription>
          </Alert>
        ) : null}

        <div
          className={cn(
            "flex flex-wrap items-center gap-2",
            navTrailing ? "justify-start" : "flex-col justify-center",
          )}
        >
          {navTrailing}
          {!revealed && !autoCheck ? (
            <ExerciseCheckButton
              type="button"
              disabled={!allAssigned}
              className={navTrailing ? undefined : "w-full sm:w-auto"}
              onClick={handleCheck}
            >
              <ListChecks className="size-4" aria-hidden />
              {<BoldMessageText text={t("checkMatches")} />}
            </ExerciseCheckButton>
          ) : revealed && !allCorrect && showInQuestionRetry ? (
            <Button
              type="button"
              variant="outline"
              className={cn(
                "gap-2",
                navTrailing ? undefined : "w-full sm:w-auto",
              )}
              onClick={handleRetry}
            >
              <RotateCcw className="size-4" aria-hidden />
              {<BoldMessageText text={t("matchTryAgain")} />}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

type MatchPillProps = {
  appearance: "default" | "card";
  side: "left" | "right";
  label: string;
  listenText?: string;
  badge?: number;
  disabled: boolean;
  selected?: boolean;
  paired?: boolean;
  targetable?: boolean;
  correct: boolean;
  wrong: boolean;
  dimmed: boolean;
  clickable: boolean;
  onClick: () => void;
};

function matchPillSurfaceClass(
  props: Pick<
    MatchPillProps,
    | "appearance"
    | "side"
    | "disabled"
    | "selected"
    | "paired"
    | "targetable"
    | "correct"
    | "wrong"
    | "dimmed"
    | "clickable"
  >,
  listenable: boolean,
) {
  const {
    appearance,
    side,
    disabled,
    selected,
    paired,
    targetable,
    correct,
    wrong,
    dimmed,
    clickable,
  } = props;

  if (appearance === "card") {
    const state = correct
      ? "correct"
      : wrong
        ? "wrong"
        : selected || paired
          ? "selected"
          : "idle";
    return cn(
      gameCardClass(state, clickable && !disabled),
      "relative flex min-h-16 w-full items-center justify-center px-4 py-3 text-center text-base leading-snug sm:text-[17px]",
      targetable && !selected && "ring-2 ring-sky-500/30",
      dimmed && !disabled && "opacity-50",
      correct &&
        "reading-test-pop z-20 motion-safe:animate-[reading-option-pop_0.45s_ease-out]",
      wrong &&
        "reading-test-shake z-20 motion-safe:animate-[reading-option-shake_0.45s_ease-in-out]",
    );
  }

  return cn(
    "relative flex min-h-16 w-full items-center rounded-full border text-center text-sm font-medium leading-snug shadow-sm backdrop-blur-sm transition-[transform,opacity,box-shadow,border-color] duration-300 ease-out",
    "justify-center px-5 py-3.5",
    clickable && !disabled ? "cursor-pointer" : "cursor-default",
    side === "left"
      ? "border-violet-200/90 bg-violet-100/80 text-violet-950 dark:border-violet-600/40 dark:bg-violet-950/50 dark:text-violet-50"
      : "border-orange-200/90 bg-orange-50/85 text-orange-950 dark:border-orange-600/40 dark:bg-orange-950/45 dark:text-orange-50",
    (selected || targetable) &&
      side === "left" &&
      "listening-match-select-left z-20 border-violet-400/80",
    (targetable || (selected && side === "right")) &&
      "listening-match-select-right z-20 border-orange-400/80",
    paired &&
      !correct &&
      !wrong &&
      "listening-match-paired z-10 border-sky-400/70",
    correct &&
      "reading-test-pop z-20 border-emerald-500/60 bg-emerald-500/15 text-emerald-900 shadow-[0_4px_20px_rgba(16,185,129,0.15)] motion-safe:animate-[reading-option-pop_0.45s_ease-out] dark:text-emerald-100",
    wrong &&
      "reading-test-shake z-20 border-red-500/50 bg-red-500/12 text-red-900 shadow-[0_4px_16px_rgba(239,68,68,0.12)] motion-safe:animate-[reading-option-shake_0.45s_ease-in-out] dark:text-red-100",
    dimmed && !disabled && "opacity-[0.42] saturate-[0.85]",
    !disabled &&
      !correct &&
      !wrong &&
      !dimmed &&
      "motion-safe:hover:scale-[1.015] hover:shadow-md active:scale-[0.99]",
  );
}

function MatchPillBadges({
  badge,
  correct,
  wrong,
}: Pick<MatchPillProps, "badge" | "correct" | "wrong">) {
  return (
    <>
      {badge !== undefined && !correct && !wrong ? (
        <span
          className="listening-match-badge-pop absolute -top-1.5 -right-1.5 inline-flex size-7 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white shadow-[0_2px_8px_rgba(14,165,233,0.45)] ring-2 ring-background"
          aria-hidden
        >
          {badge}
        </span>
      ) : null}
      {correct ? (
        <span
          className="listening-match-badge-pop absolute -top-1.5 -right-1.5 inline-flex size-7 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md"
          aria-hidden
        >
          <Check className="size-4" strokeWidth={3} />
        </span>
      ) : null}
      {wrong ? (
        <span
          className="listening-match-badge-pop absolute -top-1.5 -right-1.5 inline-flex size-7 items-center justify-center rounded-full bg-red-700 text-white shadow-md"
          aria-hidden
        >
          <X className="size-4" strokeWidth={3} />
        </span>
      ) : null}
    </>
  );
}

const MatchPill = forwardRef<HTMLElement, MatchPillProps>(function MatchPill(
  {
    appearance,
    side,
    label,
    listenText,
    badge,
    disabled,
    selected,
    paired,
    targetable,
    correct,
    wrong,
    dimmed,
    clickable,
    onClick,
  },
  ref,
) {
  const surfaceProps = {
    appearance,
    side,
    disabled,
    selected,
    paired,
    targetable,
    correct,
    wrong,
    dimmed,
    clickable,
  };
  const listenable = listenText != null && listenText.trim() !== "";

  if (listenable) {
    return (
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={matchPillSurfaceClass(surfaceProps, true)}
      >
        <MatchPillBadges badge={badge} correct={correct} wrong={wrong} />
        <Button
          variant="unstyled"
          type="button"
          disabled={disabled}
          onClick={onClick}
          aria-label={label}
          className={cn(
            "absolute inset-0 z-0 rounded-[inherit] border-0 bg-transparent p-0",
            clickable && !disabled ? "cursor-pointer" : "cursor-default",
          )}
        />
        <div className="pointer-events-none relative z-10 w-full px-3 pr-11">
          <span className="block w-full text-center text-pretty">{label}</span>
        </div>
        <div className="pointer-events-auto absolute top-1/2 right-3 z-20 -translate-y-1/2">
          <LessonSpeakButton
            text={listenText}
            size="icon-sm"
            className="text-violet-700 hover:text-violet-950 dark:text-violet-200 dark:hover:text-violet-50"
          />
        </div>
      </div>
    );
  }

  return (
    <Button
      variant="unstyled"
      type="button"
      ref={ref as React.RefObject<HTMLButtonElement>}
      disabled={disabled}
      onClick={onClick}
      className={matchPillSurfaceClass(surfaceProps, false)}
    >
      <MatchPillBadges badge={badge} correct={correct} wrong={wrong} />
      <span className="max-w-full px-1 text-pretty">{label}</span>
    </Button>
  );
});
