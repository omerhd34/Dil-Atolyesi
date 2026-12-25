"use client";

import { useTranslations } from "next-intl";
import { DashboardWelcomeHeader } from "@/components/features/dashboard/DashboardWelcomeHeader";
import { DashboardHomeKpiStrip } from "@/components/features/dashboard/DashboardHomeKpiStrip";
import { DashboardContinueHero } from "@/components/features/dashboard/DashboardContinueHero";
import { ProgressHeroCard } from "@/components/features/dashboard/progress/ProgressHeroCard";
import { ProgressSkillGrid } from "@/components/features/dashboard/progress/ProgressSkillGrid";
import { ProgressFocusCard } from "@/components/features/dashboard/progress/ProgressFocusCard";
import { MyPointsSection } from "@/components/features/dashboard/MyPointsSection";
import { WorkshopLegacyHashRedirect } from "@/components/features/dashboard/WorkshopLegacyHashRedirect";
import { MyNrgSection } from "@/components/features/dashboard/MyNrgSection";

type DashboardHomeProps = {
  vocabularyWordTotal: number;
};

export function DashboardHome({ vocabularyWordTotal }: DashboardHomeProps) {
  const t = useTranslations("Dashboard");

  return (
    <div className="page-shell dashboard-home space-y-5 sm:space-y-6">
      <WorkshopLegacyHashRedirect />

      <DashboardWelcomeHeader />
      <DashboardHomeKpiStrip vocabularyWordTotal={vocabularyWordTotal} />

      <section
        aria-label={t("homeMainAria")}
        className="grid items-stretch gap-3 lg:grid-cols-12"
      >
        <DashboardContinueHero className="lg:col-span-7" />
        <ProgressFocusCard className="lg:col-span-5" />
      </section>

      <ProgressHeroCard />
      <ProgressSkillGrid />
      <MyPointsSection />
      <MyNrgSection />
    </div>
  );
}
