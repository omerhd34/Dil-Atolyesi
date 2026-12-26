"use client";

import { BookOpen } from "lucide-react";
import { useTranslations } from "next-intl";
import { StopCard } from "@/components/features/path/StopCards";
import type { ReadingSectionSummary } from "@/data/readings/types";
import { useReadingSectionPercent } from "@/hooks/useReadingProgress";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { skillSectionEntry } from "@/lib/sectionEntry/skill";

type ReadingSectionCardProps = {
  section: ReadingSectionSummary;
  index: number;
};

export function ReadingSectionCard({
  section,
  index,
}: ReadingSectionCardProps) {
  const t = useTranslations("Reading");
  const percent = useReadingSectionPercent(section);

  return (
    <StopCard
      stop={{
        key: section.id,
        tone: "a1",
        coin: <BookOpen className="size-7" strokeWidth={2} aria-hidden />,
        title: section.title,
        titleEn: getDistinctSecondaryTitle(section.title, section.titleEn),
        facts: [t("sectionNumber", { index })],
        href: `/reading/${section.id}`,
        entry: skillSectionEntry("reading", section.id),
        percent,
        started: percent > 0,
        done: percent >= 100,
        locked: false,
      }}
    />
  );
}
