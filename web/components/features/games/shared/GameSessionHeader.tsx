"use client";

import type { ReactNode } from "react";
import { Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { ExerciseListenWordButton } from "@/components/features/exercises/ExerciseListenWordButton";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { Button } from "@/components/ui/Button";
import {
  GAME_PROMPT_CLASS,
  GAME_PROMPT_LARGE_CLASS,
  GAME_ROUND_PILL_CLASS,
  GAME_STEP_LABEL_CLASS,
} from "@/components/features/games/shared/gameSessionLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { HintNoJetonNotice } from "@/components/features/exercises/HintNoJetonNotice";
import { useHintPayment } from "@/hooks/useHintPayment";
import { cn } from "@/lib/utils";

type GameSessionHeaderProps = {
  roundNumber: number;
  totalRounds: number;
  stepLabel?: ReactNode;
  prompt?: ReactNode;
  promptLarge?: boolean;
  listenText?: string | null;
  hintText?: string;
  hintOpen?: boolean;
  onHintToggle?: () => void;
  onPayForHint?: () => boolean;
  hintDenied?: boolean;
  trailing?: ReactNode;
};

function renderStepLabel(stepLabel: ReactNode): ReactNode {
  if (stepLabel == null) {
    return null;
  }
  if (typeof stepLabel === "string") {
    const trimmed = stepLabel.trim();
    if (!trimmed) {
      return null;
    }
    return <span className={GAME_STEP_LABEL_CLASS}>{trimmed}</span>;
  }
  return stepLabel;
}

export function GameSessionHeader({
  roundNumber,
  totalRounds,
  stepLabel,
  prompt,
  promptLarge = false,
  listenText,
  hintText = "",
  hintOpen = false,
  onHintToggle,
  onPayForHint,
  hintDenied = false,
  trailing,
}: GameSessionHeaderProps) {
  const t = useTranslations("Games");
  const tExercises = useTranslations("Exercises");
  const { payForHint, deniedKey } = useHintPayment();

  const resolvedHint = hintText.trim();
  const hasHint = resolvedHint.length > 0;
  const hintVisible = hasHint && hintOpen;
  const questionKey = `${roundNumber}|${resolvedHint}`;
  const noticeVisible =
    !hintVisible && (hintDenied || (hasHint && deniedKey === questionKey));
  const noteVisible = hintVisible || noticeVisible;
  const stepPrompt = renderStepLabel(stepLabel);

  const promptNode = prompt ? (
    <div className={promptLarge ? GAME_PROMPT_LARGE_CLASS : GAME_PROMPT_CLASS}>
      {prompt}
    </div>
  ) : null;
  const leading = stepPrompt ?? promptNode;

  function handleHintClick() {
    if (!hintOpen) {
      const paid = onPayForHint
        ? onPayForHint()
        : payForHint(questionKey);
      if (!paid) {
        return;
      }
    }
    onHintToggle?.();
  }

  const toolbar = (
    <div
      className={cn(
        "ml-auto flex flex-wrap items-start justify-end gap-2",
        noteVisible ? "w-full min-w-0 md:w-auto md:flex-nowrap" : "shrink-0",
      )}
    >
      {trailing}
      {hintVisible ? (
        <div
          role="note"
          className="order-last min-w-0 basis-full rounded-[12px] border border-orange-300/60 bg-orange-100/95 px-4 py-[7px] text-sm leading-5 text-orange-950 md:order-none md:max-w-2xl md:basis-auto dark:border-orange-700/45 dark:bg-orange-950/40 dark:text-orange-50"
        >
          <LessonBoldText text={resolvedHint} />
        </div>
      ) : null}
      {noticeVisible ? (
        <HintNoJetonNotice className="order-last min-w-0 basis-full md:order-none md:basis-auto" />
      ) : null}
      {listenText ? <ExerciseListenWordButton text={listenText} /> : null}
      {hasHint && onHintToggle ? (
        <Button
          type="button"
          size="sm"
          variant={hintOpen ? "default" : "outline"}
          className="border-sky-500/50 text-sky-700 dark:border-sky-400/40 dark:text-sky-300"
          aria-expanded={hintOpen}
          onClick={handleHintClick}
        >
          <Lightbulb className="size-4" aria-hidden />
          {<BoldMessageText text={tExercises("hint")} />}
        </Button>
      ) : null}
      <span className={GAME_ROUND_PILL_CLASS}>
        {
          <BoldMessageText
            text={t("roundProgress", {
              current: roundNumber,
              total: totalRounds,
            })}
          />
        }
      </span>
    </div>
  );

  return (
    <div className="space-y-3">
      <div
        className={cn(
          "flex flex-wrap items-start justify-between gap-3",
          noteVisible && "md:flex-nowrap",
        )}
      >
        {leading ? (
          <div className="flex min-w-0 flex-1 basis-60 items-start gap-3">
            {leading}
          </div>
        ) : null}
        {toolbar}
      </div>

      {stepPrompt ? promptNode : null}
    </div>
  );
}
