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
  const description = t(`items.${translationKey}.description`);

  return (
    <header className="flex items-start pt-4 sm:pt-5 justify-between gap-4">
      <div className="min-w-0 space-y-2">
        <h1 className="page-title">
          <BoldMessageText text={title} />
        </h1>
        <p className="page-subtitle mt-0 max-w-2xl text-pretty">
          <BoldMessageText text={description} />
        </p>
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
