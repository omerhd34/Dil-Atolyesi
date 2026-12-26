"use client";

import { useTranslations } from "next-intl";
import { ArrowUpLeft, Layers } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { CombinedExercise } from "@/data/combinedExercises";
import { skillLevelPath } from "@/lib/cefrPaths";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type CombinedExerciseHeaderProps = {
  combined: CombinedExercise;
};

export function CombinedExerciseHeader({
  combined,
}: CombinedExerciseHeaderProps) {
  const t = useTranslations("Topic");

  return (
    <header className="space-y-4">
      <div className={workshopStickyToolbarRowClassName}>
        <ButtonLink
          href={skillLevelPath("/grammar", combined.level)}
          variant="outline"
          size="sm"
        >
          <ArrowUpLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("backToTopics")} />}
        </ButtonLink>
      </div>

      <div className="path-hero review-hero">
        <span className="path-hero__mark" aria-hidden>
          <Layers />
        </span>
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="path-hero__coin">{combined.level}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
                {<BoldMessageText text={t("combinedExerciseTitle")} />}
              </h1>
              <p className="review-hero__round">
                {
                  <BoldMessageText
                    text={t("combinedExerciseLabel", { index: combined.index })}
                  />
                }
              </p>
            </div>
            <ul
              className="review-hero__topics"
              aria-label={t("reviewTopicsAria")}
            >
              {combined.topics.map((topic) => (
                <li key={topic.id}>{topic.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
