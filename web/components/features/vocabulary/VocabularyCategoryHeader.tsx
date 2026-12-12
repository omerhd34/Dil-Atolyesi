"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft, BookOpen } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { VocabularyLevel } from "@/data/vocabulary";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { getCefrLevelBadgeClass } from "@/lib/topicAccess";
import { vocabularyLevelPath } from "@/lib/vocabularyPaths";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type VocabularyCategoryHeaderProps = {
  title: string;
  titleEn?: string;
  index: number;
  wordCount: number;
  level?: VocabularyLevel;
};

export function VocabularyCategoryHeader({
  title,
  titleEn,
  index,
  wordCount,
  level,
}: VocabularyCategoryHeaderProps) {
  const t = useTranslations("Vocabulary");
  const secondaryTitle = getDistinctSecondaryTitle(title, titleEn);

  return (
    <header className="flex flex-col gap-4">
      <div className={workshopStickyToolbarRowClassName}>
        <ButtonLink
          href={level ? vocabularyLevelPath(level) : "/vocabulary"}
          variant="outline"
          size="sm"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("backToVocabulary")} />}
        </ButtonLink>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {level ? (
          <p
            className={cn(
              "inline-flex w-fit rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide uppercase",
              getCefrLevelBadgeClass(level),
            )}
          >
            {level}
          </p>
        ) : null}
        <p className="inline-flex w-fit rounded-md bg-zinc-500/15 px-2 py-1 text-[11px] font-semibold tracking-wide text-zinc-700 uppercase dark:bg-zinc-400/15 dark:text-zinc-300">
          {<BoldMessageText text={t("categoryLabel", { index })} />}
        </p>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between gap-3">
          <h1 className="page-title min-w-0">{title}</h1>
          <p
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 whitespace-nowrap",
              "border-brand-500/30 bg-brand-500/10 text-sm font-medium text-brand-800 shadow-sm",
              "dark:border-brand-300/25 dark:bg-brand-400/10 dark:text-brand-100",
            )}
          >
            <BookOpen
              className="size-3.5 shrink-0 text-brand-600 dark:text-brand-300"
              aria-hidden
            />
            {
              <BoldMessageText
                text={t("wordCount", { count: wordCount })}
                emphasisClassName="font-display text-[0.95rem] font-semibold tabular-nums text-brand-950 dark:text-brand-50"
              />
            }
          </p>
        </div>
        {secondaryTitle ? (
          <p className="text-base font-medium tracking-wide text-brand-500 italic dark:text-brand-400">
            {secondaryTitle}
          </p>
        ) : null}
      </div>
    </header>
  );
}
