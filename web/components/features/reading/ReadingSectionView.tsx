"use client";

import { useEffect } from "react";
import type { ReadingSection } from "@/data/readings/types";
import { SkillLessonRewardBanner } from "@/components/features/points/SkillLessonRewardBanner";
import { ReadingExercisesView } from "@/components/features/reading/ReadingExercisesView";
import { ReadingTextView } from "@/components/features/reading/ReadingTextView";
import { useReadingSectionStatus } from "@/hooks/useReadingProgress";
import { READING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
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
            })}
            doneTitle={t("studyRewardDoneTitle")}
            doneBody={t("studyRewardDoneBody")}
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
