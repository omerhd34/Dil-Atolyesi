"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Clock } from "lucide-react";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { TenseHubCard } from "@/components/features/grammar/TenseHubCard";
import { TenseTimelineExplorer } from "@/components/features/grammar/TenseTimelineExplorer";
import {
  TENSE_GROUP_ORDER,
  tensesByGroup,
  type EnglishTenseDefinition,
} from "@/data/grammar/englishTenses";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

export function GrammarTensesSection() {
  const t = useTranslations("GrammarTenses");
  const [selectedSlug, setSelectedSlug] =
    useState<EnglishTenseDefinition["slug"]>("presentsimple");

  return (
    <div className="space-y-10">
      <SectionPageHeading
        id="grammar-tenses-heading"
        title={t("title")}
        titleEn={t("titleEn")}
        subtitle={t("subtitle")}
        icon={Clock}
        iconClassName="border-sky-500/30 bg-sky-500/12 text-sky-800 dark:text-sky-200"
      />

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
            {<BoldMessageText text={t(`group.${group}`)} />}
          </h2>
          <div className="grid grid-cols-1 gap-4 overflow-visible xs:grid-cols-2 lg:grid-cols-4">
            {tensesByGroup(group).map((tense) => (
              <TenseHubCard
                key={tense.slug}
                tense={tense}
                timelineSelected={selectedSlug === tense.slug}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
