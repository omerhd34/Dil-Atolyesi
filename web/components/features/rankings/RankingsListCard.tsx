"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { Skeleton } from "@/components/ui/skeleton";
import type { RankingPeriodId } from "@/lib/rankings/constants";

function listHintKey(period: RankingPeriodId): string {
  if (period === "today") return "listHints.generalToday";
  if (period === "month") return "listHints.generalMonth";
  if (period === "threeMonths") return "listHints.generalThreeMonths";
  if (period === "sixMonths") return "listHints.generalSixMonths";
  if (period === "year") return "listHints.generalYear";
  if (period === "all") return "listHints.generalAll";
  return "listHints.generalWeek";
}

type RankingsListCardProps = {
  period: RankingPeriodId;
  totalPlayers?: number;
  children: ReactNode;
};

export function RankingsListCard({
  period,
  totalPlayers,
  children,
}: RankingsListCardProps) {
  const t = useTranslations("Rankings");

  return (
    <div className="rounded-2xl border border-(--glass-line) bg-(--glass-1)/40 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            {<BoldMessageText text={t("listTitle")} />}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            <BoldMessageText text={t(listHintKey(period))} />
          </p>
        </div>
        {totalPlayers === undefined ? (
          <Skeleton className="h-4 w-14" aria-hidden />
        ) : (
          <p className="text-xs font-medium text-muted-foreground sm:text-sm">
            <BoldMessageText text={t("playerCount", { count: totalPlayers })} />
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
