"use client";

import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import type { GrammarHubId } from "@/lib/grammar/grammarHubIds";

type GrammarHubSectionProps = {
  hub: GrammarHubId;
};

export function GrammarHubSection({ hub }: GrammarHubSectionProps) {
  const t = useTranslations("GrammarHubs");

  return (
    <div className="space-y-4">
      <header className="space-y-2">
        <h1 className="page-title">{t(`${hub}.title`)}</h1>
        <p className="page-subtitle max-w-none">
          <BoldMessageText text={t(`${hub}.subtitle`)} />
        </p>
      </header>
      <p className="text-sm text-muted-foreground">{t("comingSoon")}</p>
    </div>
  );
}
