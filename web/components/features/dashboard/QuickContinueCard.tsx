"use client";

import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { DashboardStatHeader } from "@/components/features/dashboard/DashboardStatHeader";
import {
  ContinueActivityRow,
  useContinueActivityLabels,
} from "@/components/features/dashboard/ContinueActivityRows";
import { useContinueActivities } from "@/hooks/useContinueActivity";
import { quickContinueActivitiesForDisplay } from "@/lib/quickContinueActivities";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type QuickContinueCardProps = {
  className?: string;
};

export function QuickContinueCard({ className }: QuickContinueCardProps = {}) {
  const t = useTranslations("Dashboard");
  const labels = useContinueActivityLabels();
  const storedActivities = useContinueActivities();
  const activities = quickContinueActivitiesForDisplay(storedActivities);

  return (
    <article className={cn("workshop-card workshop-card--stat", className)}>
      <DashboardStatHeader>
        <p className="workshop-card__label text-base">
          <Play className="size-5" aria-hidden />
          {<BoldMessageText text={t("quickContinue")} />}
          <DashboardMetricInfoTooltip description={t("quickContinueInfo")} />
        </p>
      </DashboardStatHeader>

      <ul className="mt-2 flex flex-1 flex-col justify-start gap-0.5">
        {activities.map((activity, index) => (
          <ContinueActivityRow
            key={`${activity.kind}:${activity.href}:${activity.skill ?? index}`}
            activity={activity}
            goLabel={t("quickContinueGo")}
            labels={labels}
          />
        ))}
      </ul>
    </article>
  );
}
