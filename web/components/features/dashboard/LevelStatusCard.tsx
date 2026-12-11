"use client";

import { useTranslations } from "next-intl";
import { GraduationCap } from "lucide-react";
import { useLevelStatus } from "@/hooks/useLevelStatus";
import { getCefrLevelBadgeClass } from "@/lib/topicAccess";
import { DashboardStatHeader } from "@/components/features/dashboard/DashboardStatHeader";
import { DashboardStatProgressBar } from "@/components/features/dashboard/DashboardStatProgressBar";
import { LevelStatusSkillBreakdown } from "@/components/features/dashboard/LevelStatusSkillBreakdown";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type LevelStatusCardProps = {
  className?: string;
  showSkillBreakdown?: boolean;
};

export function LevelStatusCard({
  className,
  showSkillBreakdown = false,
}: LevelStatusCardProps = {}) {
  const t = useTranslations("Dashboard");
  const { level, percent, complete, skills } = useLevelStatus();

  return (
    <article className={cn("workshop-card workshop-card--stat", className)}>
      <DashboardStatHeader
        trailing={
          <span
            className={cn(
              "inline-flex items-center rounded-lg px-2.5 py-1 text-sm font-semibold",
              getCefrLevelBadgeClass(level),
            )}
          >
            {level}
          </span>
        }
      >
        <p className="workshop-card__label text-base">
          <GraduationCap className="size-5" aria-hidden />
          {<BoldMessageText text={t("levelStatus")} />}
          <DashboardMetricInfoTooltip description={t("levelStatusInfo")} />
        </p>
      </DashboardStatHeader>

      <DashboardStatProgressBar
        value={percent}
        max={100}
        inlinePercent
        ariaLabel={t("levelStatusProgressAria", { level, percent })}
      />

      <p className="dashboard-text-dim mt-2 text-xs font-medium">
        {complete
          ? t("levelStatusComplete", { level })
          : showSkillBreakdown
            ? t("levelStatusHint")
            : t("levelStatusOverviewHint")}
      </p>

      {showSkillBreakdown ? (
        <LevelStatusSkillBreakdown skills={skills} />
      ) : null}
    </article>
  );
}
