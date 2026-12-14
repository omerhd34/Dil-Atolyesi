"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Mic } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { SpeakingSectionCard } from "@/components/features/dashboard/SpeakingSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
  SkillLevelPicker,
} from "@/components/features/dashboard/SkillLevelPicker";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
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
import { useSpeakingLevelUnlockedCheck } from "@/hooks/useSpeakingLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { speakingLevelPercent } from "@/lib/levelStatus";
import {
  SPEAKING_LEVEL_PASSED_EVENT,
  SPEAKING_PROGRESS_EVENT,
} from "@/lib/speakingProgressStorage";

type SpeakingSectionProps = {
  activeLevel: SpeakingLevel | null;
};

export function SpeakingSection({ activeLevel }: SpeakingSectionProps) {
  const t = useTranslations("Dashboard");
  const tSpeaking = useTranslations("Speaking");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const isUnlocked = useSpeakingLevelUnlockedCheck();
  const [lockedLevel, setLockedLevel] = useState<SpeakingLevel | null>(null);
  const percents = useClientSkillPercents(
    (level) => speakingLevelPercent(level),
    [],
    [SPEAKING_PROGRESS_EVENT, SPEAKING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getSpeakingSectionsByLevel(activeLevel) : [];
  const requiredLevel = lockedLevel
    ? getRequiredSpeakingLevelToUnlock(lockedLevel)
    : null;

  useEffect(() => {
    if (activeLevel && !canAccessSpeakingLevel(activeLevel)) {
      router.replace("/speaking", { scroll: false });
    }
  }, [activeLevel, isUnlocked, router]);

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
        subtitle={
          levelOpen && activeLevel
            ? t("vocabularyLevelViewSubtitle", {
                level: activeLevel,
                name: t(`vocabularyLevels.${activeLevel}.name`),
              })
            : tSpeaking("dashboardSubtitle")
        }
        icon={Mic}
        iconClassName="border-rose-500/30 bg-rose-500/12 text-rose-800 dark:text-rose-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/speaking" />
          ) : null
        }
      />

      {levelOpen && activeLevel ? (
        <>
          {sections.length === 0 ? (
            <p className="page-subtitle mt-0">
              <BoldMessageText text={t("skillLevelEmpty")} />
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {sections.map((section, index) => (
                <SpeakingSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                  locked={!isUnlocked(activeLevel)}
                />
              ))}
            </div>
          )}
          <SkillLevelNextLink
            basePath="/speaking"
            level={activeLevel}
            order={SPEAKING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
            onLocked={setLockedLevel}
          />
        </>
      ) : (
        <SkillLevelPicker
          basePath="/speaking"
          blurb={(level) => t(`speakingLevels.${level}.blurb`)}
          countLabel={(count) => t("skillLevelSectionCount", { count })}
          onLocked={(level) => setLockedLevel(level as SpeakingLevel)}
          items={SPEAKING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            count: getSpeakingSectionsByLevel(level).length,
            percent: percents[level] ?? 0,
          }))}
        />
      )}

      <LevelLockedDialog
        open={lockedLevel !== null}
        onOpenChange={(open) => {
          if (!open) {
            setLockedLevel(null);
          }
        }}
        title={
          lockedLevel
            ? tSpeaking("levelLockedTitle", { level: lockedLevel })
            : ""
        }
        description={
          lockedLevel && requiredLevel
            ? tSpeaking("levelLockedHint", {
                level: lockedLevel,
                requiredLevel,
              })
            : null
        }
        ctaLabel={t("vocabularyLevelLockedCta")}
      />
    </section>
  );
}
