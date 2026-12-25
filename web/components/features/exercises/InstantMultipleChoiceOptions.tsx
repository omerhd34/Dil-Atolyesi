"use client";

import { Button } from "@/components/ui/Button";

import { Check, X } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { gameCardClass } from "@/components/features/games/shared/gameCardStyles";
import { cn } from "@/lib/utils";

const OPTION_LETTERS = "ABCDEFGHIJKL".split("");

function optionLetter(index: number): string {
  return OPTION_LETTERS[index] ?? String(index + 1);
}

type InstantMultipleChoiceOptionsProps = {
  options: readonly string[];
  correctIndex: number;
  selected: number | null;
  revealed: boolean;
  onSelect: (optionIndex: number) => void;
  labelledBy?: string;
  optionsAriaLabel: string;
  appearance?: "default" | "card";
  getOptionHint?: (option: string) => string | null;
  className?: string;
};

export function InstantMultipleChoiceOptions({
  options,
  correctIndex,
  selected,
  revealed,
  onSelect,
  labelledBy,
  optionsAriaLabel,
  appearance = "default",
  getOptionHint,
  className,
}: InstantMultipleChoiceOptionsProps) {
  const isCard = appearance === "card";

  return (
    <div
      className={cn(
        "grid",
        isCard ? "gap-3" : "gap-2",
        options.length >= 2 ? "grid-cols-2" : "grid-cols-1",
        className,
      )}
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-label={optionsAriaLabel}
    >
      {options.map((option, optionIndex) => {
        const optionHint = getOptionHint?.(option) ?? null;
        const isSelected = selected === optionIndex;
        const isCorrect = optionIndex === correctIndex;
        const showCorrect = revealed && isCorrect;
        const showWrong = revealed && isSelected && !isCorrect;

        const optionButton = (
          <Button variant="unstyled"
            key={`${optionIndex}-${option}`}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`${optionLetter(optionIndex)}. ${option}${optionHint ? ` (${optionHint})` : ""}`}
            disabled={revealed}
            onClick={() => onSelect(optionIndex)}
            className={cn(
              "flex w-full min-h-12 cursor-pointer items-center gap-3 rounded-full border px-3 py-2.5 text-left text-sm",
              "disabled:cursor-default",
              showCorrect &&
                "reading-test-pop border-emerald-500/50 bg-emerald-500/10 text-emerald-900 motion-safe:animate-[reading-option-pop_0.45s_ease-out] dark:text-emerald-100",
              showWrong &&
                "reading-test-shake border-red-500/40 bg-red-500/10 text-red-900 motion-safe:animate-[reading-option-shake_0.45s_ease-in-out] dark:text-red-100",
              revealed &&
                showCorrect &&
                !isSelected &&
                "motion-safe:animate-[reading-option-pop_0.45s_ease-out_0.12s_both]",
              !revealed &&
                isSelected &&
                "border-brand-800/80 bg-brand-100/50 text-brand-950 ring-2 ring-brand-800/15 dark:border-brand-400 dark:bg-brand-900/60 dark:text-brand-100 dark:ring-brand-400/20",
              !revealed &&
                !isSelected &&
                "border-border bg-background/60 text-brand-800 hover:border-brand-400 dark:bg-brand-950/30 dark:text-brand-200",
              isCard && [
                gameCardClass(
                  showCorrect
                    ? "correct"
                    : showWrong
                      ? "wrong"
                      : revealed
                        ? "muted"
                        : isSelected
                          ? "selected"
                          : "idle",
                  !revealed,
                ),
                "min-h-14 px-3.5 py-3 text-base ring-0 sm:text-[17px]",
              ],
            )}
          >
            <span
              className={cn(
                "interaction-motion inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                showCorrect && "bg-emerald-600 text-white",
                showWrong && "bg-red-800 text-white",
                (showCorrect || showWrong) &&
                  "reading-test-icon-pop motion-safe:animate-[reading-icon-pop_0.35s_ease-out]",
                !revealed &&
                  isSelected &&
                  "bg-brand-800 text-white dark:bg-brand-400 dark:text-brand-950",
                !revealed &&
                  !isSelected &&
                  "bg-(--glass-2) text-brand-600 dark:text-brand-300",
                isCard && "size-8 rounded-[10px] text-sm",
                isCard &&
                  !revealed &&
                  (isSelected
                    ? "bg-sky-500/20 text-sky-800 dark:bg-sky-400/25 dark:text-sky-100"
                    : "bg-(--glass-2) text-brand-800 shadow-(--glass-inset) dark:bg-(--glass-2) dark:text-brand-100"),
                isCard &&
                  revealed &&
                  !showCorrect &&
                  !showWrong &&
                  "bg-(--glass) text-muted-foreground",
              )}
            >
              {showCorrect ? (
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
              ) : showWrong ? (
                <X className="size-3.5" strokeWidth={3} aria-hidden />
              ) : (
                optionLetter(optionIndex)
              )}
            </span>
            <span className="min-w-0 flex-1 leading-snug">{option}</span>
          </Button>
        );

        if (!optionHint) {
          return optionButton;
        }

        return (
          <Tooltip key={`${optionIndex}-${option}`} disableHoverablePopup>
            <TooltipTrigger delay={0} render={optionButton} />
            <TooltipContent
              sideOffset={6}
              className="pointer-events-none rounded-lg px-3 py-1.5 text-sm font-medium"
            >
              {optionHint}
            </TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}
