"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Headphones } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { ListeningSectionCard } from "@/components/features/dashboard/ListeningSectionCard";
import { TopicLevelFilter } from "@/components/features/dashboard/TopicLevelFilter";
import {
  LISTENING_LEVEL_ORDER,
  getListeningSectionsByLevel,
} from "@/lib/listeningContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { ListeningLevel } from "@/data/listenings/types";
import {
  canAccessListeningLevel,
  getRequiredListeningLevelToUnlock,
} from "@/lib/listeningAccess";
import {
  useCanAccessListeningLevel,
  useListeningLevelUnlockedCheck,
} from "@/hooks/useListeningLevelAccess";

export function ListeningSection() {
  const t = useTranslations("Dashboard");
  const tListening = useTranslations("Listening");
  const tSkills = useTranslations("Skills");
  const [selectedLevel, setSelectedLevel] = useState<ListeningLevel>("A1");
  const [lockDialogOpen, setLockDialogOpen] = useState(false);

  const isListeningLevelUnlocked = useListeningLevelUnlockedCheck();
  const sections = getListeningSectionsByLevel(selectedLevel);
  const levelUnlocked = useCanAccessListeningLevel(selectedLevel);
  const requiredLevel = getRequiredListeningLevelToUnlock(selectedLevel);

  function handleLevelChange(level: CefrLevel) {
    if (!LISTENING_LEVEL_ORDER.includes(level as ListeningLevel)) {
      return;
    }
    const next = level as ListeningLevel;
    setSelectedLevel(next);
    if (!canAccessListeningLevel(next)) {
      setLockDialogOpen(true);
      return;
    }
    setLockDialogOpen(false);
  }

  return (
    <section
      id="listening"
      aria-labelledby="listening-heading"
      className="space-y-4"
    >
      <SectionPageHeading
        id="listening-heading"
        title={tSkills("listening.tr")}
        titleEn={tSkills("listening.en")}
        subtitle={tListening("dashboardSubtitle")}
        icon={Headphones}
        iconClassName="border-violet-500/30 bg-violet-500/12 text-violet-800 dark:text-violet-200"
      />

      <TopicLevelFilter
        value={selectedLevel}
        onChange={handleLevelChange}
        levels={LISTENING_LEVEL_ORDER}
        isUnlocked={(level) =>
          isListeningLevelUnlocked(level as ListeningLevel)
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section, index) => (
          <ListeningSectionCard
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
        title={tListening("levelLockedTitle", { level: selectedLevel })}
        description={
          requiredLevel
            ? tListening("levelLockedHint", {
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
