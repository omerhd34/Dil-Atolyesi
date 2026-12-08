export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { RankingsSection } from "@/components/features/rankings/RankingsSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t("skillRankingsTitle") }),
  };
}

export default async function RankingsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <RankingsSection />
    </WorkshopSectionShell>
  );
}
