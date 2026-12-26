"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { PenLine } from "lucide-react";
import { SkillLevelPath } from "@/components/features/dashboard/SkillLevelPath";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { WritingSectionCard } from "@/components/features/dashboard/WritingSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelLinks";
import { stopCardsGridClass } from "@/components/features/path/stopCardsLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  WRITING_LEVEL_ORDER,
  getWritingSectionsByLevel,
} from "@/lib/writingContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { WritingLevel } from "@/data/writings/types";
import { canAccessWritingLevel } from "@/lib/writingAccess";
import { useWritingLevelUnlockedCheck } from "@/hooks/useWritingLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { WRITING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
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
  const percents = useClientSkillPercents(
    (level) => writingLevelPercent(level),
    [],
    [WRITING_PROGRESS_EVENT, WRITING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getWritingSectionsByLevel(activeLevel) : [];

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
        icon={PenLine}
        iconClassName="border-fuchsia-500/30 bg-fuchsia-500/12 text-fuchsia-800 dark:text-fuchsia-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/writing" />
          ) : null
        }
        description={
          levelOpen
            ? tWriting("levelIntro", {
                nrg: NRG_SPEND_COSTS.skillSection,
                percent: EXAM_PASS_PERCENT,
                xp: WRITING_PRACTICE_COMPLETE_XP,
              })
            : undefined
        }
      />

      {levelOpen && activeLevel ? (
        <>
          {sections.length === 0 ? (
            <p className="page-subtitle mt-0">
              <BoldMessageText text={t("skillLevelEmpty")} />
            </p>
          ) : (
            <ol
              className={`learning-path ${stopCardsGridClass(sections.length)}`}
            >
              {sections.map((section, index) => (
                <WritingSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                />
              ))}
            </ol>
          )}
          <SkillLevelNextLink
            basePath="/writing"
            level={activeLevel}
            order={WRITING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
          />
        </>
      ) : (
        <SkillLevelPath
          description={tWriting("dashboardSubtitle")}
          basePath="/writing"
          tone="pink"
          mark={<PenLine />}
          items={WRITING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            sectionIds: getWritingSectionsByLevel(level).map(
              (section) => section.id,
            ),
            percent: percents[level] ?? 0,
          }))}
        />
      )}
    </section>
  );
}
