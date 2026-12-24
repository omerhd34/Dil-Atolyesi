"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Star, Trophy } from "lucide-react";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { AchievementCard } from "@/components/features/achievements/AchievementCard";
import { AchievementCategoryTabs } from "@/components/features/achievements/AchievementCategoryTabs";
import { AchievementDetailDialog } from "@/components/features/achievements/AchievementDetailDialog";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAchievementsQuery } from "@/hooks/useAchievementsQuery";
import { useAchievementsWithTenseProgress } from "@/hooks/useAchievementsWithTenseProgress";
import type { AchievementCategoryId } from "@/lib/achievements/constants";
import { LOGIN_STREAK_ACHIEVEMENT_ID } from "@/lib/achievements/streakAchievements";
import type { AchievementItemPayload } from "@/lib/achievements/types";
import { cn } from "@/lib/utils";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

function filterByCategory(
  items: AchievementItemPayload[],
  category: AchievementCategoryId,
): AchievementItemPayload[] {
  return items.filter((item) => item.category === category);
}

function achievementSortRank(item: AchievementItemPayload): number {
  if (item.completed) return 2;
  if (item.progress > 0) return 0;
  return 1;
}

function sortAchievements(
  items: AchievementItemPayload[],
): AchievementItemPayload[] {
  return [...items].sort((a, b) => {
    const rankDiff = achievementSortRank(a) - achievementSortRank(b);
    if (rankDiff !== 0) return rankDiff;

    if (!a.completed && a.progress > 0) {
      const percentA = a.progress / Math.max(1, a.target);
      const percentB = b.progress / Math.max(1, b.target);
      return percentB - percentA;
    }

    return 0;
  });
}

export function AchievementsSection() {
  const t = useTranslations("Achievements");
  const [category, setCategory] = useState<AchievementCategoryId>("learning");
  const [selected, setSelected] = useState<AchievementItemPayload | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const {
    data: rawData,
    isLoading,
    isError,
    error,
    refetch,
  } = useAchievementsQuery();
  const data = useAchievementsWithTenseProgress(rawData);

  const sortedItems = useMemo(() => {
    const filtered = filterByCategory(data?.items ?? [], category);
    return sortAchievements(filtered);
  }, [category, data?.items]);

  const openItem = (item: AchievementItemPayload) => {
    setSelected(item);
    setDialogOpen(true);
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="space-y-6"
    >
      <header className="space-y-2">
        <div className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-200">
            <Trophy className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0 space-y-1">
            <h1
              id="achievements-heading"
              className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>{<BoldMessageText text={t("title")} />}</span>
              {getDistinctSecondaryTitle(t("title"), t("titleEn")) ? (
                <EnglishTitleMark>
                  {<BoldMessageText text={t("titleEn")} />}
                </EnglishTitleMark>
              ) : null}
            </h1>
            <p className="page-subtitle mt-0 max-w-2xl">
              <BoldMessageText text={t("subtitle")} />
            </p>
          </div>
        </div>
      </header>

      {isLoading && !data ? (
        <AchievementsSkeleton />
      ) : isError ? (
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
      ) : data ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <AchievementCategoryTabs
              value={category}
              onChange={setCategory}
              items={data.items}
            />
            <div className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-950 dark:text-amber-100">
              <Star className="size-4" aria-hidden />
              {
                <BoldMessageText
                  text={t("summaryCount", {
                    completed: data.summary.completed,
                    total: data.summary.total,
                  })}
                />
              }
            </div>
          </div>

          <AchievementGrid items={sortedItems} onOpen={openItem} />

          <AchievementDetailDialog
            item={selected}
            open={dialogOpen}
            onOpenChange={setDialogOpen}
          />
        </>
      ) : null}
    </section>
  );
}

type AchievementGridProps = {
  items: AchievementItemPayload[];
  onOpen: (item: AchievementItemPayload) => void;
};

function AchievementGrid({ items, onOpen }: AchievementGridProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <ul className="m-0 grid auto-rows-fr list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.id}
          className={cn(
            "h-full min-h-0",
            item.id === LOGIN_STREAK_ACHIEVEMENT_ID &&
              "sm:col-span-2 xl:col-span-3",
          )}
        >
          <AchievementCard item={item} onOpen={onOpen} />
        </li>
      ))}
    </ul>
  );
}

function AchievementsSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full max-w-3xl rounded-2xl" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-44 w-full rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
