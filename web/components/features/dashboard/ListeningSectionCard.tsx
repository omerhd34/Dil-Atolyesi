"use client";

import { Headphones } from "lucide-react";
import { useTranslations } from "next-intl";
import { StopCard } from "@/components/features/path/StopCards";
import type { ListeningSectionSummary } from "@/data/listenings/types";
import { useListeningSectionPercent } from "@/hooks/useListeningProgress";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { skillSectionEntry } from "@/lib/sectionEntry/skill";

type ListeningSectionCardProps = {
  section: ListeningSectionSummary;
  index: number;
};

export function ListeningSectionCard({
  section,
  index,
}: ListeningSectionCardProps) {
  const t = useTranslations("Listening");
  const percent = useListeningSectionPercent(section);

  return (
    <StopCard
      stop={{
        key: section.id,
        tone: "c2",
        coin: <Headphones className="size-7" strokeWidth={2} aria-hidden />,
        title: section.title,
        titleEn: getDistinctSecondaryTitle(section.title, section.titleEn),
        facts: [t("sectionNumber", { index })],
        href: `/listening/${section.id}`,
        entry: skillSectionEntry("listening", section.id),
        percent,
        started: percent > 0,
        done: percent >= 100,
        locked: false,
      }}
    />
  );
}
