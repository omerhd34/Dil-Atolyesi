import type { LucideIcon } from "lucide-react";
import { SpellCheck2 } from "lucide-react";
import {
  appNavLinks,
  type AppNavLabelKey,
} from "@/components/layout/app/appNavLinks";
import type { GameSkillCategory } from "@/data/games/catalog";

const GAME_SKILL_CATEGORY_NAV_LABEL: Record<GameSkillCategory, AppNavLabelKey> =
  {
    grammar: "topics",
    vocabulary: "vocabulary",
    reading: "reading",
    listening: "listening",
    writing: "writing",
    speaking: "speaking",
  };

export function iconForGameSkillCategory(
  category: GameSkillCategory,
): LucideIcon {
  const labelKey = GAME_SKILL_CATEGORY_NAV_LABEL[category];
  return (
    appNavLinks.find((item) => item.labelKey === labelKey)?.Icon ?? SpellCheck2
  );
}
