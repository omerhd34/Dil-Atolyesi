"use client";

import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { ArrowLeft } from "lucide-react";
import type { GameCatalogTranslationKey } from "@/data/games/catalog";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { workshopStickyToolbarRowClassName } from "@/lib/workshopPageLayout";

type GamePageHeaderProps = {
  translationKey: GameCatalogTranslationKey;
};

export function GamePageHeader({ translationKey }: GamePageHeaderProps) {
  const t = useTranslations("Games");
  const title = t(`items.${translationKey}.title`);
  const description = t(`items.${translationKey}.description`);

  return (
    <header className="space-y-4">
      <div className={workshopStickyToolbarRowClassName}>
        <ButtonLink href="/games" variant="outline" size="sm">
          <ArrowLeft className="size-4" aria-hidden />
          {<BoldMessageText text={t("backToGames")} />}
        </ButtonLink>
      </div>
      <div className="space-y-2">
        <h1 className="page-title">
          <BoldMessageText text={title} />
        </h1>
        <p className="page-subtitle mt-0 max-w-2xl text-pretty">
          <BoldMessageText text={description} />
        </p>
      </div>
    </header>
  );
}
