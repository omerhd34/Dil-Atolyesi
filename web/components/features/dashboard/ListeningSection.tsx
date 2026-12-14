"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Headphones } from "lucide-react";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { ListeningSectionCard } from "@/components/features/dashboard/ListeningSectionCard";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
  SkillLevelPicker,
} from "@/components/features/dashboard/SkillLevelPicker";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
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
import { useListeningLevelUnlockedCheck } from "@/hooks/useListeningLevelAccess";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { useRouter } from "@/i18n/navigation";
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
  const [lockedLevel, setLockedLevel] = useState<ListeningLevel | null>(null);
  const percents = useClientSkillPercents(
    (level) => listeningLevelPercent(level),
    [],
    [LISTENING_PROGRESS_EVENT, LISTENING_LEVEL_PASSED_EVENT],
  );
  const levelOpen = activeLevel !== null && isUnlocked(activeLevel);
  const sections = activeLevel ? getListeningSectionsByLevel(activeLevel) : [];
  const requiredLevel = lockedLevel
    ? getRequiredListeningLevelToUnlock(lockedLevel)
    : null;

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
        subtitle={
          levelOpen && activeLevel
            ? t("vocabularyLevelViewSubtitle", {
                level: activeLevel,
                name: t(`vocabularyLevels.${activeLevel}.name`),
              })
            : tListening("dashboardSubtitle")
        }
        icon={Headphones}
        iconClassName="border-violet-500/30 bg-violet-500/12 text-violet-800 dark:text-violet-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/listening" />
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
                <ListeningSectionCard
                  key={section.id}
                  section={section}
                  index={index + 1}
                  locked={!isUnlocked(activeLevel)}
                />
              ))}
            </div>
          )}
          <SkillLevelNextLink
            basePath="/listening"
            level={activeLevel}
            order={LISTENING_LEVEL_ORDER}
            isUnlocked={isUnlocked}
            onLocked={setLockedLevel}
          />
        </>
      ) : (
        <SkillLevelPicker
          basePath="/listening"
          blurb={(level) => t(`listeningLevels.${level}.blurb`)}
          countLabel={(count) => t("skillLevelSectionCount", { count })}
          onLocked={(level) => setLockedLevel(level as ListeningLevel)}
          items={LISTENING_LEVEL_ORDER.map((level) => ({
            level: level as CefrLevel,
            unlocked: isUnlocked(level),
            count: getListeningSectionsByLevel(level).length,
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
            ? tListening("levelLockedTitle", { level: lockedLevel })
            : ""
        }
        description={
          lockedLevel && requiredLevel
            ? tListening("levelLockedHint", {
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
