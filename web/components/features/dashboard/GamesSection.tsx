"use client";

import { useTranslations } from "next-intl";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { Gamepad2 } from "lucide-react";
import {
  EnglishTitleMark,
  SectionPageHeading,
} from "@/components/features/dashboard/SectionPageHeading";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { GameHubCard } from "@/components/features/games/shared/GameHubCard";
import { GameSkillCategoryNav } from "@/components/features/games/shared/GameSkillCategoryNav";
import { getGameCatalogSkillGroups } from "@/data/games/catalog";
import { iconForGameSkillCategory } from "@/lib/gameSkillCategoryNav";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { GAME_WIN_MIN_RATIO } from "@/lib/points/gameAward";
import { GAME_COMPLETE_XP } from "@/lib/points/xpAmounts";

export function GamesSection() {
  const tSkills = useTranslations("Skills");
  const tGames = useTranslations("Games");
  const skillGroups = getGameCatalogSkillGroups();

  return (
    <section id="games" aria-labelledby="games-heading" className="space-y-8">
      <div className="space-y-3">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between xl:gap-6">
          <div className="min-w-0 xl:flex-1">
            <SectionPageHeading
              id="games-heading"
              title={tSkills("games.tr")}
              titleEn={tSkills("games.en")}
              icon={Gamepad2}
              iconClassName="border-red-500/30 bg-red-500/12 text-red-800 dark:text-red-200"
            />
          </div>
          <div className="xl:shrink-0">
            <GameSkillCategoryNav />
          </div>
        </div>
        <p className="page-subtitle mt-0 text-pretty">
          <BoldMessageText
            text={tGames("hubIntro", {
              nrg: NRG_SPEND_COSTS.game,
              xp: GAME_COMPLETE_XP,
              percent: Math.round(GAME_WIN_MIN_RATIO * 100),
            })}
          />
        </p>
      </div>

      <div className="space-y-10">
        {skillGroups.map((group) => {
          const categoryLabel = tSkills(`${group.category}.tr`);
          const categoryLabelEn = getDistinctSecondaryTitle(
            categoryLabel,
            tSkills(`${group.category}.en`),
          );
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
                <span className="inline-flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span>{categoryLabel}</span>
                  {categoryLabelEn ? (
                    <EnglishTitleMark>{categoryLabelEn}</EnglishTitleMark>
                  ) : null}
                </span>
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
