export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { SpeakingSection } from "@/components/features/dashboard/SpeakingSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const tSkills = await getTranslations({ locale, namespace: "Skills" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: tSkills("speaking.tr") }),
  };
}

export default async function SpeakingHubPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <SpeakingSection />
    </WorkshopSectionShell>
  );
}
