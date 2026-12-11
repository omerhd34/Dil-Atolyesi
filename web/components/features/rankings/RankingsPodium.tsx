"use client";

import { useTranslations } from "next-intl";
import { Crown } from "lucide-react";
import { RankingAvatar } from "@/components/features/rankings/RankingAvatar";
import { RankingScoreText } from "@/components/features/rankings/RankingScoreText";
import { rankingTitleKey } from "@/lib/rankings/titleTier";
import type { RankingListEntry } from "@/lib/rankings/types";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type PodiumSlotProps = {
  entry: RankingListEntry;
  place: 1 | 2 | 3;
};

const PODIUM_LAYOUT: Record<1 | 2 | 3, string> = {
  1: "order-2 z-[2] min-h-[11.5rem] sm:min-h-[13rem]",
  2: "order-1 z-[1] min-h-[10rem] sm:min-h-[11.5rem]",
  3: "order-3 z-[1] min-h-[9.5rem] sm:min-h-[11rem]",
};

const PODIUM_SURFACE: Record<1 | 2 | 3, string> = {
  1: "border-amber-500/45 bg-gradient-to-b from-amber-500/25 via-amber-600/10 to-transparent text-amber-950 dark:text-amber-50",
  2: "border-violet-500/40 bg-gradient-to-b from-violet-500/22 via-violet-600/8 to-transparent text-violet-950 dark:text-violet-50",
  3: "border-sky-500/40 bg-gradient-to-b from-sky-500/22 via-sky-600/8 to-transparent text-sky-950 dark:text-sky-50",
};

function PodiumCard({ entry, place }: PodiumSlotProps) {
  const t = useTranslations("Rankings");

  if (entry.rank == null) {
    return null;
  }

  return (
    <article
      className={cn(
        "flex flex-1 flex-col items-center justify-end rounded-2xl border px-3 pb-4 pt-6 text-center shadow-lg sm:px-4 sm:pb-5",
        PODIUM_LAYOUT[place],
        PODIUM_SURFACE[place],
      )}
    >
      {place === 1 ? (
        <Crown
          className="mb-2 size-6 text-amber-500 dark:text-amber-300"
          strokeWidth={1.75}
          aria-hidden
        />
      ) : null}
      <RankingAvatar
        userId={entry.userId}
        displayName={entry.displayName}
        avatarUrl={entry.avatarUrl}
        className="mb-3 size-14 sm:size-16"
      />
      <p className="w-full truncate font-display text-lg font-bold">
        {entry.displayName}
      </p>
      <p className="mt-1 text-xs font-semibold opacity-80">
        {<BoldMessageText text={t("rankLabel", { rank: entry.rank })} />}
      </p>
      <div className="mt-2">
        <RankingScoreText score={entry.score} prominent />
      </div>
      <p className="mt-2 line-clamp-2 text-xs font-medium opacity-75">
        {t(rankingTitleKey(entry.level))}
      </p>
    </article>
  );
}

type RankingsPodiumProps = {
  entries: RankingListEntry[];
};

export function RankingsPodium({ entries }: RankingsPodiumProps) {
  const first = entries.find((e) => e.rank === 1);
  const second = entries.find((e) => e.rank === 2);
  const third = entries.find((e) => e.rank === 3);

  if (!first && !second && !third) {
    return null;
  }

  return (
    <div className="flex items-end gap-2 sm:gap-3">
      {second ? <PodiumCard entry={second} place={2} /> : null}
      {first ? <PodiumCard entry={first} place={1} /> : null}
      {third ? <PodiumCard entry={third} place={3} /> : null}
    </div>
  );
}
