"use client";

import { useTranslations } from "next-intl";
import { BookOpen, Lock, PencilLine } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CardFooter } from "@/components/ui/Card";
import type { VocabularyCategory } from "@/data/vocabulary";
import { useVocabularySectionPercent } from "@/hooks/useVocabularySectionPercent";
import { useVocabularyWordsTimeDone } from "@/hooks/useVocabularyWordsTimeDone";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { EnglishUiHint } from "@/components/ui/EnglishUiHint";
import {
  DashboardItemCardHeader,
  dashboardItemTitleSecondary,
} from "@/components/features/dashboard/DashboardItemCardHeader";
import {
  DashboardProgressCard,
  dashboardItemCardFooterClass,
} from "@/components/features/dashboard/DashboardProgressCard";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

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
  const exercisesLocked = useVocabularyWordsTimeDone(category.id) === false;

  return (
    <DashboardProgressCard
      progress={percent}
      locked={locked}
      progressAriaLabel={t("vocabularyProgressAria", { progress: percent })}
    >
      <DashboardItemCardHeader
        indexBadge={
          <Badge variant="secondary">
            {<BoldMessageText text={t("vocabularyCategoryLabel", { index })} />}
          </Badge>
        }
        progressLabel={t("vocabularyProgress", { progress: percent })}
        locked={locked}
        title={category.title}
        titleSecondary={titleEn ? dashboardItemTitleSecondary(titleEn) : null}
      />

      <CardFooter className={dashboardItemCardFooterClass(2)}>
        {locked ? (
          <>
            <EnglishUiHint
              hint={t("vocabularyOpenCategoryHint")}
              wrapperClassName="w-full"
            >
              <Button type="button" variant="outline" size="sm" disabled>
                <BookOpen className="text-current" aria-hidden />
                {<BoldMessageText text={t("vocabularyOpenCategory")} />}
              </Button>
            </EnglishUiHint>
            <EnglishUiHint
              hint={t("vocabularyOpenExercisesHint")}
              wrapperClassName="w-full"
            >
              <Button type="button" variant="outline" size="sm" disabled>
                <PencilLine className="text-current" aria-hidden />
                {<BoldMessageText text={t("vocabularyOpenExercises")} />}
              </Button>
            </EnglishUiHint>
          </>
        ) : (
          <>
            <EnglishUiHint
              hint={t("vocabularyOpenCategoryHint")}
              wrapperClassName="w-full"
            >
              <ButtonLink
                href={`/vocabulary/${category.id}`}
                variant="outline"
                size="sm"
              >
                <BookOpen className="text-current" aria-hidden />
                {<BoldMessageText text={t("vocabularyOpenCategory")} />}
              </ButtonLink>
            </EnglishUiHint>
            <EnglishUiHint
              hint={t("vocabularyOpenExercisesHint")}
              wrapperClassName="w-full"
            >
              {exercisesLocked ? (
                <Button type="button" variant="outline" size="sm" disabled>
                  <Lock className="text-current" aria-hidden />
                  {<BoldMessageText text={t("vocabularyOpenExercises")} />}
                </Button>
              ) : (
                <ButtonLink
                  href={`/vocabulary/${category.id}?tab=exercises`}
                  variant="outline"
                  size="sm"
                >
                  <PencilLine className="text-current" aria-hidden />
                  {<BoldMessageText text={t("vocabularyOpenExercises")} />}
                </ButtonLink>
              )}
            </EnglishUiHint>
          </>
        )}
      </CardFooter>
    </DashboardProgressCard>
  );
}
