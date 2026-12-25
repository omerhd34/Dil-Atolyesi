"use client";

import { useTranslations } from "next-intl";
import { ArrowUpLeft, BookA } from "lucide-react";
import type { VocabularyLevel } from "@/data/vocabulary";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { SkillLevelBackLink } from "@/components/features/dashboard/SkillLevelPicker";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import {
  vocabularyCategoryParentPath,
  vocabularyCategoryPath,
} from "@/lib/vocabularyPaths";

type VocabularyCategoryHeaderProps = {
  title: string;
  titleEn?: string;
  index: number;
  wordCount: number;
  level?: VocabularyLevel;
  categoryId?: string;
  showBackToGroups?: boolean;
};

export function VocabularyCategoryHeader({
  title,
  titleEn,
  index,
  wordCount,
  level,
  categoryId,
  showBackToGroups = false,
}: VocabularyCategoryHeaderProps) {
  const t = useTranslations("Vocabulary");
  const secondaryTitle = getDistinctSecondaryTitle(title, titleEn);
  const details = t("categorySubtitleDetails", { index, count: wordCount });
  const subtitle = level ? t("categorySubtitle", { level, details }) : details;

  return (
    <SectionPageHeading
      id="vocabulary-category-heading"
      title={title}
      titleEn={secondaryTitle ?? undefined}
      subtitle={subtitle}
      icon={BookA}
      iconClassName="border-teal-500/30 bg-teal-500/12 text-teal-800 dark:text-teal-200"
      action={
        <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
          {showBackToGroups && categoryId ? (
            <ButtonLink
              href={vocabularyCategoryPath(categoryId)}
              variant="outline"
              size="sm"
              className="w-fit"
            >
              <ArrowUpLeft className="size-4" aria-hidden />
              {t("backToGroups")}
            </ButtonLink>
          ) : null}
          <SkillLevelBackLink
            href={
              categoryId
                ? vocabularyCategoryParentPath(categoryId)
                : "/vocabulary"
            }
            label={t("backToVocabulary")}
          />
        </div>
      }
    />
  );
}
