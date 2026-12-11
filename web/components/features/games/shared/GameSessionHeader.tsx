"use client";

import type { ReactNode } from "react";
import { Lightbulb } from "lucide-react";
import { useTranslations } from "next-intl";
import { ExerciseListenWordButton } from "@/components/features/exercises/ExerciseListenWordButton";
import { LessonBoldText } from "@/components/features/topics/LessonBoldText";
import { Button } from "@/components/ui/Button";
import {
  GAME_ROUND_BADGE_CLASS,
  GAME_ROUND_PILL_CLASS,
  GAME_STEP_PROMPT_CLASS,
} from "@/components/features/games/shared/gameSessionLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameSessionHeaderProps = {
  roundNumber: number;
  totalRounds: number;
  stepLabel?: ReactNode;
  prompt?: ReactNode;
  listenText?: string | null;
  hintText?: string;
  hintOpen?: boolean;
  onHintToggle?: () => void;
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
    return <span className={GAME_STEP_PROMPT_CLASS}>{trimmed}</span>;
  }
  return stepLabel;
}

export function GameSessionHeader({
  roundNumber,
  totalRounds,
  stepLabel,
  prompt,
  listenText,
  hintText = "",
  hintOpen = false,
  onHintToggle,
  trailing,
}: GameSessionHeaderProps) {
  const t = useTranslations("Games");
  const tExercises = useTranslations("Exercises");

  const resolvedHint = hintText.trim();
  const hasHint = resolvedHint.length > 0;
  const stepPrompt = renderStepLabel(stepLabel);

  const toolbar = (
    <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
      {trailing}
      {listenText ? <ExerciseListenWordButton text={listenText} /> : null}
      {hasHint && onHintToggle ? (
        <Button
          type="button"
          size="sm"
          variant={hintOpen ? "default" : "outline"}
          className="border-sky-500/50 text-sky-700 dark:border-sky-400/40 dark:text-sky-300"
          aria-expanded={hintOpen}
          onClick={onHintToggle}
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
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-3">
          <span className={GAME_ROUND_BADGE_CLASS}>{roundNumber}</span>
          {stepPrompt}
        </div>
        {toolbar}
      </div>

      {prompt ? (
        <div className="text-base font-semibold leading-snug text-foreground">
          {prompt}
        </div>
      ) : null}

      {hasHint && hintOpen ? (
        <div
          role="note"
          className="flex gap-3 rounded-2xl border border-orange-300/60 bg-orange-100/95 px-4 py-3 text-sm leading-relaxed text-orange-950 dark:border-orange-700/45 dark:bg-orange-950/40 dark:text-orange-50"
        >
          <Lightbulb
            className="mt-0.5 size-5 shrink-0 text-orange-600 dark:text-orange-400"
            aria-hidden
          />
          <div className="min-w-0 flex-1">
            <LessonBoldText text={resolvedHint} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
