"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import type { WritingLevel } from "@/data/writings/types";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { getCefrLevelBadgeClass } from "@/lib/topicAccess";
import { cn } from "@/lib/utils";
import { skillSectionParentPath } from "@/lib/cefrPaths";
import { getWritingSectionsByLevel } from "@/lib/writingContent";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type WritingPageHeaderProps = {
  title: string;
  titleEn: string;
  level: WritingLevel;
  index: number;
};

export function WritingPageHeader({
  title,
  titleEn,
  level,
  index,
}: WritingPageHeaderProps) {
  const t = useTranslations("Writing");
  const englishTitle = getDistinctSecondaryTitle(title, titleEn);

  return (
    <header className="space-y-4">
      <div className={workshopStickyToolbarRowClassName}>
        <ButtonLink
          href={skillSectionParentPath(
            "/writing",
            level,
            getWritingSectionsByLevel(level).length,
          )}
          variant="outline"
          size="sm"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("backToWriting")} />}
        </ButtonLink>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <p
          className={cn(
            "inline-flex w-fit rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide uppercase",
            getCefrLevelBadgeClass(level),
          )}
        >
          {level}
        </p>
        <p className="inline-flex w-fit rounded-md bg-zinc-500/15 px-2 py-1 text-[11px] font-semibold tracking-wide text-zinc-700 uppercase dark:bg-zinc-400/15 dark:text-zinc-300">
          {<BoldMessageText text={t("sectionLabel", { index })} />}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <h1 className="page-title">{title}</h1>
        {englishTitle ? (
          <div className="flex min-w-0 items-center gap-0.5">
            <EnglishTitleMark>{englishTitle}</EnglishTitleMark>
            <SpeakEnglishTitleButton text={englishTitle} />
          </div>
        ) : null}
      </div>
    </header>
  );
}
