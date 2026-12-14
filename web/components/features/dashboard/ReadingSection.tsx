"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { BookOpen } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { ReadingSectionCard } from "@/components/features/dashboard/ReadingSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
  SkillLevelPicker,
} from "@/components/features/dashboard/SkillLevelPicker";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  READING_LEVEL_ORDER,
  getReadingSectionsByLevel,
} from "@/lib/readingContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { ReadingLevel } from "@/data/readings/types";
import {
  canAccessReadingLevel,
  getRequiredReadingLevelToUnlock,
} from "@/lib/readingAccess";
import { useReadingLevelUnlockedCheck } from "@/hooks/useReadingLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { readingLevelPercent } from "@/lib/levelStatus";
import {
  READING_LEVEL_PASSED_EVENT,
  READING_PROGRESS_EVENT,
} from "@/lib/readingProgressStorage";

type ReadingSectionProps = {
  activeLevel: ReadingLevel | null;
};

export function ReadingSection({ activeLevel }: ReadingSectionProps) {
  const t = useTranslations("Dashboard");
  const tReading = useTranslations("Reading");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const isUnlocked = useReadingLevelUnlockedCheck();
  const [lockedLevel, setLockedLevel] = useState<ReadingLevel | null>(null);
  const percents = useClientSkillPercents(
    (level) => readingLevelPercent(level),
    [],
    [READING_PROGRESS_EVENT, READING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getReadingSectionsByLevel(activeLevel) : [];
  const requiredLevel = lockedLevel
    ? getRequiredReadingLevelToUnlock(lockedLevel)
    : null;

  useEffect(() => {
    if (activeLevel && !canAccessReadingLevel(activeLevel)) {
      router.replace("/reading", { scroll: false });
    }
  }, [activeLevel, isUnlocked, router]);

  return (
    <section id="read" aria-labelledby="reading-heading" className="space-y-4">
      <SectionPageHeading
        id="reading-heading"
        title={tSkills("reading.tr")}
        titleEn={tSkills("reading.en")}
        subtitle={
          levelOpen && activeLevel
            ? t("vocabularyLevelViewSubtitle", {
                level: activeLevel,
                name: t(`vocabularyLevels.${activeLevel}.name`),
              })
            : tReading("dashboardSubtitle")
        }
        icon={BookOpen}
        iconClassName="border-blue-500/30 bg-blue-500/12 text-blue-800 dark:text-blue-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/reading" />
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
                <ReadingSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                  locked={!isUnlocked(activeLevel)}
                />
              ))}
            </div>
          )}
          <SkillLevelNextLink
            basePath="/reading"
            level={activeLevel}
            order={READING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
            onLocked={setLockedLevel}
          />
        </>
      ) : (
        <SkillLevelPicker
          basePath="/reading"
          blurb={(level) => t(`readingLevels.${level}.blurb`)}
          countLabel={(count) => t("skillLevelSectionCount", { count })}
          onLocked={(level) => setLockedLevel(level as ReadingLevel)}
          items={READING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            count: getReadingSectionsByLevel(level).length,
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
            ? tReading("levelLockedTitle", { level: lockedLevel })
            : ""
        }
        description={
          lockedLevel && requiredLevel
            ? tReading("levelLockedHint", {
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
