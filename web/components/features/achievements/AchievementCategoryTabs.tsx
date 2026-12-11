"use client";

import { useTranslations } from "next-intl";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Clock,
  Flame,
  Gamepad2,
  Languages,
  Trophy,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { CATEGORY_CHIP_ACTIVE } from "@/components/features/achievements/achievementCategoryStyles";
import { Button } from "@/components/ui/Button";
import {
  ACHIEVEMENT_CATEGORY_IDS,
  type AchievementCategoryId,
} from "@/lib/achievements/constants";
import type { AchievementItemPayload } from "@/lib/achievements/types";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<AchievementCategoryId, LucideIcon> = {
  learning: BookOpen,
  tenses: Clock,
  vocabulary: Languages,
  games: Gamepad2,
  streak: Flame,
  energy: Zap,
  economy: ShoppingBag,
  competition: Trophy,
};

type AchievementCategoryTabsProps = {
  value: AchievementCategoryId;
  onChange: (category: AchievementCategoryId) => void;
  items: AchievementItemPayload[];
};

function categoryCountLabel(
  category: AchievementCategoryId,
  items: AchievementItemPayload[],
): string {
  const scoped = items.filter((item) => item.category === category);
  const completed = scoped.filter((item) => item.completed).length;
  return `${completed}/${scoped.length}`;
}

export function AchievementCategoryTabs({
  value,
  onChange,
  items,
}: AchievementCategoryTabsProps) {
  const t = useTranslations("Achievements");
  const tSkills = useTranslations("Skills");

  return (
    <div
      role="tablist"
      aria-label={t("categoryNavAria")}
      className="flex flex-wrap gap-2"
    >
      {ACHIEVEMENT_CATEGORY_IDS.map((category) => {
        const active = category === value;
        const Icon = CATEGORY_ICONS[category];
        const accent = CATEGORY_CHIP_ACTIVE[category];

        return (
          <Button
            key={category}
            type="button"
            size="sm"
            variant="ghost"
            role="tab"
            aria-selected={active}
            data-btn-motion="off"
            onClick={() => onChange(category)}
            className={cn(
              "h-9 rounded-xl border px-3 text-sm font-semibold shadow-none",
              active
                ? cn("font-bold", accent)
                : "border-transparent bg-(--glass-2)/35 text-muted-foreground hover:bg-(--glass-2)/55 hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden />
            <span>
              {category === "games"
                ? tSkills("games.tr")
                : t(`categories.${category}`)}
            </span>
            <span className="text-xs font-medium opacity-80">
              {categoryCountLabel(category, items)}
            </span>
          </Button>
        );
      })}
    </div>
  );
}
