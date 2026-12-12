"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import type { WritingLevel } from "@/data/writings/types";
import { WritingSectionPassStatus } from "@/components/features/writing/WritingSectionPassStatus";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SpeakEnglishTitleButton } from "@/components/ui/SpeakEnglishTitleButton";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { getCefrLevelBadgeClass } from "@/lib/topicAccess";
import { cn } from "@/lib/utils";
import { skillLevelPath } from "@/lib/cefrPaths";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type WritingPageHeaderProps = {
  title: string;
  titleEn: string;
  level: WritingLevel;
  index: number;
  sectionId: string;
};

export function WritingPageHeader({
  title,
  titleEn,
  level,
  index,
  sectionId,
}: WritingPageHeaderProps) {
  const t = useTranslations("Writing");
  const englishTitle = getDistinctSecondaryTitle(title, titleEn);

  return (
    <header className="space-y-4">
      <div className={workshopStickyToolbarRowClassName}>
        <ButtonLink
          href={skillLevelPath("/writing", level)}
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

      <div className="space-y-2">
        <div className="space-y-1">
          <h1 className="page-title">{title}</h1>
          {englishTitle ? (
            <div className="flex min-w-0 items-center gap-0.5">
              <p className="min-w-0 text-base font-medium tracking-wide text-brand-500 italic dark:text-brand-400">
                {englishTitle}
              </p>
              <SpeakEnglishTitleButton text={englishTitle} />
            </div>
          ) : null}
        </div>
        <WritingSectionPassStatus sectionId={sectionId} />
      </div>
    </header>
  );
}
