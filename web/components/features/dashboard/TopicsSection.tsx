"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { SpellCheck2 } from "lucide-react";
import { CombinedExerciseCard } from "@/components/features/dashboard/CombinedExerciseCard";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { LevelExamCard } from "@/components/features/dashboard/LevelExamCard";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
  SkillLevelPicker,
} from "@/components/features/dashboard/SkillLevelPicker";
import { TopicCard } from "@/components/features/dashboard/TopicCard";
import { buildTopicGridItems } from "@/data/combinedExercises";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { usePlacementLevel } from "@/hooks/usePlacementLevel";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";
import { useRouter } from "@/i18n/navigation";
import { grammarLevelPercent } from "@/lib/levelStatus";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import { LEVEL_EXAM_PROGRESS_EVENT } from "@/lib/levelExamProgressStorage";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";
import {
  canAccessLevel,
  CEFR_LEVEL_ORDER,
  getRequiredLevelToUnlock,
  isLevelExamPassed,
} from "@/lib/topicAccess";
import {
  canAccessCombinedExercise,
  canAccessGrammarTopicOrExam,
  canAccessLevelProficiencyExam,
} from "@/lib/topicItemAccess";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { getGrammarTopicLabelIndex } from "@/lib/grammar/topicLabelIndex";
import { isTenseTopicId } from "@/lib/grammar/tenseAccess";
import { isTensesHubTopic } from "@/lib/grammar/tensesHubTopics";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type TopicsSectionProps = {
  activeLevel: CefrLevel | null;
};

export function TopicsSection({ activeLevel }: TopicsSectionProps) {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const passedExams = usePassedLevelExams();
  const placementLevel = usePlacementLevel();
  const [lockedLevel, setLockedLevel] = useState<CefrLevel | null>(null);
  const percents = useClientSkillPercents(
    (level) => grammarLevelPercent(level, passedExams),
    [passedExams],
    [
      TOPIC_PROGRESS_CHANGED_EVENT,
      LEVEL_EXAM_PROGRESS_EVENT,
      EXERCISE_DRAFT_EVENT,
    ],
  );
  const levelOpen =
    activeLevel !== null && canAccessLevel(activeLevel, passedExams);
  const gridItems = useMemo(
    () => (activeLevel ? buildTopicGridItems(activeLevel) : []),
    [activeLevel],
  );

  useTopicItemAccessVersion();

  useEffect(() => {
    if (activeLevel && !canAccessLevel(activeLevel, passedExams)) {
      router.replace("/grammar", { scroll: false });
    }
  }, [activeLevel, passedExams, router]);

  const levelUnlocked = activeLevel
    ? canAccessLevel(activeLevel, passedExams)
    : false;
  const requiredLevel = lockedLevel
    ? getRequiredLevelToUnlock(lockedLevel)
    : null;
  const examPassed = activeLevel
    ? isLevelExamPassed(activeLevel, passedExams)
    : false;

  return (
    <section
      id="grammar"
      aria-labelledby="topics-heading"
      data-placement={placementLevel ?? ""}
      className="space-y-4"
    >
      <SectionPageHeading
        id="topics-heading"
        title={tSkills("grammar.tr")}
        titleEn={tSkills("grammar.en")}
        subtitle={
          levelOpen && activeLevel
            ? t("vocabularyLevelViewSubtitle", {
                level: activeLevel,
                name: t(`vocabularyLevels.${activeLevel}.name`),
              })
            : t("topicsSubtitle")
        }
        icon={SpellCheck2}
        iconClassName="border-sky-500/30 bg-sky-500/12 text-sky-800 dark:text-sky-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/grammar" />
          ) : null
        }
      />

      {levelOpen && activeLevel ? (
        <>
          {gridItems.length === 0 ? (
            <p className="page-subtitle mt-0">
              <BoldMessageText text={t("skillLevelEmpty")} />
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {gridItems.map((item) => {
                const itemKey =
                  item.kind === "combined"
                    ? `combined:${item.combined.id}`
                    : item.topic.isExam
                      ? `exam:${item.topic.id}`
                      : `topic:${item.topic.id}`;

                if (item.kind === "combined") {
                  return (
                    <CombinedExerciseCard
                      key={itemKey}
                      combined={item.combined}
                      locked={
                        !levelUnlocked ||
                        !canAccessCombinedExercise(item.combined.id)
                      }
                    />
                  );
                }

                if (item.topic.isExam) {
                  return (
                    <LevelExamCard
                      key={itemKey}
                      topic={item.topic}
                      locked={
                        !levelUnlocked ||
                        !canAccessLevelProficiencyExam(activeLevel)
                      }
                      passed={examPassed}
                    />
                  );
                }

                const index =
                  isTenseTopicId(item.topic.id) ||
                  isTensesHubTopic(item.topic.id)
                    ? -1
                    : getGrammarTopicLabelIndex(item.topic.id, activeLevel);

                return (
                  <TopicCard
                    key={itemKey}
                    topic={item.topic}
                    index={index}
                    locked={
                      !levelUnlocked ||
                      !canAccessGrammarTopicOrExam(item.topic.id)
                    }
                  />
                );
              })}
            </div>
          )}
          <SkillLevelNextLink
            basePath="/grammar"
            level={activeLevel}
            order={CEFR_LEVEL_ORDER}
            isUnlocked={(level) => canAccessLevel(level, passedExams)}
            onLocked={setLockedLevel}
          />
        </>
      ) : (
        <SkillLevelPicker
          basePath="/grammar"
          blurb={(level) => t(`grammarLevels.${level}.blurb`)}
          countLabel={(count) => t("skillLevelSectionCount", { count })}
          onLocked={setLockedLevel}
          items={CEFR_LEVEL_ORDER.map((level) => ({
            level,
            unlocked: canAccessLevel(level, passedExams),
            count: buildTopicGridItems(level).length,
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
          lockedLevel ? t("topicsLevelLockedTitle", { level: lockedLevel }) : ""
        }
        description={
          lockedLevel && requiredLevel
            ? t("levelLockedHint", {
                level: lockedLevel,
                requiredLevel,
              })
            : null
        }
        ctaLabel={t("topicsLevelLockedCta")}
      />
    </section>
  );
}
