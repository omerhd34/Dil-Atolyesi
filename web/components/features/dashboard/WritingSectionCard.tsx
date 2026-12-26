"use client";

import { PenLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { StopCard } from "@/components/features/path/StopCards";
import type { WritingSectionSummary } from "@/data/writings/types";
import { useWritingSectionPercent } from "@/hooks/useWritingProgress";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { skillSectionEntry } from "@/lib/sectionEntry/skill";

type WritingSectionCardProps = {
  section: WritingSectionSummary;
  index: number;
};

export function WritingSectionCard({
  section,
  index,
}: WritingSectionCardProps) {
  const t = useTranslations("Writing");
  const percent = useWritingSectionPercent(section);

  return (
    <StopCard
      stop={{
        key: section.id,
        tone: "pink",
        coin: <PenLine className="size-7" strokeWidth={2} aria-hidden />,
        title: section.title,
        titleEn: getDistinctSecondaryTitle(section.title, section.titleEn),
        blurb: section.summaryTr,
        facts: [t("sectionNumber", { index })],
        href: `/writing/${section.id}`,
        entry: skillSectionEntry("writing", section.id),
        percent,
        started: percent > 0,
        done: percent >= 100,
        locked: false,
      }}
    />
  );
}
