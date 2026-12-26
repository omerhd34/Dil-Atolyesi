"use client";

import type { ReactNode } from "react";
import { SectionEntryGate } from "@/components/features/entry/SectionEntryGate";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { skillLevelPath } from "@/lib/cefrPaths";
import { grammarTopicEntry } from "@/lib/sectionEntry/grammar";

type GrammarEntryGateProps = {
  topicId: string;
  level: CefrLevel;
  children: ReactNode;
};

export function GrammarEntryGate({
  topicId,
  level,
  children,
}: GrammarEntryGateProps) {
  return (
    <SectionEntryGate
      entry={grammarTopicEntry(topicId)}
      parentHref={skillLevelPath("/grammar", level)}
    >
      {children}
    </SectionEntryGate>
  );
}
