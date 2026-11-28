"use client";

import { useTranslations } from "next-intl";
import { LevelStatusCard } from "@/components/features/dashboard/LevelStatusCard";
import { QuickContinueCard } from "@/components/features/dashboard/QuickContinueCard";
import { DashboardWordTimerCard } from "@/components/features/dashboard/DashboardWordTimerCard";

export function DashboardStatsBar() {
  const t = useTranslations("Dashboard");

  return (
    <section
      aria-label={t("statsAria")}
      className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]"
    >
      <QuickContinueCard className="h-auto" />
      <LevelStatusCard className="h-auto" />
      <DashboardWordTimerCard className="md:col-span-2 xl:col-span-1" />
    </section>
  );
}
