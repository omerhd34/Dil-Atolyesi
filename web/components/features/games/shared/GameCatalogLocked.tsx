"use client";

import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { CefrLevel } from "@/data/grammar/cefrLevel";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type GameCatalogLockedProps = {
  gameTitle: string;
  requiredLevel: CefrLevel;
};

export function GameCatalogLocked({
  gameTitle,
  requiredLevel,
}: GameCatalogLockedProps) {
  const t = useTranslations("Games");

  return (
    <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
      <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
        <Lock className="size-5" aria-hidden />
      </span>
      <h2 className="section-title">
        {<BoldMessageText text={t("gameLockedTitle", { title: gameTitle })} />}
      </h2>
      <p className="page-subtitle mt-0">
        <BoldMessageText text={t("gameLockedBody", { requiredLevel })} />
      </p>
      <ButtonLink href="/grammar" variant="default" size="sm">
        {<BoldMessageText text={t("gameLockedCta")} />}
      </ButtonLink>
      <ButtonLink href="/games" variant="outline">
        {<BoldMessageText text={t("backToGames")} />}
      </ButtonLink>
    </div>
  );
}
