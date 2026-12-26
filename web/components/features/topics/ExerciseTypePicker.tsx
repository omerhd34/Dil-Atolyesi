"use client";

import { Button } from "@/components/ui/Button";

import { useTranslations } from "next-intl";
import {
  Sparkles,
  CheckCircle2,
  CircleHelp,
  Grid3x3,
  Headphones,
  Layers,
  Link2,
  TextCursorInput,
  ToggleRight,
} from "lucide-react";
import { NrgAmountTag } from "@/components/features/nrg/NrgAmountTag";
import { Badge } from "@/components/ui/Badge";
import type { ExerciseType } from "@/data/grammar/types";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type ExerciseTypePickerProps = {
  counts: Record<ExerciseType, number>;
  completedTypes?: readonly ExerciseType[];
  progressPercents?: Partial<Record<ExerciseType, number>>;
  completeAt?: number;
  onSelect: (type: ExerciseType) => void;
  title?: string;
  subtitle?: string;
  typeDescOverrides?: Partial<Record<ExerciseType, string>>;
  xpByType?: Partial<Record<ExerciseType, number>>;
  earnedXpByType?: Partial<Record<ExerciseType, number>>;
  nrgByType?: Partial<Record<ExerciseType, number>>;
};

const TYPE_ITEMS: {
  type: ExerciseType;
  titleKey:
    | "typeMultipleChoice"
    | "typeTrueFalse"
    | "typeFillBlank"
    | "typeCrossword"
    | "typeListening"
    | "typeMatching"
    | "typeMixedPractice";
  descKey:
    | "typeMultipleChoiceDesc"
    | "typeTrueFalseDesc"
    | "typeFillBlankDesc"
    | "typeCrosswordDesc"
    | "typeListeningDesc"
    | "typeMatchingDesc"
    | "typeMixedPracticeDesc";
  Icon: typeof CircleHelp;
}[] = [
  {
    type: "mixed",
    titleKey: "typeMixedPractice",
    descKey: "typeMixedPracticeDesc",
    Icon: Layers,
  },
  {
    type: "multiple_choice",
    titleKey: "typeMultipleChoice",
    descKey: "typeMultipleChoiceDesc",
    Icon: CircleHelp,
  },
  {
    type: "fill_blank",
    titleKey: "typeFillBlank",
    descKey: "typeFillBlankDesc",
    Icon: TextCursorInput,
  },
  {
    type: "true_false",
    titleKey: "typeTrueFalse",
    descKey: "typeTrueFalseDesc",
    Icon: ToggleRight,
  },
  {
    type: "listening",
    titleKey: "typeListening",
    descKey: "typeListeningDesc",
    Icon: Headphones,
  },
  {
    type: "matching",
    titleKey: "typeMatching",
    descKey: "typeMatchingDesc",
    Icon: Link2,
  },
  {
    type: "crossword",
    titleKey: "typeCrossword",
    descKey: "typeCrosswordDesc",
    Icon: Grid3x3,
  },
];

export function ExerciseTypePicker({
  counts,
  completedTypes = [],
  progressPercents,
  completeAt = 100,
  onSelect,
  title,
  subtitle,
  typeDescOverrides,
  xpByType,
  earnedXpByType,
  nrgByType,
}: ExerciseTypePickerProps) {
  const t = useTranslations("Topic");
  const visibleItems = TYPE_ITEMS.filter((item) => counts[item.type] > 0);
  const completedSet = new Set(completedTypes);
  const gridColsClass =
    visibleItems.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";

  return (
    <div className="w-full space-y-4">
      <div className="space-y-1">
        <h2 className="section-title">{title ?? t("chooseTypeTitle")}</h2>
        <p className="page-subtitle mt-0">
          <BoldMessageText text={subtitle ?? t("chooseTypeSubtitle")} />
        </p>
      </div>

      <ul
        className={cn("grid gap-3", gridColsClass)}
        role="list"
        aria-label={t("typesAria")}
      >
        {visibleItems.map(({ type, titleKey, descKey, Icon }) => {
          const count = counts[type];
          const countLabel = t("questionCount", { count });
          const percent = Math.min(
            completeAt,
            Math.max(
              0,
              Math.round(
                progressPercents?.[type] ??
                  (completedSet.has(type) ? completeAt : 0),
              ),
            ),
          );
          const done = percent >= completeAt;
          const earnedXp = earnedXpByType?.[type];
          const xp = earnedXp ?? xpByType?.[type];

          return (
            <li key={type}>
              <Button
                variant="unstyled"
                type="button"
                onClick={() => onSelect(type)}
                className={cn(
                  "relative flex h-full w-full cursor-pointer flex-col items-stretch justify-start gap-3 rounded-xl border p-4 text-left",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
                  done
                    ? "border-emerald-500/50 bg-emerald-500/10 hover:border-emerald-500/70 hover:bg-emerald-500/15 dark:bg-emerald-950/30"
                    : "border-border bg-background/50 hover:border-sky-500/70 hover:bg-sky-500/5 dark:bg-brand-950/40",
                )}
              >
                <Badge
                  variant="outline"
                  aria-label={t("typeProgressAria", { percent })}
                  className={cn(
                    "absolute top-4 right-4 z-[1] tabular-nums",
                    done
                      ? "border-emerald-500/40 text-emerald-700 dark:text-emerald-300"
                      : percent > 0
                        ? "border-sky-500/40 text-sky-700 dark:text-sky-300"
                        : "text-brand-500 dark:text-brand-400",
                  )}
                >
                  {
                    <BoldMessageText
                      text={t("typeProgressBadge", { percent })}
                    />
                  }
                </Badge>
                <span
                  className={cn(
                    "interaction-motion inline-flex size-10 items-center justify-center rounded-lg",
                    done
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-sky-500/10 text-sky-700 dark:text-sky-300",
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="size-5" aria-hidden />
                  ) : (
                    <Icon className="size-5" aria-hidden />
                  )}
                </span>
                <span className="space-y-1">
                  <span className="block font-display text-base font-semibold text-brand-950 dark:text-brand-100">
                    {<BoldMessageText text={t(titleKey)} />}
                  </span>
                  <span className="block text-sm text-brand-600 dark:text-brand-400">
                    {done
                      ? t("typeCompletedDesc")
                      : (typeDescOverrides?.[type] ?? t(descKey))}
                  </span>
                </span>
                <span className="mt-auto flex w-full items-center justify-between gap-3 pt-1">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <NrgAmountTag amount={nrgByType?.[type]} />
                    <span className="text-xs text-brand-500 dark:text-brand-500">
                      {countLabel}
                    </span>
                  </span>
                  <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
                    {xp !== undefined ? (
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 text-xs font-semibold tabular-nums",
                          done || earnedXp !== undefined
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-sky-700 dark:text-sky-300",
                        )}
                      >
                        <Sparkles className="size-3.5" aria-hidden />
                        {
                          <BoldMessageText
                            text={t(
                              earnedXp === undefined
                                ? "typeXpReward"
                                : "typeXpEarned",
                              { count: xp },
                            )}
                          />
                        }
                      </span>
                    ) : null}
                  </span>
                </span>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
