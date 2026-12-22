"use client";

import { useTranslations } from "next-intl";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { BookMarked } from "lucide-react";
import { KnownWordsByCategory } from "@/components/features/dashboard/KnownWordsByCategory";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { WordGroupsLoadingSkeleton } from "@/components/features/dashboard/WordGroupsLoadingSkeleton";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { KnownWordsAddPanel } from "@/components/features/vocabulary/KnownWordsAddPanel";
import { useMemo } from "react";

export function KnownWordsSection() {
  const t = useTranslations("Dashboard");
  const { data, isLoading, isError } = useKnownVocabularyWordsQuery();
  const knownWordIds = useMemo(
    () => new Set((data?.words ?? []).map((word) => word.id)),
    [data],
  );

  return (
    <section aria-labelledby="known-words-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <SectionPageHeading
          id="known-words-heading"
          title={t("knownWordsTitle")}
          titleEn={t("knownWordsTitleEn")}
          subtitle={t("knownWordsSubtitle")}
          icon={BookMarked}
          iconClassName="border-teal-500/30 bg-teal-500/12 text-teal-800 dark:text-teal-200"
        />
        {data ? (
          <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
            {
              <BoldMessageText
                text={t("knownWordsCount", { count: data.count })}
              />
            }
          </p>
        ) : null}
      </div>

      {data ? <KnownWordsAddPanel knownWordIds={knownWordIds} /> : null}

      {isLoading ? (
        <WordGroupsLoadingSkeleton label={t("knownWordsLoading")} />
      ) : null}

      {isError ? (
        <p className="text-sm text-destructive" role="alert">
          {<BoldMessageText text={t("knownWordsError")} />}
        </p>
      ) : null}

      {!isLoading && !isError && data && data.words.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-brand-300/80 px-4 py-8 text-center dark:border-brand-700">
          <p className="page-subtitle mt-0">
            {<BoldMessageText text={t("knownWordsEmpty")} />}
          </p>
        </div>
      ) : null}

      {data && data.words.length > 0 ? (
        <KnownWordsByCategory words={data.words} />
      ) : null}
    </section>
  );
}
