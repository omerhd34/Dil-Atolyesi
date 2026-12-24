"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Trophy } from "lucide-react";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { RankingListRow } from "@/components/features/rankings/RankingListRow";
import { RankingsMeStrip } from "@/components/features/rankings/RankingsMeStrip";
import { RankingsPeriodButtons } from "@/components/features/rankings/RankingsPeriodButtons";
import { RankingsPodium } from "@/components/features/rankings/RankingsPodium";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRankingsQuery } from "@/hooks/useRankingsQuery";
import type { RankingPeriodId } from "@/lib/rankings/constants";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

function listHintKey(period: RankingPeriodId): string {
  if (period === "today") return "listHints.generalToday";
  if (period === "month") return "listHints.generalMonth";
  if (period === "threeMonths") return "listHints.generalThreeMonths";
  if (period === "sixMonths") return "listHints.generalSixMonths";
  if (period === "year") return "listHints.generalYear";
  if (period === "all") return "listHints.generalAll";
  return "listHints.generalWeek";
}

export function RankingsSection() {
  const t = useTranslations("Rankings");
  const tSkills = useTranslations("Skills");
  const [period, setPeriod] = useState<RankingPeriodId>("week");
  const { data, isLoading, isError, error, refetch } = useRankingsQuery(period);

  const hintText = useMemo(() => t(listHintKey(period)), [period, t]);

  const listEntries = data?.entries ?? [];
  const showInitialSkeleton = isLoading && !data;

  return (
    <section
      id="rankings"
      aria-labelledby="rankings-heading"
      className="space-y-6"
    >
      <header className="space-y-2">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-200">
            <Trophy className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0 space-y-1">
            <h1
              id="rankings-heading"
              className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>{<BoldMessageText text={tSkills("rankings.tr")} />}</span>
              {getDistinctSecondaryTitle(
                tSkills("rankings.tr"),
                tSkills("rankings.en"),
              ) ? (
                <EnglishTitleMark>
                  {<BoldMessageText text={tSkills("rankings.en")} />}
                </EnglishTitleMark>
              ) : null}
            </h1>
            <p className="page-subtitle mt-0 max-w-2xl">
              {<BoldMessageText text={t("subtitle")} />}
            </p>
          </div>
        </div>
      </header>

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
          {showInitialSkeleton ? (
            <RankingsPodiumSkeleton />
          ) : (
            <RankingsPodium entries={listEntries} />
          )}

          <div className="space-y-3">
            <RankingsPeriodButtons value={period} onChange={setPeriod} />

            <div className="rounded-2xl border border-(--glass-line) bg-(--glass-1)/40 p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    {<BoldMessageText text={t("listTitle")} />}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    <BoldMessageText text={hintText} />
                  </p>
                </div>
                <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                  {
                    <BoldMessageText
                      text={t("playerCount", {
                        count: showInitialSkeleton
                          ? 0
                          : (data?.totalPlayers ?? 0),
                      })}
                    />
                  }
                </p>
              </div>

              {showInitialSkeleton ? (
                <RankingsListSkeleton />
              ) : listEntries.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  {<BoldMessageText text={t("empty")} />}
                </p>
              ) : (
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {listEntries.map((entry) => (
                    <RankingListRow key={entry.userId} entry={entry} />
                  ))}
                </ul>
              )}
            </div>
          </div>

          {data?.me && data.totalPlayers > 1 ? (
            <RankingsMeStrip me={data.me} totalPlayers={data.totalPlayers} />
          ) : null}
        </>
      )}
    </section>
  );
}

function RankingsPodiumSkeleton() {
  return (
    <div className="flex items-end gap-2 sm:gap-3">
      <Skeleton className="h-40 flex-1 rounded-2xl" />
      <Skeleton className="h-48 flex-1 rounded-2xl" />
      <Skeleton className="h-36 flex-1 rounded-2xl" />
    </div>
  );
}

function RankingsListSkeleton() {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {Array.from({ length: 6 }, (_, index) => (
        <li key={index}>
          <Skeleton className="h-[4.25rem] w-full rounded-2xl" />
        </li>
      ))}
    </ul>
  );
}
