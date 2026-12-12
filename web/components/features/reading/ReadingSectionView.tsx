"use client";

import { useEffect } from "react";
import type { ReadingSection } from "@/data/readings/types";
import { SkillLessonRewardBanner } from "@/components/features/points/SkillLessonRewardBanner";
import { ReadingExercisesView } from "@/components/features/reading/ReadingExercisesView";
import { ReadingTextView } from "@/components/features/reading/ReadingTextView";
import { useReadingSectionStatus } from "@/hooks/useReadingProgress";
import {
  READING_LESSON_TIME_MINUTES,
  READING_PRACTICE_COMPLETE_XP,
  resolveStudyMinutes,
} from "@/lib/points/xpAmounts";
import { useSkillViewCountdown } from "@/hooks/useSkillViewCountdown";
import { toast } from "@/components/ui/toast";
import { tryMarkReadingLevelPassed } from "@/lib/readingAccess";
import {
  isReadingSectionComplete,
  noteReadingViewTimeReached,
} from "@/lib/readingProgressStorage";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import {
  READING_SECTION_ANCHORS,
  readingSectionHeadingId,
  scrollToReadingSection,
  tabFromLocationHash,
} from "@/lib/readingSectionTab";
import { useTranslations } from "next-intl";

export type { ReadingSectionTab } from "@/lib/readingSectionTab";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type ReadingSectionViewProps = {
  section: ReadingSection;
};

export function ReadingSectionView({ section }: ReadingSectionViewProps) {
  const t = useTranslations("Reading");
  const { practiceDone } = useReadingSectionStatus(section.id);
  const viewMinutes = resolveStudyMinutes(
    section.viewMinutes,
    READING_LESSON_TIME_MINUTES,
  );
  const remainingTime = useSkillViewCountdown(
    `reading:${section.id}`,
    viewMinutes,
    () => {
      noteReadingViewTimeReached(section.id);
      tryMarkReadingLevelPassed(section.level);
      if (isReadingSectionComplete(section.id)) {
        toast.add({
          id: `reading-section-complete-${section.id}`,
          type: "success",
          title: t("sectionPassedTitle"),
        });
      }
    },
  );

  useEffect(() => {
    const tab = tabFromLocationHash();
    if (!tab) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      scrollToReadingSection(tab);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-12">
      <section
        id={READING_SECTION_ANCHORS.text}
        aria-labelledby={readingSectionHeadingId("text")}
      >
        <h2 id={readingSectionHeadingId("text")} className="sr-only">
          {<BoldMessageText text={t("tabText")} />}
        </h2>
        <div className="space-y-4">
          <SkillLessonRewardBanner
            earned={practiceDone}
            title={t("studyRewardTitle")}
            body={t("studyRewardBody", {
              percent: EXAM_PASS_PERCENT,
              time: remainingTime,
            })}
            doneTitle={t("studyRewardDoneTitle")}
            doneBody={t("studyRewardDoneBody")}
            remainingTime={remainingTime}
            remainingLabel={t("remainingTime", { time: remainingTime })}
            xpLabel={t("studyRewardXp", {
              count: READING_PRACTICE_COMPLETE_XP,
            })}
          />
          <ReadingTextView section={section} />
        </div>
      </section>

      <section
        aria-labelledby={readingSectionHeadingId("practice")}
        className="min-h-[calc(100svh-6rem)] border-t border-border pt-10 pb-16"
      >
        <h2
          id={readingSectionHeadingId("practice")}
          className="section-title mb-2 scroll-mt-24"
        >
          {<BoldMessageText text={t("tabPractice")} />}
        </h2>
        <ReadingExercisesView section={section} />
      </section>
    </div>
  );
}
