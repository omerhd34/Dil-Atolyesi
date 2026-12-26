"use client";

import { Mic } from "lucide-react";
import { useTranslations } from "next-intl";
import { StopCard } from "@/components/features/path/StopCards";
import type { SpeakingSectionSummary } from "@/data/speakings/types";
import { useSpeakingSectionPercent } from "@/hooks/useSpeakingProgress";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { skillSectionEntry } from "@/lib/sectionEntry/skill";

type SpeakingSectionCardProps = {
  section: SpeakingSectionSummary;
  index: number;
};

export function SpeakingSectionCard({
  section,
  index,
}: SpeakingSectionCardProps) {
  const t = useTranslations("Speaking");
  const percent = useSpeakingSectionPercent(section);

  return (
    <StopCard
      stop={{
        key: section.id,
        tone: "c1",
        coin: <Mic className="size-7" strokeWidth={2} aria-hidden />,
        title: section.title,
        titleEn: getDistinctSecondaryTitle(section.title, section.titleEn),
        blurb: section.summaryTr,
        facts: [t("sectionNumber", { index })],
        href: `/speaking/${section.id}`,
        entry: skillSectionEntry("speaking", section.id),
        percent,
        started: percent > 0,
        done: percent >= 100,
        locked: false,
      }}
    />
  );
}
