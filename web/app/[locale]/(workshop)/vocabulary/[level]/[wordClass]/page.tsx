export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VocabularySection } from "@/components/features/dashboard/VocabularySection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import {
  VOCABULARY_LEVEL_ORDER,
  VOCABULARY_WORD_CLASS_ORDER,
} from "@/data/vocabulary";
import { redirect } from "@/i18n/navigation";
import {
  getOnlyVocabularyCategory,
  parseVocabularyLevelParam,
  parseVocabularyWordClassParam,
  vocabularyLevelPath,
} from "@/lib/vocabularyPaths";

type PageProps = {
  params: Promise<{ locale: string; level: string; wordClass: string }>;
};

export function generateStaticParams() {
  return VOCABULARY_LEVEL_ORDER.flatMap((level) =>
    VOCABULARY_WORD_CLASS_ORDER.map((wordClass) => ({ level, wordClass })),
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, wordClass, level } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const activeWordClass = parseVocabularyWordClassParam(wordClass);
  const activeLevel = parseVocabularyLevelParam(level);
  const title =
    activeWordClass && activeLevel
      ? `${t(`vocabularyWordClasses.${activeWordClass}.name`)} ${activeLevel}`
      : t("vocabularyTitle");

  return { title: tMeta("pageTitle", { title }) };
}

export default async function VocabularyLevelWordClassPage({
  params,
}: PageProps) {
  const { locale, wordClass, level } = await params;
  setRequestLocale(locale);
  const activeWordClass = parseVocabularyWordClassParam(wordClass);
  const activeLevel = parseVocabularyLevelParam(level);

  if (!activeWordClass || !activeLevel) {
    notFound();
  }

  if (
    activeWordClass !== wordClass ||
    activeLevel !== level ||
    getOnlyVocabularyCategory(activeLevel, activeWordClass)
  ) {
    redirect({
      href: vocabularyLevelPath(activeLevel, activeWordClass),
      locale,
    });
  }

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <VocabularySection
        activeWordClass={activeWordClass}
        activeLevel={activeLevel}
      />
    </WorkshopSectionShell>
  );
}
