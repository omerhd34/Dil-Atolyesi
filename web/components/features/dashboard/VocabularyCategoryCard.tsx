"use client";

import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CardFooter } from "@/components/ui/Card";
import type { VocabularyCategory } from "@/data/vocabulary";
import { useVocabularySectionPercent } from "@/hooks/useVocabularySectionPercent";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
  DashboardItemCardHeader,
  dashboardItemTitleSecondary,
} from "@/components/features/dashboard/DashboardItemCardHeader";
import { DashboardProgressCard } from "@/components/features/dashboard/DashboardProgressCard";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { vocabularyCategoryPath } from "@/lib/vocabularyPaths";

type VocabularyCategoryCardProps = {
  category: VocabularyCategory;
  index: number;
  knownWordIds: ReadonlySet<string>;
  locked?: boolean;
};

export function VocabularyCategoryCard({
  category,
  index,
  knownWordIds,
  locked = false,
}: VocabularyCategoryCardProps) {
  const t = useTranslations("Dashboard");
  const titleEn = getDistinctSecondaryTitle(category.title, category.titleEn);
  const percent = useVocabularySectionPercent(category, knownWordIds);

  return (
    <div
      className={cn(
        "group relative h-full rounded-2xl",
        !locked &&
          "interaction-motion motion-safe:hover:[transform:translateY(-4px)] motion-safe:active:[transform:translateY(1px)] motion-safe:active:duration-[450ms]",
      )}
    >
      <DashboardProgressCard
        progress={percent}
        locked={locked}
        progressAriaLabel={t("vocabularyProgressAria", { progress: percent })}
      >
        {locked ? null : (
          <Link
            href={vocabularyCategoryPath(category.id)}
            aria-label={t("vocabularyOpenSectionAria", {
              title: category.title,
            })}
            className="absolute inset-0 z-[1] rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          />
        )}

        <DashboardItemCardHeader
          indexBadge={
            <Badge variant="secondary">
              {
                <BoldMessageText
                  text={t("vocabularyCategoryLabel", { index })}
                />
              }
            </Badge>
          }
          progressLabel={t("vocabularyProgress", { progress: percent })}
          locked={locked}
          title={category.title}
          titleSecondary={
            titleEn ? (
              <div className="relative z-[2] w-fit">
                {dashboardItemTitleSecondary(titleEn)}
              </div>
            ) : null
          }
        />

        <CardFooter className="mt-auto flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-brand-800 dark:text-brand-200">
            {t("vocabularyLevelWordCount", { count: category.words.length })}
          </p>
          {locked ? null : (
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 dark:text-sky-300">
              {t("vocabularyOpenSection")}
              <ChevronRight
                className="interaction-motion size-4 motion-safe:group-hover:[transform:translateX(3px)]"
                aria-hidden
              />
            </span>
          )}
        </CardFooter>
      </DashboardProgressCard>
    </div>
  );
}
