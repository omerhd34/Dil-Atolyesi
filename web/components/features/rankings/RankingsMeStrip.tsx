"use client";

import { useTranslations } from "next-intl";
import { TrendingUp } from "lucide-react";
import { RankingAvatar } from "@/components/features/rankings/RankingAvatar";
import { RankingScoreText } from "@/components/features/rankings/RankingScoreText";
import type { RankingsMeSummary } from "@/lib/rankings/types";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";


type RankingsMeStripProps = {
  me: RankingsMeSummary;
  totalPlayers: number;
  className?: string;
};

export function RankingsMeStrip({
  me,
  totalPlayers,
  className,
}: RankingsMeStripProps) {
  const t = useTranslations("Rankings");
  const userId = useAuthStore((state) => state.user?.id);

  const gapMessage =
    me.gapToPass != null &&
    me.gapToPass > 0 &&
    me.aheadDisplayName &&
    me.rank != null &&
    me.rank > 1
      ? t("meGap", {
          name: me.aheadDisplayName,
          gap: me.gapToPass,
          unit: t("meGapXp"),
        })
      : null;

  const fallbackGap =
    !gapMessage &&
    me.gapToPass != null &&
    me.gapToPass > 0 &&
    me.aheadDisplayName
      ? t("meGap", {
          name: me.aheadDisplayName,
          gap: me.gapToPass,
          unit: t("meGapXp"),
        })
      : null;

  const gapText = gapMessage ?? fallbackGap;

  return (
    <aside
      className={cn(
        "sticky bottom-3 z-[2] overflow-hidden rounded-2xl border border-(--glass-line) bg-(--glass-1)/95 shadow-[0_12px_40px_-12px] shadow-black/20 backdrop-blur-lg",
        className,
      )}
      aria-label={t("meStripAria")}
    >
      <div
        className="h-1 w-full bg-gradient-to-r from-amber-500/80 via-orange-400/90 to-amber-600/80"
        aria-hidden
      />

      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {userId ? (
            <RankingAvatar
              userId={userId}
              displayName={me.displayName}
              avatarUrl={me.avatarUrl}
              className="size-12 ring-2 ring-amber-500/25 sm:size-14"
            />
          ) : null}

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {<BoldMessageText text={t("meYou")} />}
            </p>
            <p className="truncate font-display text-lg font-bold text-foreground sm:text-xl">
              {me.displayName}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {<BoldMessageText text={t("levelShort", { level: me.level })} />}
            </p>
            {me.rank == null ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {totalPlayers === 1 && me.score > 0
                  ? t("meRankNeedsMorePlayers")
                  : t("meNoRank")}
              </p>
            ) : null}
          </div>

          <div className="ml-auto flex shrink-0 items-stretch gap-2 sm:gap-3">
            {me.rank != null ? (
              <div className="flex min-w-[4.5rem] flex-col items-center justify-center rounded-xl border border-border/60 bg-muted/25 px-3 py-2 sm:min-w-[5rem]">
                <span className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase sm:text-xs">
                  {<BoldMessageText text={t("meRankCaption")} />}
                </span>
                <span className="font-display text-2xl font-bold text-amber-700 tabular-nums dark:text-amber-300 sm:text-3xl">
                  {<BoldMessageText text={t("rankLabel", { rank: me.rank })} />}
                </span>
              </div>
            ) : null}

            <div className="flex flex-col items-center justify-center rounded-xl border border-amber-500/40 bg-gradient-to-b from-amber-500/18 to-amber-600/8 px-4 py-2">
              <RankingScoreText score={me.score} prominent />
            </div>
          </div>
        </div>

        {gapText ? (
          <p className="flex items-start gap-2 rounded-xl border border-border/50 bg-muted/20 px-3 py-2 text-xs text-muted-foreground sm:text-sm">
            <TrendingUp
              className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400"
              aria-hidden
            />
            {gapText}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
