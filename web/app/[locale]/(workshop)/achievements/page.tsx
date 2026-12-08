export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { AchievementsSection } from "@/components/features/achievements/AchievementsSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Achievements" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t("title") }),
  };
}

export default async function AchievementsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <AchievementsSection />
    </WorkshopSectionShell>
  );
}
