"use client";

import type { ReactNode } from "react";
import { SectionEntryGate } from "@/components/features/entry/SectionEntryGate";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { skillLevelPath } from "@/lib/cefrPaths";
import { skillSectionEntry, type SkillKey } from "@/lib/sectionEntry/skill";

type SkillSectionGateProps = {
  skill: SkillKey;
  sectionId: string;
  level: CefrLevel;
  children: ReactNode;
};

export function SkillSectionGate({
  skill,
  sectionId,
  level,
  children,
}: SkillSectionGateProps) {
  return (
    <SectionEntryGate
      entry={skillSectionEntry(skill, sectionId)}
      parentHref={skillLevelPath(`/${skill}`, level)}
    >
      {children}
    </SectionEntryGate>
  );
}
