"use client";

import { useTranslations } from "next-intl";
import { ArrowUpLeft, BookA } from "lucide-react";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { SkillLevelBackLink } from "@/components/features/dashboard/SkillLevelLinks";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import {
  isOnlyVocabularyCategory,
  vocabularyCategoryParentPath,
  vocabularyCategoryPath,
} from "@/lib/vocabularyPaths";

type VocabularyCategoryHeaderProps = {
  title: string;
  titleEn?: string;
  categoryId?: string;
  showBackToGroups?: boolean;
};

export function VocabularyCategoryHeader({
  title,
  titleEn,
  categoryId,
  showBackToGroups = false,
}: VocabularyCategoryHeaderProps) {
  const t = useTranslations("Vocabulary");
  const secondaryTitle = getDistinctSecondaryTitle(title, titleEn);
  const isOnly = categoryId ? isOnlyVocabularyCategory(categoryId) : false;

  return (
    <SectionPageHeading
      id="vocabulary-category-heading"
      title={title}
      titleEn={secondaryTitle ?? undefined}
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
            label={t(isOnly ? "backToWordClasses" : "backToVocabulary")}
          />
        </div>
      }
    />
  );
}
