"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { PenLine } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { WritingSectionCard } from "@/components/features/dashboard/WritingSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
  SkillLevelPicker,
} from "@/components/features/dashboard/SkillLevelPicker";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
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
import { useWritingLevelUnlockedCheck } from "@/hooks/useWritingLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { writingLevelPercent } from "@/lib/levelStatus";
import {
  WRITING_LEVEL_PASSED_EVENT,
  WRITING_PROGRESS_EVENT,
} from "@/lib/writingProgressStorage";

type WritingSectionProps = {
  activeLevel: WritingLevel | null;
};

export function WritingSection({ activeLevel }: WritingSectionProps) {
  const t = useTranslations("Dashboard");
  const tWriting = useTranslations("Writing");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const isUnlocked = useWritingLevelUnlockedCheck();
  const [lockedLevel, setLockedLevel] = useState<WritingLevel | null>(null);
  const percents = useClientSkillPercents(
    (level) => writingLevelPercent(level),
    [],
    [WRITING_PROGRESS_EVENT, WRITING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getWritingSectionsByLevel(activeLevel) : [];
  const requiredLevel = lockedLevel
    ? getRequiredWritingLevelToUnlock(lockedLevel)
    : null;

  useEffect(() => {
    if (activeLevel && !canAccessWritingLevel(activeLevel)) {
      router.replace("/writing", { scroll: false });
    }
  }, [activeLevel, isUnlocked, router]);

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
        subtitle={
          levelOpen && activeLevel
            ? t("vocabularyLevelViewSubtitle", {
                level: activeLevel,
                name: t(`vocabularyLevels.${activeLevel}.name`),
              })
            : tWriting("dashboardSubtitle")
        }
        icon={PenLine}
        iconClassName="border-fuchsia-500/30 bg-fuchsia-500/12 text-fuchsia-800 dark:text-fuchsia-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/writing" />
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
                <WritingSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                  locked={!isUnlocked(activeLevel)}
                />
              ))}
            </div>
          )}
          <SkillLevelNextLink
            basePath="/writing"
            level={activeLevel}
            order={WRITING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
            onLocked={setLockedLevel}
          />
        </>
      ) : (
        <SkillLevelPicker
          basePath="/writing"
          blurb={(level) => t(`writingLevels.${level}.blurb`)}
          countLabel={(count) => t("skillLevelSectionCount", { count })}
          onLocked={(level) => setLockedLevel(level as WritingLevel)}
          items={WRITING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            count: getWritingSectionsByLevel(level).length,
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
            ? tWriting("levelLockedTitle", { level: lockedLevel })
            : ""
        }
        description={
          lockedLevel && requiredLevel
            ? tWriting("levelLockedHint", {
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
