export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { DashboardHome } from "@/components/features/dashboard/DashboardHome";
import { vocabularyCategories } from "@/data/vocabulary";

const VOCABULARY_WORD_TOTAL = vocabularyCategories.reduce(
  (sum, category) => sum + category.words.length,
  0,
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Dashboard" });
  const tMeta = await getTranslations({ locale, namespace: "Meta" });

  return {
    title: tMeta("pageTitle", { title: t("title") }),
  };
}

export default async function WorkshopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DashboardHome vocabularyWordTotal={VOCABULARY_WORD_TOTAL} />;
}
