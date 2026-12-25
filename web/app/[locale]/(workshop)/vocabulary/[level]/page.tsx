export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VocabularySection } from "@/components/features/dashboard/VocabularySection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { VOCABULARY_LEVEL_ORDER } from "@/data/vocabulary";
import { redirect } from "@/i18n/navigation";
import {
  legacyVocabularyCategoryPath,
  parseVocabularyLevelParam,
  vocabularyLevelPath,
} from "@/lib/vocabularyPaths";

type PageProps = {
  params: Promise<{ locale: string; level: string }>;
  searchParams: Promise<{
    group?: string | string[];
    tab?: string | string[];
  }>;
};

export function generateStaticParams() {
  return VOCABULARY_LEVEL_ORDER.map((level) => ({ level }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, level } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const activeLevel = parseVocabularyLevelParam(level);
  const title = activeLevel
    ? `${t("vocabularyTitle")} ${activeLevel}`
    : t("vocabularyTitle");

  return { title: tMeta("pageTitle", { title }) };
}

export default async function VocabularyLevelPage({
  params,
  searchParams,
}: PageProps) {
  const { locale, level } = await params;
  setRequestLocale(locale);
  const activeLevel = parseVocabularyLevelParam(level);

  if (!activeLevel) {
    const legacyPath = legacyVocabularyCategoryPath(level, await searchParams);
    if (legacyPath) {
      redirect({ href: legacyPath, locale });
    }
    notFound();
  }

  if (activeLevel !== level) {
    redirect({ href: vocabularyLevelPath(activeLevel), locale });
  }

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <VocabularySection activeLevel={activeLevel} activeWordClass={null} />
    </WorkshopSectionShell>
  );
}
