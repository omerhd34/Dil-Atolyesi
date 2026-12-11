"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { PenLine } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { WritingSectionCard } from "@/components/features/dashboard/WritingSectionCard";
import { TopicLevelFilter } from "@/components/features/dashboard/TopicLevelFilter";
import {
  WRITING_LEVEL_ORDER,
  getWritingSectionsByLevel,
} from "@/lib/writingContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { WritingLevel } from "@/data/writings/types";
import {
  canAccessWritingLevel,
  getRequiredWritingLevelToUnlock,
} from "@/lib/writingAccess";
import {
  useCanAccessWritingLevel,
  useWritingLevelUnlockedCheck,
} from "@/hooks/useWritingLevelAccess";

export function WritingSection() {
  const t = useTranslations("Dashboard");
  const tWriting = useTranslations("Writing");
  const tSkills = useTranslations("Skills");
  const [selectedLevel, setSelectedLevel] = useState<WritingLevel>("A1");
  const [lockDialogOpen, setLockDialogOpen] = useState(false);

  const isWritingLevelUnlocked = useWritingLevelUnlockedCheck();
  const sections = getWritingSectionsByLevel(selectedLevel);
  const levelUnlocked = useCanAccessWritingLevel(selectedLevel);
  const requiredLevel = getRequiredWritingLevelToUnlock(selectedLevel);

  function handleLevelChange(level: CefrLevel) {
    if (!WRITING_LEVEL_ORDER.includes(level as WritingLevel)) {
      return;
    }
    const next = level as WritingLevel;
    setSelectedLevel(next);
    if (!canAccessWritingLevel(next)) {
      setLockDialogOpen(true);
      return;
    }
    setLockDialogOpen(false);
  }

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="space-y-4"
    >
      <SectionPageHeading
        id="writing-heading"
        title={tSkills("writing.tr")}
        titleEn={tSkills("writing.en")}
        subtitle={tWriting("dashboardSubtitle")}
        icon={PenLine}
        iconClassName="border-amber-500/30 bg-amber-500/12 text-amber-800 dark:text-amber-200"
      />

      <TopicLevelFilter
        value={selectedLevel}
        onChange={handleLevelChange}
        levels={WRITING_LEVEL_ORDER}
        isUnlocked={(level) => isWritingLevelUnlocked(level as WritingLevel)}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section, index) => (
          <WritingSectionCard
            key={section.id}
            section={section}
            index={index + 1}
            locked={!levelUnlocked}
          />
        ))}
      </div>

      <LevelLockedDialog
        open={lockDialogOpen}
        onOpenChange={setLockDialogOpen}
        title={tWriting("levelLockedTitle", { level: selectedLevel })}
        description={
          requiredLevel
            ? tWriting("levelLockedHint", {
                level: selectedLevel,
                requiredLevel,
              })
            : null
        }
        ctaLabel={t("vocabularyLevelLockedCta")}
      />
    </section>
  );
}
