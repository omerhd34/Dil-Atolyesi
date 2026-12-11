export const instant = false;

import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { GamePlayView } from "@/components/features/games/shared/GamePlayView";
import { WorkshopSectionShell } from "@/components/features/dashboard/WorkshopSectionShell";
import { gameCatalogItems, getGameCatalogItem } from "@/data/games/catalog";

type PageProps = {
  params: Promise<{ locale: string; gameId: string }>;
};

export function generateStaticParams() {
  return gameCatalogItems.map((game) => ({ gameId: game.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, gameId } = await params;
  const game = getGameCatalogItem(gameId);
  const tMeta = await getTranslations({ locale, namespace: "Meta" });
  const t = await getTranslations({ locale, namespace: "Games" });
  const tSkills = await getTranslations({ locale, namespace: "Skills" });

  if (!game) {
    return { title: tMeta("pageTitle", { title: tSkills("games.tr") }) };
  }

  const title = t(`items.${game.translationKey}.title`);
  return { title: tMeta("pageTitle", { title }) };
}

export default async function GamePlayPage({ params }: PageProps) {
  const { locale, gameId } = await params;
  setRequestLocale(locale);

  const game = getGameCatalogItem(gameId);
  if (!game) {
    notFound();
  }

  return (
    <WorkshopSectionShell showStatsBar={false} flushTop>
      <GamePlayView gameId={game.id} />
    </WorkshopSectionShell>
  );
}
