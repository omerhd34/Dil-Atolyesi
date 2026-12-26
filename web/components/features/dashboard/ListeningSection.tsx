"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Headphones } from "lucide-react";
import { SkillLevelPath } from "@/components/features/dashboard/SkillLevelPath";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { ListeningSectionCard } from "@/components/features/dashboard/ListeningSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelLinks";
import { stopCardsGridClass } from "@/components/features/path/stopCardsLayout";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import {
  LISTENING_LEVEL_ORDER,
  getListeningSectionsByLevel,
} from "@/lib/listeningContent";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import type { ListeningLevel } from "@/data/listenings/types";
import { canAccessListeningLevel } from "@/lib/listeningAccess";
import { useListeningLevelUnlockedCheck } from "@/hooks/useListeningLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { LISTENING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
import { listeningLevelPercent } from "@/lib/levelStatus";
import {
  LISTENING_LEVEL_PASSED_EVENT,
  LISTENING_PROGRESS_EVENT,
} from "@/lib/listeningProgressStorage";

type ListeningSectionProps = {
  activeLevel: ListeningLevel | null;
};

export function ListeningSection({ activeLevel }: ListeningSectionProps) {
  const t = useTranslations("Dashboard");
  const tListening = useTranslations("Listening");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const isUnlocked = useListeningLevelUnlockedCheck();
  const percents = useClientSkillPercents(
    (level) => listeningLevelPercent(level),
    [],
    [LISTENING_PROGRESS_EVENT, LISTENING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getListeningSectionsByLevel(activeLevel) : [];

  useEffect(() => {
    if (activeLevel && !canAccessListeningLevel(activeLevel)) {
      router.replace("/listening", { scroll: false });
    }
  }, [activeLevel, isUnlocked, router]);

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
        icon={Headphones}
        iconClassName="border-violet-500/30 bg-violet-500/12 text-violet-800 dark:text-violet-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/listening" />
          ) : null
        }
        description={
          levelOpen
            ? tListening("levelIntro", {
                nrg: NRG_SPEND_COSTS.skillSection,
                percent: EXAM_PASS_PERCENT,
                xp: LISTENING_PRACTICE_COMPLETE_XP,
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
                <ListeningSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                />
              ))}
            </ol>
          )}
          <SkillLevelNextLink
            basePath="/listening"
            level={activeLevel}
            order={LISTENING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
          />
        </>
      ) : (
        <SkillLevelPath
          description={tListening("dashboardSubtitle")}
          basePath="/listening"
          tone="c2"
          mark={<Headphones />}
          items={LISTENING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            sectionIds: getListeningSectionsByLevel(level).map(
              (section) => section.id,
            ),
            percent: percents[level] ?? 0,
          }))}
        />
      )}
    </section>
  );
}
