export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { WritingSection } from "@/components/features/dashboard/WritingSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { redirect } from "@/i18n/navigation";
import { parseCefrLevelParam } from "@/lib/cefrPaths";
import { getWritingSectionsByLevel } from "@/lib/writingContent";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ level?: string | string[] }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: tSkills("writing.tr") }),
  };
}

export default async function WritingHubPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  setRequestLocale(locale);
  const activeLevel = parseCefrLevelParam(resolvedSearch.level);
  const sections = activeLevel ? getWritingSectionsByLevel(activeLevel) : [];

  if (sections.length === 1) {
    redirect({ href: `/writing/${sections[0].id}`, locale });
  }

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <WritingSection activeLevel={activeLevel} />
    </WorkshopSectionShell>
  );
}
