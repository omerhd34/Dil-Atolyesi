"use client";

import {
  ChevronRight,
  Clock,
  Coins,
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
import { NRG, previewNrgCollectAmount } from "@/lib/gamification/rules";
import { cn } from "@/lib/utils";
import type { GamificationState } from "@/store/nrgStore";

type GamificationT = ReturnType<typeof useTranslations<"gamification">>;

const FAQ_COIN_HASH = "faq-coin";

type NrgSystemDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  g: GamificationT;
  data: GamificationState;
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
  canCollect,
  canConvert,
  busy,
  onCollect,
  onConvert,
}: NrgSystemDialogProps) {
  const nrgPct = (data.nrg / data.nrgMax) * 100;
  const activityDone = Math.min(data.activities, data.activityGoal);
  const collectPreview = previewNrgCollectAmount(
    data.nrg,
    data.pendingCollects,
  );
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-xl md:max-w-2xl lg:max-w-3xl">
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
                  {g("nrg.title")}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-base">
                  {g("nrg.subtitle")}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        <div className="space-y-5 px-5 py-5 sm:px-6 sm:py-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-sky-500/25 bg-sky-500/8 p-4 dark:bg-sky-500/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-sky-800 uppercase dark:text-sky-200">
                  {g("nrg.label")}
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

            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4 dark:bg-amber-500/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-amber-900 uppercase dark:text-amber-200">
                  {g("nrg.currentCoin")}
                </span>
                <Coins
                  className="size-4 text-amber-600 dark:text-amber-300"
                  aria-hidden
                />
              </div>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-amber-950 dark:text-amber-50">
                {data.coins}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                {g("nrg.conversionValue")}
              </p>
            </div>

            <div className="rounded-2xl border border-border/70 bg-surface-muted/50 p-4 dark:border-white/10 dark:bg-white/4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-brand-700 uppercase dark:text-brand-300">
                  {g("nrg.activity")}
                </span>
                <span className="font-display text-lg font-bold tabular-nums">
                  {activityDone}/{data.activityGoal}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {g("nrg.activityHint")}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2 text-xs dark:border-white/10">
                <span className="text-muted-foreground">
                  {g("nrg.dailyCollect")}
                </span>
                <span className="font-semibold tabular-nums">
                  {data.collectsToday}/{data.collectCap}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-500/20 bg-sky-500/5 px-4 py-3 text-sm dark:bg-sky-500/8">
              <div>
                <p className="text-muted-foreground">{g("nrg.collect")}</p>
                <p className="font-display text-lg font-bold text-sky-700 tabular-nums dark:text-sky-300">
                  +{NRG.COLLECT_AMOUNT}
                </p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground">{g("nrg.interval")}</p>
                <p className="font-bold">{g("nrg.intervalValue")}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm dark:bg-amber-500/8">
              <p className="text-muted-foreground">{g("nrg.conversion")}</p>
              <p className="font-display text-base font-bold text-amber-700 dark:text-amber-300">
                {g("nrg.conversionValue")}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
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
                  {g("nrg.collectButton")}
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
                  {g("nrg.getCoin")}
                </span>
              </Button>
              <Link
                href={`${WORKSHOP_FAQ_PATH}#${FAQ_COIN_HASH}`}
                onClick={() => onOpenChange(false)}
                title={g("coinHelp.title")}
                aria-label={g("coinHelp.title")}
                className="inline-flex h-12 min-w-0 items-center justify-center gap-1 rounded-[13px] border border-amber-500/25 px-1.5 text-xs font-medium text-amber-800 transition-colors outline-none hover:bg-amber-500/10 focus-visible:ring-2 focus-visible:ring-amber-500/40 sm:justify-between sm:px-2 sm:text-sm dark:text-amber-200 dark:hover:bg-amber-500/10"
              >
                <Coins className="size-3.5 shrink-0" aria-hidden />
                <span className="hidden min-w-0 truncate xs:inline">
                  {g("coinHelp.title")}
                </span>
                <ChevronRight
                  className="size-3.5 shrink-0 opacity-70 max-xs:hidden"
                  aria-hidden
                />
              </Link>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-dashed border-border/80 bg-muted/30 px-3 py-2.5 text-sm text-muted-foreground dark:border-white/15 dark:bg-white/4">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
              <p>{g("nrg.waitHint")}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
