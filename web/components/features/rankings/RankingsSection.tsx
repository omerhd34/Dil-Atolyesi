"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { RankingListRow } from "@/components/features/rankings/RankingListRow";
import { RankingsHeader } from "@/components/features/rankings/RankingsHeader";
import { RankingsListCard } from "@/components/features/rankings/RankingsListCard";
import { RankingsMeStrip } from "@/components/features/rankings/RankingsMeStrip";
import { RankingsPeriodButtons } from "@/components/features/rankings/RankingsPeriodButtons";
import { RankingsPodium } from "@/components/features/rankings/RankingsPodium";
import { RankingsListSkeleton } from "@/components/features/rankings/RankingsSkeletons";
import { Button } from "@/components/ui/Button";
import { useRankingsQuery } from "@/hooks/useRankingsQuery";
import {
  DEFAULT_RANKING_PERIOD,
  type RankingPeriodId,
} from "@/lib/rankings/constants";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function RankingsSection() {
  const t = useTranslations("Rankings");
  const [period, setPeriod] = useState<RankingPeriodId>(DEFAULT_RANKING_PERIOD);
  const { data, isError, error, refetch } = useRankingsQuery(period);

  return (
    <section
      id="rankings"
      aria-labelledby="rankings-heading"
      aria-busy={!data && !isError}
      className="space-y-6"
    >
      <RankingsHeader />

      {isError ? (
        <div className="rounded-2xl border border-destructive/30 bg-destructive/5 px-4 py-6 text-center">
          <p className="text-sm text-destructive">{error ?? t("loadError")}</p>
          <Button
            type="button"
            variant="outline"
            className="mt-3"
            onClick={() => void refetch()}
          >
            {<BoldMessageText text={t("retry")} />}
          </Button>
        </div>
      ) : (
        <>
          {data ? <RankingsPodium entries={data.entries} /> : null}

          <div className="space-y-3">
            <RankingsPeriodButtons value={period} onChange={setPeriod} />

            <RankingsListCard period={period} totalPlayers={data?.totalPlayers}>
              {!data ? (
                <RankingsListSkeleton />
              ) : data.entries.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  {<BoldMessageText text={t("empty")} />}
                </p>
              ) : (
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {data.entries.map((entry) => (
                    <RankingListRow key={entry.userId} entry={entry} />
                  ))}
                </ul>
              )}
            </RankingsListCard>
          </div>

          {data?.me && data.totalPlayers > 1 ? (
            <RankingsMeStrip me={data.me} totalPlayers={data.totalPlayers} />
          ) : null}
        </>
      )}
    </section>
  );
}
