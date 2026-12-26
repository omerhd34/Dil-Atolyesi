"use client";

import { useTranslations } from "next-intl";
import { Trophy } from "lucide-react";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";

export function RankingsHeader() {
  const tSkills = useTranslations("Skills");

  return (
    <header className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-200">
          <Trophy className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <h1
            id="rankings-heading"
            className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
          >
            <span>{<BoldMessageText text={tSkills("rankings.tr")} />}</span>
            {getDistinctSecondaryTitle(
              tSkills("rankings.tr"),
              tSkills("rankings.en"),
            ) ? (
              <EnglishTitleMark>
                {<BoldMessageText text={tSkills("rankings.en")} />}
              </EnglishTitleMark>
            ) : null}
          </h1>
        </div>
      </div>
    </header>
  );
}
