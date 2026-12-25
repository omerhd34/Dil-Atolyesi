"use client";

import {
  ChevronRight,
  Clock,
  Coins as JetonIcon,
  Download,
  Repeat2,
  Sparkles,
  Zap,
} from "lucide-react";
import type { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { WORKSHOP_FAQ_PATH } from "@/lib/workshopSectionRoutes";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { NrgEntryNotice } from "@/components/features/nrg/NrgEntryNotice";
import {
  DAILY_TASK_BONUS,
  LEVEL_EXAM_JETONS,
  NRG,
  TOPIC_EXAM_JETONS,
  previewNrgCollectAmount,
} from "@/lib/gamification/rules";
import { cn } from "@/lib/utils";
import type { GamificationState } from "@/store/nrgStore";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GamificationT = ReturnType<typeof useTranslations<"Gamification">>;

type NrgSystemDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  g: GamificationT;
  data: GamificationState;
  requiredNrg: number | null;
  canCollect: boolean;
  canConvert: boolean;
  busy: boolean;
  onCollect: () => void;
  onConvert: () => void;
};

export function NrgSystemDialog({
  open,
  onOpenChange,
  g,
  data,
  requiredNrg,
  canCollect,
  canConvert,
  busy,
  onCollect,
  onConvert,
}: NrgSystemDialogProps) {
  const nrgPct = (data.nrg / data.nrgMax) * 100;
  const collectPreview = previewNrgCollectAmount(
    data.nrg,
    data.pendingCollects,
  );
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-xl">
        <div className="border-b border-white/20 bg-gradient-to-br from-sky-500/20 via-sky-400/5 to-amber-500/15 px-5 py-5 dark:border-white/10 dark:from-sky-500/25 dark:to-amber-500/10 sm:px-6 sm:py-6">
          <DialogHeader className="gap-2 text-left">
            <div className="flex items-start gap-3 pr-8">
              <span
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-sky-500/25 bg-sky-500/15 text-sky-700 shadow-sm dark:text-sky-200"
                aria-hidden
              >
                <Sparkles className="size-5" />
              </span>
              <div className="min-w-0 space-y-1">
                <DialogTitle className="text-xl sm:text-2xl">
                  {<BoldMessageText text={g("nrg.title")} />}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base">
                  <BoldMessageText text={g("nrg.subtitle")} />
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="space-y-5 px-5 py-5 sm:px-6 sm:py-6">
          {requiredNrg !== null ? (
            <NrgEntryNotice amount={requiredNrg} mode="requirement" />
          ) : null}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-sky-500/25 bg-sky-500/8 p-4 dark:bg-sky-500/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-sky-800 uppercase dark:text-sky-200">
                  {<BoldMessageText text={g("nrg.label")} />}
                </span>
                <Zap
                  className="size-4 text-sky-600 dark:text-sky-300"
                  aria-hidden
                />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-sky-950 dark:text-sky-50">
                {data.nrg}
                <span className="text-base font-semibold text-sky-700/80 dark:text-sky-300/80">
                  {" "}
                  / {data.nrgMax}
                </span>
              </p>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-brand-950/10 dark:bg-white/10"
                role="progressbar"
                aria-label={g("nrg.label")}
                aria-valuenow={data.nrg}
                aria-valuemin={0}
                aria-valuemax={data.nrgMax}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-sky-600 transition-[width]"
                  style={{ width: `${nrgPct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4 dark:bg-amber-500/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-amber-900 uppercase dark:text-amber-200">
                  {<BoldMessageText text={g("nrg.currentJeton")} />}
                </span>
                <JetonIcon
                  className="size-4 text-amber-600 dark:text-amber-300"
                  aria-hidden
                />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-amber-950 dark:text-amber-50">
                {data.jetons}
              </p>
              <p className="mt-auto pt-3 font-display text-sm font-bold text-amber-700 dark:text-amber-300">
                {<BoldMessageText text={g("nrg.conversionValue")} />}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-sky-500/20 bg-sky-500/5 text-sm dark:bg-sky-500/8">
            <div className="min-w-0 px-3 py-3 sm:px-4">
              <p className="text-xs leading-snug text-muted-foreground">
                {<BoldMessageText text={g("nrg.collect")} />}
              </p>
              <p className="mt-1 font-display text-lg font-bold whitespace-nowrap text-sky-700 tabular-nums dark:text-sky-300">
                +{NRG.COLLECT_AMOUNT}
              </p>
            </div>
            <div className="min-w-0 border-l border-sky-500/15 px-3 py-3 sm:px-4 dark:border-white/10">
              <p className="text-xs leading-snug text-muted-foreground">
                {<BoldMessageText text={g("nrg.interval")} />}
              </p>
              <p className="mt-1 font-display text-lg font-bold whitespace-nowrap">
                {<BoldMessageText text={g("nrg.intervalValue")} />}
              </p>
            </div>
            <div className="min-w-0 border-l border-sky-500/15 px-3 py-3 sm:px-4 dark:border-white/10">
              <p className="text-xs leading-snug text-muted-foreground">
                {<BoldMessageText text={g("nrg.dailyCollect")} />}
              </p>
              <p className="mt-1 font-display text-lg font-bold whitespace-nowrap tabular-nums">
                {data.collectsToday}/{data.collectCap}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                size="lg"
                variant={canCollect ? "check" : "default"}
                className="h-12 min-w-0 px-2 sm:px-3"
                disabled={busy || !canCollect}
                onClick={onCollect}
              >
                <Download data-icon="inline-start" aria-hidden />
                <span className="truncate text-xs sm:text-sm">
                  {<BoldMessageText text={g("nrg.collectButton")} />}
                  {collectPreview > 0 ? ` +${collectPreview}` : ""}
                </span>
              </Button>
              <Button
                type="button"
                size="lg"
                className={cn(
                  "h-12 min-w-0 px-2 sm:px-3",
                  canConvert &&
                    "border-amber-500/35 bg-amber-500/15 text-amber-950 hover:bg-amber-500/25 dark:text-amber-50",
                )}
                disabled={busy || !canConvert}
                onClick={onConvert}
              >
                <Repeat2 data-icon="inline-start" aria-hidden />
                <span className="truncate text-xs sm:text-sm">
                  {<BoldMessageText text={g("nrg.getJeton")} />}
                </span>
              </Button>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-dashed border-border/80 bg-muted/30 px-3 py-2.5 text-sm text-muted-foreground dark:border-white/15 dark:bg-white/4">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
              <p>
                <BoldMessageText text={g("nrg.waitHint")} />
              </p>
            </div>
            <ul className="space-y-1.5 rounded-2xl border border-amber-500/25 bg-amber-500/8 px-4 py-3 text-sm dark:bg-amber-500/10">
              {(
                [
                  ["dailyTasks", DAILY_TASK_BONUS.jetons],
                  ["topicExam", TOPIC_EXAM_JETONS],
                  ["levelExam", LEVEL_EXAM_JETONS],
                ] as const
              ).map(([key, jetons]) => (
                <li
                  key={key}
                  className="flex items-center justify-between gap-3"
                >
                  <span>{g(`jetonHelp.${key}`)}</span>
                  <span className="shrink-0 font-semibold text-amber-800 tabular-nums dark:text-amber-200">
                    {g("jetonAmount", { count: jetons })}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={WORKSHOP_FAQ_PATH}
              onClick={() => onOpenChange(false)}
              className="flex items-center justify-between gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/8 px-4 py-3 text-sm font-medium text-amber-950 outline-none transition-colors hover:bg-amber-500/15 focus-visible:ring-2 focus-visible:ring-amber-500/40 dark:text-amber-50 dark:hover:bg-amber-500/15"
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <JetonIcon
                  className="size-4 shrink-0 text-amber-700 dark:text-amber-300"
                  aria-hidden
                />
                {<BoldMessageText text={g("jetonHelp.title")} />}
              </span>
              <ChevronRight
                className="size-4 shrink-0 text-amber-700/70 dark:text-amber-300/70"
                aria-hidden
              />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
