export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { ReadingSection } from "@/components/features/dashboard/ReadingSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { redirect } from "@/i18n/navigation";
import { parseCefrLevelParam } from "@/lib/cefrPaths";
import { getReadingSectionsByLevel } from "@/lib/readingContent";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ level?: string | string[] }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: tSkills("reading.tr") }),
  };
}

export default async function ReadingHubPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  setRequestLocale(locale);
  const activeLevel = parseCefrLevelParam(resolvedSearch.level);
  const sections = activeLevel ? getReadingSectionsByLevel(activeLevel) : [];

  if (sections.length === 1) {
    redirect({ href: `/reading/${sections[0].id}`, locale });
  }

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <ReadingSection activeLevel={activeLevel} />
    </WorkshopSectionShell>
  );
}
