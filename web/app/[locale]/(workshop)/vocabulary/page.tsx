export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { VocabularySection } from "@/components/features/dashboard/VocabularySection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { redirect } from "@/i18n/navigation";
import {
  parseVocabularyLevelParam,
  parseVocabularyWordClassParam,
  vocabularyLevelPath,
  vocabularyWordClassPath,
} from "@/lib/vocabularyPaths";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    level?: string | string[];
    class?: string | string[];
  }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t("vocabularyTitle") }),
  };
}

export default async function VocabularyHubPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  setRequestLocale(locale);
  const legacyWordClass = parseVocabularyWordClassParam(resolvedSearch.class);

  if (legacyWordClass) {
    const legacyLevel = parseVocabularyLevelParam(resolvedSearch.level);
    redirect({
      href: legacyLevel
        ? vocabularyLevelPath(legacyLevel, legacyWordClass)
        : vocabularyWordClassPath(legacyWordClass),
      locale,
    });
  }

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <VocabularySection activeWordClass={null} activeLevel={null} />
    </WorkshopSectionShell>
  );
}
