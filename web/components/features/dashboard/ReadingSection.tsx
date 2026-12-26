"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { BookOpen } from "lucide-react";
import { SkillLevelPath } from "@/components/features/dashboard/SkillLevelPath";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { ReadingSectionCard } from "@/components/features/dashboard/ReadingSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelLinks";
import { stopCardsGridClass } from "@/components/features/path/stopCardsLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  READING_LEVEL_ORDER,
  getReadingSectionsByLevel,
} from "@/lib/readingContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { ReadingLevel } from "@/data/readings/types";
import { canAccessReadingLevel } from "@/lib/readingAccess";
import { useReadingLevelUnlockedCheck } from "@/hooks/useReadingLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { READING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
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
  const percents = useClientSkillPercents(
    (level) => readingLevelPercent(level),
    [],
    [READING_PROGRESS_EVENT, READING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getReadingSectionsByLevel(activeLevel) : [];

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
        icon={BookOpen}
        iconClassName="border-blue-500/30 bg-blue-500/12 text-blue-800 dark:text-blue-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/reading" />
          ) : null
        }
        description={
          levelOpen
            ? tReading("levelIntro", {
                nrg: NRG_SPEND_COSTS.skillSection,
                percent: EXAM_PASS_PERCENT,
                xp: READING_PRACTICE_COMPLETE_XP,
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
                <ReadingSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                />
              ))}
            </ol>
          )}
          <SkillLevelNextLink
            basePath="/reading"
            level={activeLevel}
            order={READING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
          />
        </>
      ) : (
        <SkillLevelPath
          description={tReading("dashboardSubtitle")}
          formatCount={(count) => tReading("sectionCount", { count })}
          basePath="/reading"
          tone="a1"
          mark={<BookOpen />}
          items={READING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            sectionIds: getReadingSectionsByLevel(level).map(
              (section) => section.id,
            ),
            percent: percents[level] ?? 0,
          }))}
        />
      )}
    </section>
  );
}
