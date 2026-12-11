"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyCategoryHeaderProps = {
  title: string;
  titleEn?: string;
  index: number;
  wordCount: number;
};

export function VocabularyCategoryHeader({
  title,
  titleEn,
  index,
  wordCount,
}: VocabularyCategoryHeaderProps) {
  const t = useTranslations("Vocabulary");
  const secondaryTitle = getDistinctSecondaryTitle(title, titleEn);

  return (
    <header className="flex flex-col gap-4">
      <div className={workshopStickyToolbarRowClassName}>
        <ButtonLink href="/vocabulary" variant="outline" size="sm">
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("backToVocabulary")} />}
        </ButtonLink>

        <Badge variant="secondary" className="shrink-0">
          {<BoldMessageText text={t("categoryLabel", { index })} />}
        </Badge>
      </div>

      <div className="space-y-1">
        <h1 className="page-title">{title}</h1>
        {secondaryTitle ? (
          <p className="text-base font-medium tracking-wide text-brand-500 italic dark:text-brand-400">
            {secondaryTitle}
          </p>
        ) : null}
        <p className="page-subtitle mt-0">
          {<BoldMessageText text={t("wordCount", { count: wordCount })} />}
        </p>
      </div>
    </header>
  );
}
