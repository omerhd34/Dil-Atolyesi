"use client";

import { useTranslations } from "next-intl";
import {
  appNavTooltipKey,
  type AppNavLabelKey,
} from "@/components/layout/app/appNavLinks";
import {
  isNavSkillLabelKey,
  skillIdFromNavKey,
  skillLabelKey,
} from "@/lib/i18n/skillLabels";

export function useAppNavText() {
  const t = useTranslations("AppNav");
  const tSkills = useTranslations("Skills");

  function label(labelKey: AppNavLabelKey): string {
    if (isNavSkillLabelKey(labelKey)) {
      return tSkills(skillLabelKey(skillIdFromNavKey(labelKey), "tr"));
    }
    return t(labelKey);
  }

  function tooltip(labelKey: AppNavLabelKey): string {
    if (isNavSkillLabelKey(labelKey)) {
      return tSkills(skillLabelKey(skillIdFromNavKey(labelKey), "en"));
    }
    return t(appNavTooltipKey(labelKey));
  }

  return { t, label, tooltip };
}
