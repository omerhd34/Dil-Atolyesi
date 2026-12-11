export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { GrammarTensesSection } from "@/components/features/grammar/GrammarTensesSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GrammarTenses" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t("title") }),
  };
}

export default async function GrammarTimesMapPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell showStatsBar={false}>
      <GrammarTensesSection />
    </WorkshopSectionShell>
  );
}
