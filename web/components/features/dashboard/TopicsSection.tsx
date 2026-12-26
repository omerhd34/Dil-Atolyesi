"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { SpellCheck2 } from "lucide-react";
import { SectionPageHeading } from "@/components/features/dashboard/SectionPageHeading";
import {
  SkillLevelBackLink,
  SkillLevelNextLink,
} from "@/components/features/dashboard/SkillLevelLinks";
import { GrammarLevelPath } from "@/components/features/grammar/path/GrammarLevelPath";
import { LearningPath } from "@/components/features/grammar/path/LearningPath";
import type { CefrLevel } from "@/data/grammar/dashboardTopics";
import { useClientSkillPercents } from "@/hooks/useClientSkillPercents";
import { usePlacementLevel } from "@/hooks/usePlacementLevel";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";
import { useRouter } from "@/i18n/navigation";
import { NRG_SPEND_COSTS } from "@/lib/gamification/rules";
import { GRAMMAR_TOPIC_XP } from "@/lib/points/grammarXp";
import { grammarLevelPercent } from "@/lib/levelStatus";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import { LEVEL_EXAM_PROGRESS_EVENT } from "@/lib/levelExamProgressStorage";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";
import {
  canAccessLevel,
  CEFR_LEVEL_ORDER,
  isLevelExamPassed,
} from "@/lib/topicAccess";

type TopicsSectionProps = {
  activeLevel: CefrLevel | null;
};

export function TopicsSection({ activeLevel }: TopicsSectionProps) {
  const t = useTranslations("Dashboard");
  const tSkills = useTranslations("Skills");
  const router = useRouter();
  const passedExams = usePassedLevelExams();
  const placementLevel = usePlacementLevel();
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

  useEffect(() => {
    if (activeLevel && !canAccessLevel(activeLevel, passedExams)) {
      router.replace("/grammar", { scroll: false });
    }
  }, [activeLevel, passedExams, router]);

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
        icon={SpellCheck2}
        iconClassName="border-sky-500/30 bg-sky-500/12 text-sky-800 dark:text-sky-200"
        action={
          levelOpen && activeLevel ? (
            <SkillLevelBackLink href="/grammar" />
          ) : null
        }
        description={
          levelOpen
            ? t("grammarLevelIntro", {
                nrg: NRG_SPEND_COSTS.grammarTopic,
                exerciseNrg: NRG_SPEND_COSTS.exercise,
                examNrg: NRG_SPEND_COSTS.topicExam,
                xp: GRAMMAR_TOPIC_XP,
              })
            : undefined
        }
      />

      {levelOpen && activeLevel ? (
        <>
          <LearningPath
            level={activeLevel}
            percent={percents[activeLevel] ?? 0}
            examPassed={examPassed}
          />
          <SkillLevelNextLink
            basePath="/grammar"
            level={activeLevel}
            order={CEFR_LEVEL_ORDER}
            isUnlocked={(level) => canAccessLevel(level, passedExams)}
          />
        </>
      ) : (
        <GrammarLevelPath
          percents={percents}
          passedExams={passedExams}
          placementLevel={placementLevel}
        />
      )}
    </section>
  );
}
