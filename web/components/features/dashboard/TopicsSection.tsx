"use client";

import { useTranslations } from "next-intl";
import { SpellCheck2 } from "lucide-react";
import { useMemo, useState } from "react";
import { CombinedExerciseCard } from "@/components/features/dashboard/CombinedExerciseCard";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import { LevelExamCard } from "@/components/features/dashboard/LevelExamCard";
import { LevelLockedDialog } from "@/components/features/dashboard/LevelLockedDialog";
import { TopicCard } from "@/components/features/dashboard/TopicCard";
import { TopicLevelFilter } from "@/components/features/dashboard/TopicLevelFilter";
import { buildTopicGridItems } from "@/data/combinedExercises";
import {
  dashboardTopics,
  type CefrLevel,
} from "@/data/grammar/dashboardTopics";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";
import {
  canAccessLevel,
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

export function TopicsSection() {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const passedExams = usePassedLevelExams();
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>("A1");
  const [lockDialogOpen, setLockDialogOpen] = useState(false);

  const gridItems = useMemo(
    () => buildTopicGridItems(selectedLevel),
    [selectedLevel],
  );

  useTopicItemAccessVersion();

  const levelUnlocked = canAccessLevel(selectedLevel, passedExams);
  const requiredLevel = getRequiredLevelToUnlock(selectedLevel);
  const examPassed = isLevelExamPassed(selectedLevel, passedExams);

  function handleLevelChange(level: CefrLevel) {
    setSelectedLevel(level);

    if (!canAccessLevel(level, passedExams)) {
      setLockDialogOpen(true);
      return;
    }

    setLockDialogOpen(false);
  }

  return (
    <section
      id="grammar"
      aria-labelledby="topics-heading"
      className="space-y-4"
    >
      <SectionPageHeading
        id="topics-heading"
        title={tSkills("grammar.tr")}
        titleEn={tSkills("grammar.en")}
        subtitle={t("topicsSubtitle")}
        icon={SpellCheck2}
        iconClassName="border-sky-500/30 bg-sky-500/12 text-sky-800 dark:text-sky-200"
      />

      <TopicLevelFilter
        value={selectedLevel}
        onChange={handleLevelChange}
        isUnlocked={(level) => canAccessLevel(level, passedExams)}
      />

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
                  !levelUnlocked || !canAccessCombinedExercise(item.combined.id)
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
                  !canAccessLevelProficiencyExam(selectedLevel)
                }
                passed={examPassed}
              />
            );
          }

          const index =
            isTenseTopicId(item.topic.id) || isTensesHubTopic(item.topic.id)
              ? -1
              : getGrammarTopicLabelIndex(item.topic.id, selectedLevel);

          return (
            <TopicCard
              key={itemKey}
              topic={item.topic}
              index={index}
              locked={
                !levelUnlocked || !canAccessGrammarTopicOrExam(item.topic.id)
              }
            />
          );
        })}
      </div>

      <LevelLockedDialog
        open={lockDialogOpen}
        onOpenChange={setLockDialogOpen}
        title={t("topicsLevelLockedTitle", { level: selectedLevel })}
        description={
          requiredLevel
            ? t("levelLockedHint", {
                level: selectedLevel,
                requiredLevel,
              })
            : null
        }
        ctaLabel={t("topicsLevelLockedCta")}
      />
    </section>
  );
}
