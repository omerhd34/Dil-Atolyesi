export const instant = false;

import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DashboardStatsBar } from "@/components/features/dashboard/DashboardStatsBar";
import { VerbsSectionSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import { VerbsSection } from "@/components/features/vocabulary/VerbsSection";

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab?: string | string[] }>;
};

export async function generateMetadata({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  const tab = Array.isArray(resolvedSearch.tab)
    ? resolvedSearch.tab[0]
    : resolvedSearch.tab;
  const t = await getTranslations({ locale, namespace: "Vocabulary" });

  return {
    title:
      tab === "exercises"
        ? t("verbsExercisesDocumentTitle")
        : t("verbsDocumentTitle"),
  };
}

export default async function VerbsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Vocabulary");

  return (
    <div className="page-shell page-shell--stats-first">
      <DashboardStatsBar />
      <Suspense fallback={<VerbsSectionSkeleton label={t("statusLoading")} />}>
        <VerbsSection />
      </Suspense>
    </div>
  );
}
