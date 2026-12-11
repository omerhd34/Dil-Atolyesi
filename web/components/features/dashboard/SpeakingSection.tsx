"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Mic } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { SpeakingSectionCard } from "@/components/features/dashboard/SpeakingSectionCard";
import { TopicLevelFilter } from "@/components/features/dashboard/TopicLevelFilter";
import {
  SPEAKING_LEVEL_ORDER,
  getSpeakingSectionsByLevel,
} from "@/lib/speakingContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { SpeakingLevel } from "@/data/speakings/types";
import {
  canAccessSpeakingLevel,
  getRequiredSpeakingLevelToUnlock,
} from "@/lib/speakingAccess";
import {
  useCanAccessSpeakingLevel,
  useSpeakingLevelUnlockedCheck,
} from "@/hooks/useSpeakingLevelAccess";

export function SpeakingSection() {
  const t = useTranslations("Dashboard");
  const tSpeaking = useTranslations("Speaking");
  const tSkills = useTranslations("Skills");
  const [selectedLevel, setSelectedLevel] = useState<SpeakingLevel>("A1");
  const [lockDialogOpen, setLockDialogOpen] = useState(false);

  const isSpeakingLevelUnlocked = useSpeakingLevelUnlockedCheck();
  const sections = getSpeakingSectionsByLevel(selectedLevel);
  const levelUnlocked = useCanAccessSpeakingLevel(selectedLevel);
  const requiredLevel = getRequiredSpeakingLevelToUnlock(selectedLevel);

  function handleLevelChange(level: CefrLevel) {
    if (!SPEAKING_LEVEL_ORDER.includes(level as SpeakingLevel)) {
      return;
    }
    const next = level as SpeakingLevel;
    setSelectedLevel(next);
    if (!canAccessSpeakingLevel(next)) {
      setLockDialogOpen(true);
      return;
    }
    setLockDialogOpen(false);
  }

  return (
    <section
      id="speaking"
      aria-labelledby="speaking-heading"
      className="space-y-4"
    >
      <SectionPageHeading
        id="speaking-heading"
        title={tSkills("speaking.tr")}
        titleEn={tSkills("speaking.en")}
        subtitle={tSpeaking("dashboardSubtitle")}
        icon={Mic}
        iconClassName="border-rose-500/30 bg-rose-500/12 text-rose-800 dark:text-rose-200"
      />

      <TopicLevelFilter
        value={selectedLevel}
        onChange={handleLevelChange}
        levels={SPEAKING_LEVEL_ORDER}
        isUnlocked={(level) => isSpeakingLevelUnlocked(level as SpeakingLevel)}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section, index) => (
          <SpeakingSectionCard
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
        title={tSpeaking("levelLockedTitle", { level: selectedLevel })}
        description={
          requiredLevel
            ? tSpeaking("levelLockedHint", {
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
