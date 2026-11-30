"use client";

import { useTranslations } from "next-intl";
import { GameHubCard } from "@/components/features/games/GameHubCard";
import { gameCatalogItems } from "@/data/games/catalog";

export function GamesSection() {
  const t = useTranslations("Dashboard");
  const tGames = useTranslations("Games");

  return (
    <section id="games" aria-labelledby="games-heading" className="space-y-4">
      <div>
        <h1 id="games-heading" className="page-title">
          {t("skillGamesTitle")}
        </h1>
        <p className="page-subtitle max-w-none">
          {tGames("dashboardSubtitle")}
        </p>
      </div>

      <ul
        className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3"
        aria-label={tGames("catalogAria")}
      >
        {gameCatalogItems.map((game) => (
          <li key={game.id} className="min-h-0">
            <GameHubCard game={game} />
          </li>
        ))}
      </ul>
    </section>
  );
}
