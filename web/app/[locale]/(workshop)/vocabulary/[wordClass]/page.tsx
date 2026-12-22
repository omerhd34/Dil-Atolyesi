export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VocabularySection } from "@/components/features/dashboard/VocabularySection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { VOCABULARY_WORD_CLASS_ORDER } from "@/data/vocabulary";
import { redirect } from "@/i18n/navigation";
import {
  legacyVocabularyCategoryPath,
  parseVocabularyWordClassParam,
  vocabularyWordClassPath,
} from "@/lib/vocabularyPaths";

type PageProps = {
  params: Promise<{ locale: string; wordClass: string }>;
  searchParams: Promise<{
    group?: string | string[];
    tab?: string | string[];
  }>;
};

export function generateStaticParams() {
  return VOCABULARY_WORD_CLASS_ORDER.map((wordClass) => ({ wordClass }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, wordClass } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const activeWordClass = parseVocabularyWordClassParam(wordClass);
  const title = activeWordClass
    ? t(`vocabularyWordClasses.${activeWordClass}.name`)
    : t("vocabularyTitle");

  return { title: tMeta("pageTitle", { title }) };
}

export default async function VocabularyWordClassPage({
  params,
  searchParams,
}: PageProps) {
  const { locale, wordClass } = await params;
  setRequestLocale(locale);
  const activeWordClass = parseVocabularyWordClassParam(wordClass);

  if (!activeWordClass) {
    const legacyPath = legacyVocabularyCategoryPath(
      wordClass,
      await searchParams,
    );
    if (legacyPath) {
      redirect({ href: legacyPath, locale });
    }
    notFound();
  }

  if (activeWordClass !== wordClass) {
    redirect({ href: vocabularyWordClassPath(activeWordClass), locale });
  }

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <VocabularySection activeWordClass={activeWordClass} activeLevel={null} />
    </WorkshopSectionShell>
  );
}
