"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Clock } from "lucide-react";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { TenseTimelineExplorer } from "@/components/features/grammar/TenseTimelineExplorer";
import type { EnglishTenseDefinition } from "@/data/grammar/englishTenses";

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
        icon={Clock}
        iconClassName="border-sky-500/30 bg-sky-500/12 text-sky-800 dark:text-sky-200"
      />

      <TenseTimelineExplorer
        selectedSlug={selectedSlug}
        onSelectSlug={setSelectedSlug}
      />
    </div>
  );
}
