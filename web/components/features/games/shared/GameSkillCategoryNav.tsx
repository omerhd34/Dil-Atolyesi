"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import {
  gameSkillCategoryOrder,
  getGameCatalogBySkillCategory,
  type GameSkillCategory,
} from "@/data/games/catalog";
import { iconForGameSkillCategory } from "@/lib/gameSkillCategoryNav";
import { FILTER_CHIP_BUTTON_CLASS } from "@/lib/topicAccess";
import { cn } from "@/lib/utils";

const visibleCategories = gameSkillCategoryOrder.filter(
  (category) => getGameCatalogBySkillCategory(category).length > 0,
);

function scrollToCategory(category: GameSkillCategory) {
  const target = document.getElementById(`games-category-${category}`);
  if (!target) {
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "instant" : "smooth",
    block: "start",
  });
}

export function GameSkillCategoryNav() {
  const tGames = useTranslations("Games");
  const tSkills = useTranslations("Skills");

  return (
    <nav aria-label={tGames("skillCategoryNavAria")}>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {visibleCategories.map((category) => {
          const label = tSkills(`${category}.tr`);
          const Icon = iconForGameSkillCategory(category);

          return (
            <li key={category}>
              <Button
                type="button"
                variant="unstyled"
                data-btn-motion="off"
                className={cn(
                  FILTER_CHIP_BUTTON_CLASS,
                  "border-border/80 bg-(--glass-2)/50 text-foreground hover:border-sky-500/45 hover:bg-sky-500/10 hover:text-sky-800 dark:hover:text-sky-100",
                )}
                onClick={() => scrollToCategory(category)}
              >
                <Icon
                  className="size-3.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden
                />
                {label}
              </Button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
