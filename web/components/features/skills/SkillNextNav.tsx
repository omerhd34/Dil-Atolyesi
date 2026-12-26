"use client";

import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionEntryButton } from "@/components/features/entry/SectionEntryLink";
import { skillSectionEntry, type SkillKey } from "@/lib/sectionEntry/skill";

type SkillNextNavProps = {
  skill: SkillKey;
  sectionId: string;
  title: string;
};

export function SkillNextNav({ skill, sectionId, title }: SkillNextNavProps) {
  const t = useTranslations("Topic");

  return (
    <nav
      aria-label={t("topicAdjacentNavAria")}
      className="flex justify-end border-t border-border pt-6"
    >
      <SectionEntryButton
        entry={skillSectionEntry(skill, sectionId)}
        href={`/${skill}/${sectionId}`}
        variant="outline"
        className="gap-2"
        aria-label={`${t("nextTopic")}: ${title}`}
      >
        {t("nextTopic")}
        <ChevronRight className="size-4" aria-hidden />
      </SectionEntryButton>
    </nav>
  );
}
