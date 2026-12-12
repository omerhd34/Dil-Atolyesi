export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { PlacementTestSection } from "@/components/features/placement/PlacementTestSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Placement" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return { title: tMeta("pageTitle", { title: t("title") }) };
}

export default async function PlacementPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <PlacementTestSection />
    </WorkshopSectionShell>
  );
}
