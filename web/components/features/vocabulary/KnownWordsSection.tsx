"use client";

import { useTranslations } from "next-intl";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { KnownWordsByCategory } from "@/components/features/dashboard/KnownWordsByCategory";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function KnownWordsSection() {
  const t = useTranslations("Dashboard");
  const { data, isLoading, isError } = useKnownVocabularyWordsQuery();

  return (
    <section aria-labelledby="known-words-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1
            id="known-words-heading"
            className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
          >
            <span>{<BoldMessageText text={t("knownWordsTitle")} />}</span>
            <EnglishTitleMark>
              {<BoldMessageText text={t("knownWordsTitleEn")} />}
            </EnglishTitleMark>
          </h1>
          <p className="page-subtitle">
            {<BoldMessageText text={t("knownWordsSubtitle")} />}
          </p>
        </div>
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

      {isLoading ? (
        <p className="page-subtitle mt-0">
          {<BoldMessageText text={t("knownWordsLoading")} />}
        </p>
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
