"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { useContinueActivityLabels } from "@/components/features/dashboard/ContinueActivityRows";
import { HomeSkillContinueRow } from "@/components/features/dashboard/HomeSkillContinueRow";
import { useContinueActivities } from "@/hooks/useContinueActivity";
import { buildHomeSkillContinueSlots } from "@/lib/homeSkillContinue";
import type { ContinueActivitySkill } from "@/lib/continueActivityStorage";
import type { LevelSkillKey } from "@/lib/levelStatus";
import { progressSkillMetaByKey } from "@/lib/progressSkillMeta";
import { resolveContinueActivityDisplay } from "@/lib/resolveContinueActivity";
import { resolveLegacyWorkshopHref } from "@/lib/workshopSectionRoutes";
import { cn } from "@/lib/utils";

function levelSkillKeyForContinue(skill: ContinueActivitySkill): LevelSkillKey {
  return skill === "topics" ? "grammar" : skill;
}

export function DashboardContinueHero({ className }: { className?: string }) {
  const t = useTranslations("Dashboard");
  const tNav = useTranslations("AppNav");
  const labels = useContinueActivityLabels();
  const storedActivities = useContinueActivities();
  const slots = useMemo(
    () => buildHomeSkillContinueSlots(storedActivities),
    [storedActivities],
  );

  return (
    <article
      className={cn(
        "workshop-card workshop-card--stat dashboard-text-title flex h-full flex-col p-4 sm:p-5",
        className,
      )}
    >
      <p className="workshop-card__label text-sm">
        <Play className="size-4" aria-hidden />
        {t("homeContinueHeroTitle")}
      </p>

      <ul className="mt-2 flex min-h-0 flex-1 flex-col gap-2 sm:gap-2.5">
        {slots.map(({ skill, activity }) => {
          const meta = progressSkillMetaByKey(levelSkillKeyForContinue(skill));
          if (!meta) {
            return null;
          }
          const skillLabel = tNav(meta.navKey);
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
