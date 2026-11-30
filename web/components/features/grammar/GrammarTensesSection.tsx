"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { TenseHubCard } from "@/components/features/grammar/TenseHubCard";
import { TenseTimelineExplorer } from "@/components/features/grammar/TenseTimelineExplorer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  TENSE_GROUP_ORDER,
  tensesByGroup,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";

export function GrammarTensesSection() {
  const t = useTranslations("GrammarTenses");
  const [selectedSlug, setSelectedSlug] =
    useState<EnglishTenseDefinition["slug"]>("presentsimple");

  return (
    <div className="space-y-10">
      <header className="space-y-4">
        <div className="space-y-2">
          <h1 className="page-title">{t("title")}</h1>
          <p className="page-subtitle max-w-none">
            <BoldMessageText text={t("subtitle")} />
          </p>
        </div>
      </header>

      <TenseTimelineExplorer
        selectedSlug={selectedSlug}
        onSelectSlug={setSelectedSlug}
      />

      {TENSE_GROUP_ORDER.map((group) => (
        <section
          key={group}
          aria-labelledby={`tense-group-${group}`}
          className="space-y-4"
        >
          <h2 id={`tense-group-${group}`} className="section-title">
            {t(`group.${group}`)}
          </h2>
          <div className="grid grid-cols-1 gap-4 overflow-visible xs:grid-cols-2 lg:grid-cols-4">
            {tensesByGroup(group).map((tense) => (
              <TenseHubCard
                key={tense.slug}
                tense={tense}
                timelineSelected={selectedSlug === tense.slug}
                onTimelineSelect={setSelectedSlug}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
