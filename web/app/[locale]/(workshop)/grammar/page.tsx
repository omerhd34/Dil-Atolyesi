export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { TopicsSection } from "@/components/features/dashboard/TopicsSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { parseCefrLevelParam } from "@/lib/cefrPaths";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ level?: string | string[] }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: tSkills("grammar.tr") }),
  };
}

export default async function GrammarHubPage({
  params,
  searchParams,
}: PageProps) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <TopicsSection activeLevel={parseCefrLevelParam(resolvedSearch.level)} />
    </WorkshopSectionShell>
  );
}
