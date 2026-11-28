"use client";

import { useTranslations } from "next-intl";
import { DashboardWelcomeHeader } from "@/components/features/dashboard/DashboardWelcomeHeader";
import { DashboardQuickActionChips } from "@/components/features/dashboard/DashboardQuickActionChips";
import { DashboardHomeKpiStrip } from "@/components/features/dashboard/DashboardHomeKpiStrip";
import { DashboardContinueHero } from "@/components/features/dashboard/DashboardContinueHero";
import { LevelStatusCard } from "@/components/features/dashboard/LevelStatusCard";
import { DashboardWordTimerCard } from "@/components/features/dashboard/DashboardWordTimerCard";
import { ProgressFocusCard } from "@/components/features/dashboard/progress/ProgressFocusCard";
import { WorkshopLegacyHashRedirect } from "@/components/features/dashboard/WorkshopLegacyHashRedirect";

export function DashboardHome() {
  const t = useTranslations("Dashboard");

  return (
    <div className="page-shell dashboard-home space-y-5 sm:space-y-6">
      <WorkshopLegacyHashRedirect />

      <DashboardWelcomeHeader />
      <DashboardQuickActionChips />
      <DashboardHomeKpiStrip />

      <section
        aria-label={t("homeMainAria")}
        className="grid items-stretch gap-3 lg:grid-cols-12"
      >
        <DashboardContinueHero className="lg:col-span-7" />
        <div className="flex flex-col gap-3 lg:col-span-5">
          <LevelStatusCard className="h-auto flex-1" showSkillBreakdown />
          <DashboardWordTimerCard />
        </div>
      </section>

      <section aria-label={t("progressFocusTitle")}>
        <ProgressFocusCard />
      </section>
    </div>
  );
}