"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { useContinueActivityLabels } from "@/components/features/dashboard/ContinueActivityRows";
import { HomeSkillContinueRow } from "@/components/features/dashboard/HomeSkillContinueRow";
import { useContinueActivities } from "@/hooks/useContinueActivity";
import {
  buildHomeSkillContinueSlots,
  type HomeSkillContinueSkill,
} from "@/lib/homeSkillContinue";
import type { LevelSkillKey } from "@/lib/levelStatus";
import { progressSkillMetaByKey } from "@/lib/progressSkillMeta";
import { resolveContinueActivityDisplay } from "@/lib/resolveContinueActivity";
import { resolveLegacyWorkshopHref } from "@/lib/workshopSectionRoutes";
import { DashboardStatHeader } from "@/components/features/dashboard/DashboardStatHeader";
import { DashboardMetricInfoTooltip } from "@/components/features/dashboard/DashboardMetricInfoTooltip";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

function levelSkillKeyForContinue(
  skill: HomeSkillContinueSkill,
): LevelSkillKey {
  return skill === "topics" ? "grammar" : skill;
}

export function DashboardContinueHero({ className }: { className?: string }) {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const labels = useContinueActivityLabels();
  const storedActivities = useContinueActivities();
  const slots = useMemo(
    () => buildHomeSkillContinueSlots(storedActivities),
    [storedActivities],
  );

  return (
    <article
      className={cn(
        "workshop-card workshop-card--stat dashboard-text-title h-auto",
        className,
      )}
    >
      <DashboardStatHeader>
        <p className="workshop-card__label text-base">
          <Play className="size-5" aria-hidden />
          {<BoldMessageText text={t("homeContinueHeroTitle")} />}
          <DashboardMetricInfoTooltip description={t("homeContinueHeroInfo")} />
        </p>
      </DashboardStatHeader>

      <ul className="mt-2 grid grid-cols-1 gap-2 2xs:grid-cols-2 sm:gap-2.5">
        {slots.map(({ skill, activity }) => {
          const meta = progressSkillMetaByKey(levelSkillKeyForContinue(skill));
          if (!meta) {
            return null;
          }
          const skillLabel = tSkills(`${meta.key}.tr`);
          const title = activity
            ? resolveContinueActivityDisplay(activity, labels).title
            : t("homeContinueSkillNotStarted");
          const href = activity
            ? resolveLegacyWorkshopHref(activity.href)
            : meta.href;

          return (
            <HomeSkillContinueRow
              key={skill}
              href={href}
              title={title}
              skillLabel={skillLabel}
              Icon={meta.Icon}
              goLabel={t("quickContinueGo")}
              started={activity !== null}
              size="md"
            />
          );
        })}
      </ul>
    </article>
  );
}
