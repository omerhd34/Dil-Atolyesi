"use client";

import { useTranslations } from "next-intl";
import { GameHubCard } from "@/components/features/games/shared/GameHubCard";
import { GameSkillCategoryNav } from "@/components/features/games/shared/GameSkillCategoryNav";
import { getGameCatalogSkillGroups } from "@/data/games/catalog";
import { iconForGameSkillCategory } from "@/lib/gameSkillCategoryNav";

export function GamesSection() {
  const t = useTranslations("Dashboard");
  const tGames = useTranslations("Games");
  const skillGroups = getGameCatalogSkillGroups();

  return (
    <section id="games" aria-labelledby="games-heading" className="space-y-8">
      <div className="space-y-4">
        <h1 id="games-heading" className="page-title">
          {t("skillGamesTitle")}
        </h1>
        <p className="page-subtitle mt-0 max-w-none">
          {tGames("dashboardSubtitle")}
        </p>
        <GameSkillCategoryNav />
      </div>

      <div className="space-y-10">
        {skillGroups.map((group) => {
          const categoryLabel = tGames(`categories.${group.category}`);
          const CategoryIcon = iconForGameSkillCategory(group.category);

          return (
            <section
              key={group.category}
              aria-labelledby={`games-category-${group.category}`}
              className="space-y-4"
            >
              <h2
                id={`games-category-${group.category}`}
                className="section-title scroll-mt-24 inline-flex items-center gap-2.5"
              >
                <span
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-(--glass-2) text-sky-700 shadow-[inset_0_0_0_1px_var(--glass-line)] dark:text-sky-300"
                  aria-hidden
                >
                  <CategoryIcon className="size-4" strokeWidth={1.75} />
                </span>
                {categoryLabel}
              </h2>
              <ul
                className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3"
                aria-label={tGames("categoryGamesAria", {
                  category: categoryLabel,
                })}
              >
                {group.games.map((game) => (
                  <li key={game.id} className="min-h-0">
                    <GameHubCard game={game} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
