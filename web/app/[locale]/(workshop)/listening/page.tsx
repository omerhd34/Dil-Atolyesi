export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { ListeningSection } from "@/components/features/dashboard/ListeningSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: tSkills("listening.tr") }),
  };
}

export default async function ListeningHubPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <ListeningSection />
    </WorkshopSectionShell>
  );
}
