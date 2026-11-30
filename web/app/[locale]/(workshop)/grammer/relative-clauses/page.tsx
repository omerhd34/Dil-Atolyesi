export const instant = false;

import { setRequestLocale } from "next-intl/server";
import { GrammarHubSection } from "@/components/features/grammar/GrammarHubSection";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { grammarHubMetadata } from "@/lib/grammar/grammarHubMetadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  return grammarHubMetadata("relativeClauses", locale);
}

export default async function GrammarRelativeClausesHubPage({
  params,
}: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <WorkshopSectionShell>
      <GrammarHubSection hub="relativeClauses" />
    </WorkshopSectionShell>
  );
}
