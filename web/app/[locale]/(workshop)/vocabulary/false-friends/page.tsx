export const instant = false;

import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DashboardStatsBar } from "@/components/features/dashboard/DashboardStatsBar";
import { FalseFriendsSectionSkeleton } from "@/components/features/vocabulary/skeletons/VocabularyLoadingSkeletons";
import { FalseFriendsSection } from "@/components/features/vocabulary/FalseFriendsSection";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Vocabulary" });

  return {
    title: t("falseFriendsDocumentTitle"),
  };
}

export default async function FalseFriendsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Vocabulary");

  return (
    <div className="page-shell page-shell--stats-first">
      <DashboardStatsBar />
      <Suspense
        fallback={<FalseFriendsSectionSkeleton label={t("statusLoading")} />}
      >
        <FalseFriendsSection />
      </Suspense>
    </div>
  );
}
