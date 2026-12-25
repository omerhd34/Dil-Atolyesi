"use client";

import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { ArrowUpRight } from "lucide-react";
import type { GameCatalogTranslationKey } from "@/data/games/catalog";
import { ButtonLink } from "@/components/ui/ButtonLink";

type GamePageHeaderProps = {
  translationKey: GameCatalogTranslationKey;
};

export function GamePageHeader({ translationKey }: GamePageHeaderProps) {
  const t = useTranslations("Games");
  const title = t(`items.${translationKey}.title`);

  return (
    <header className="flex items-center pt-4 sm:pt-5 justify-between gap-4">
      <div className="min-w-0">
        <h1 className="page-title">
          <BoldMessageText text={title} />
        </h1>
      </div>
      <ButtonLink
        href="/games"
        variant="outline"
        size="sm"
        className="shrink-0"
      >
        <BoldMessageText text={t("backToGames")} />
        <ArrowUpRight className="size-4" aria-hidden />
      </ButtonLink>
    </header>
  );
}
