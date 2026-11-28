export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GrammarTenseHubView } from "@/components/features/grammar/GrammarTenseHubView";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { ENGLISH_TENSES, getTenseBySlug } from "@/data/grammar/englishTenses";

type PageProps = {
  params: Promise<{ locale: string; tenseSlug: string }>;
};

export function generateStaticParams() {
  return ENGLISH_TENSES.map((tense) => ({ tenseSlug: tense.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, tenseSlug } = await params;
  const tense = getTenseBySlug(tenseSlug);
  if (!tense) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "GrammarTenses" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const title = t(tense.titleKey);

  return {
    title: tMeta("pageTitle", { title }),
  };
}

export default async function GrammerTensePage({ params }: PageProps) {
  const { locale, tenseSlug } = await params;
  setRequestLocale(locale);

  const tense = getTenseBySlug(tenseSlug);
  if (!tense) {
    notFound();
  }

  return (
    <WorkshopSectionShell>
      <GrammarTenseHubView tense={tense} />
    </WorkshopSectionShell>
  );
}
