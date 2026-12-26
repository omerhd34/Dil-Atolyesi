"use client";

import { useTranslations } from "next-intl";
import { RankingsHeader } from "@/components/features/rankings/RankingsHeader";
import { RankingsListCard } from "@/components/features/rankings/RankingsListCard";
import { RankingsPeriodButtons } from "@/components/features/rankings/RankingsPeriodButtons";
import { RankingsListSkeleton } from "@/components/features/rankings/RankingsSkeletons";
import { LoadingStatus } from "@/components/ui/loading/LoadingStatus";
import { DEFAULT_RANKING_PERIOD } from "@/lib/rankings/constants";

function ignorePeriodChange() {}

export function RankingsLoading() {
  const t = useTranslations("Dashboard");

  return (
    <LoadingStatus label={t("loading")} className="page-shell animate-none">
      <div className="space-y-6" aria-hidden inert>
        <RankingsHeader />
        <div className="space-y-3">
          <RankingsPeriodButtons
            value={DEFAULT_RANKING_PERIOD}
            onChange={ignorePeriodChange}
          />
          <RankingsListCard period={DEFAULT_RANKING_PERIOD}>
            <RankingsListSkeleton />
          </RankingsListCard>
        </div>
      </div>
    </LoadingStatus>
  );
}
