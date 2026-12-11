"use client";

import { useTranslations } from "next-intl";
import { Crown } from "lucide-react";
import { RankingAvatar } from "@/components/features/rankings/RankingAvatar";
import { RankingScoreText } from "@/components/features/rankings/RankingScoreText";
import { rankingTitleKey } from "@/lib/rankings/titleTier";
import type { RankingListEntry } from "@/lib/rankings/types";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const RANK_RING: Record<number, string> = {
  1: "border-amber-400/70 shadow-[0_0_20px_-4px] shadow-amber-500/50",
  2: "border-slate-300/80 shadow-[0_0_16px_-6px] shadow-slate-400/40 dark:border-slate-400/50",
  3: "border-orange-400/60 shadow-[0_0_16px_-6px] shadow-orange-500/35",
};

type RankingListRowProps = {
  entry: RankingListEntry;
};

export function RankingListRow({ entry }: RankingListRowProps) {
  const t = useTranslations("Rankings");
  const titleKey = rankingTitleKey(entry.level);
  const rank = entry.rank;
  const topThree = rank != null && rank <= 3;

  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-2xl border border-(--glass-line) bg-(--glass-2)/35 px-3 py-3 sm:gap-4 sm:px-4",
        topThree && rank != null && RANK_RING[rank],
      )}
    >
      <div
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full border text-sm font-bold tabular-nums",
          topThree
            ? "border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-100"
            : "border-border/70 bg-muted/30 text-muted-foreground",
        )}
        aria-label={
          rank != null ? t("rankLabel", { rank }) : t("rankHiddenAria")
        }
      >
        {topThree ? (
          <Crown className="size-4" aria-hidden />
        ) : rank != null ? (
          rank
        ) : (
          <span aria-hidden>—</span>
        )}
      </div>

      <RankingAvatar
        userId={entry.userId}
        displayName={entry.displayName}
        avatarUrl={entry.avatarUrl}
        className="size-11 sm:size-12"
      />

      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-base font-semibold text-foreground">
          {entry.displayName}
        </p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
          {<BoldMessageText text={t("levelShort", { level: entry.level })} />}
          <span className="mx-1.5 opacity-40">·</span>
          {<BoldMessageText text={t(titleKey)} />}
        </p>
      </div>

      <RankingScoreText score={entry.score} prominent />
    </li>
  );
}
