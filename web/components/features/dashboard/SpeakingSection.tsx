"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Mic } from "lucide-react";
import { SkillLevelPath } from "@/components/features/dashboard/SkillLevelPath";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { SpeakingSectionCard } from "@/components/features/dashboard/SpeakingSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelLinks";
import { stopCardsGridClass } from "@/components/features/path/stopCardsLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  SPEAKING_LEVEL_ORDER,
  getSpeakingSectionsByLevel,
} from "@/lib/speakingContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { SpeakingLevel } from "@/data/speakings/types";
import { canAccessSpeakingLevel } from "@/lib/speakingAccess";
import { useSpeakingLevelUnlockedCheck } from "@/hooks/useSpeakingLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { SPEAKING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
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
  const percents = useClientSkillPercents(
    (level) => speakingLevelPercent(level),
    [],
    [SPEAKING_PROGRESS_EVENT, SPEAKING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getSpeakingSectionsByLevel(activeLevel) : [];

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
        icon={Mic}
        iconClassName="border-rose-500/30 bg-rose-500/12 text-rose-800 dark:text-rose-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/speaking" />
          ) : null
        }
        description={
          levelOpen
            ? tSpeaking("levelIntro", {
                nrg: NRG_SPEND_COSTS.skillSection,
                percent: EXAM_PASS_PERCENT,
                xp: SPEAKING_PRACTICE_COMPLETE_XP,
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
                <SpeakingSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                />
              ))}
            </ol>
          )}
          <SkillLevelNextLink
            basePath="/speaking"
            level={activeLevel}
            order={SPEAKING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
          />
        </>
      ) : (
        <SkillLevelPath
          description={tSpeaking("dashboardSubtitle")}
          basePath="/speaking"
          tone="c1"
          mark={<Mic />}
          items={SPEAKING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            sectionIds: getSpeakingSectionsByLevel(level).map(
              (section) => section.id,
            ),
            percent: percents[level] ?? 0,
          }))}
        />
      )}
    </section>
  );
}
