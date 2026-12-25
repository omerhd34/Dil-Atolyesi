"use client";

import { useEffect } from "react";
import type { WritingSection } from "@/data/writings/types";
import { SkillLessonRewardBanner } from "@/components/features/points/SkillLessonRewardBanner";
import { WritingExercisesView } from "@/components/features/writing/WritingExercisesView";
import { WritingModelView } from "@/components/features/writing/WritingModelView";
import { useWritingSectionStatus } from "@/hooks/useWritingProgress";
import { WRITING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { WritingTipsSection } from "@/components/features/writing/WritingTipsSection";
import {
  WRITING_SECTION_ANCHORS,
  scrollToWritingSection,
  tabFromWritingLocationHash,
  writingSectionHeadingId,
} from "@/lib/writingSectionTab";
import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type WritingSectionViewProps = {
  section: WritingSection;
};

export function WritingSectionView({ section }: WritingSectionViewProps) {
  const t = useTranslations("Writing");
  const { practiceDone } = useWritingSectionStatus(section.id);

  useEffect(() => {
    const tab = tabFromWritingLocationHash();
    if (!tab) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      scrollToWritingSection(tab);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-12">
      <section
        id={WRITING_SECTION_ANCHORS.model}
        aria-labelledby={writingSectionHeadingId("model")}
      >
        <h2 id={writingSectionHeadingId("model")} className="sr-only">
          {<BoldMessageText text={t("tabModel")} />}
        </h2>
        <div className="mb-4">
          <SkillLessonRewardBanner
            earned={practiceDone}
            title={t("studyRewardTitle")}
            body={t("studyRewardBody", {
              percent: EXAM_PASS_PERCENT,
            })}
            doneTitle={t("studyRewardDoneTitle")}
            doneBody={t("studyRewardDoneBody")}
            xpLabel={t("studyRewardXp", {
              count: WRITING_PRACTICE_COMPLETE_XP,
            })}
          />
        </div>
        <WritingModelView section={section} />
      </section>

      {section.practice.tips && section.practice.tips.length > 0 ? (
        <WritingTipsSection tips={section.practice.tips} />
      ) : null}

      <section
        aria-labelledby={writingSectionHeadingId("practice")}
        className="min-h-[calc(100svh-6rem)] border-t border-border pt-10 pb-16"
      >
        <h2
          id={writingSectionHeadingId("practice")}
          className="section-title mb-2 scroll-mt-24"
        >
          {<BoldMessageText text={t("tabPractice")} />}
        </h2>
        <WritingExercisesView section={section} />
      </section>
    </div>
  );
}
