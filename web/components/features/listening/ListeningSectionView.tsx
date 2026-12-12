"use client";

import { useEffect, useState } from "react";
import type { ListeningSection } from "@/data/listenings/types";
import { SkillLessonRewardBanner } from "@/components/features/points/SkillLessonRewardBanner";
import { ListeningAudioView } from "@/components/features/listening/ListeningAudioView";
import { ListeningExercisesView } from "@/components/features/listening/ListeningExercisesView";
import { useListeningSectionSpeak } from "@/hooks/useListeningSectionSpeak";
import { useListeningSectionStatus } from "@/hooks/useListeningProgress";
import {
  LISTENING_LESSON_TIME_MINUTES,
  LISTENING_PRACTICE_COMPLETE_XP,
  resolveStudyMinutes,
} from "@/lib/points/xpAmounts";
import { useSkillViewCountdown } from "@/hooks/useSkillViewCountdown";
import { toast } from "@/components/ui/toast";
import { tryMarkListeningLevelPassed } from "@/lib/listeningAccess";
import {
  isListeningSectionComplete,
  noteListeningViewTimeReached,
} from "@/lib/listeningProgressStorage";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import {
  LISTENING_SECTION_ANCHORS,
  listeningSectionHeadingId,
  scrollToListeningSection,
  tabFromListeningLocationHash,
} from "@/lib/listeningSectionTab";
import { useTranslations } from "next-intl";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type ListeningSectionViewProps = {
  section: ListeningSection;
};

export function ListeningSectionView({ section }: ListeningSectionViewProps) {
  const t = useTranslations("Listening");
  const { listened, practiceDone } = useListeningSectionStatus(section.id);
  const viewMinutes = resolveStudyMinutes(
    section.viewMinutes,
    LISTENING_LESSON_TIME_MINUTES,
  );
  const remainingTime = useSkillViewCountdown(
    `listening:${section.id}`,
    viewMinutes,
    () => {
      noteListeningViewTimeReached(section.id);
      tryMarkListeningLevelPassed(section.level);
      if (isListeningSectionComplete(section.id)) {
        toast.add({
          id: `listening-section-complete-${section.id}`,
          type: "success",
          title: t("sectionPassedTitle"),
        });
      }
    },
  );
  const tSkills = useTranslations("Skills");
  const speak = useListeningSectionSpeak(section);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  useEffect(() => {
    const tab = tabFromListeningLocationHash();
    if (!tab) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      scrollToListeningSection(tab);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="space-y-12">
      <section
        id={LISTENING_SECTION_ANCHORS.audio}
        aria-labelledby={listeningSectionHeadingId("audio")}
      >
        <h2 id={listeningSectionHeadingId("audio")} className="sr-only">
          {<BoldMessageText text={tSkills("listening.en")} />}
        </h2>
        <div className="mb-4">
          <SkillLessonRewardBanner
            earned={listened && practiceDone}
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
              count: LISTENING_PRACTICE_COMPLETE_XP,
            })}
          />
        </div>
        <ListeningAudioView
          section={section}
          speak={speak}
          showTranscript={showTranscript}
          onShowTranscriptChange={setShowTranscript}
          showTranslation={showTranslation}
          onShowTranslationChange={setShowTranslation}
        />
      </section>

      <section
        aria-labelledby={listeningSectionHeadingId("practice")}
        className="min-h-[calc(100svh-6rem)] border-t border-border pt-10 pb-16"
      >
        <h2
          id={listeningSectionHeadingId("practice")}
          className="section-title mb-2 scroll-mt-24"
        >
          {<BoldMessageText text={t("tabPractice")} />}
        </h2>
        <ListeningExercisesView section={section} speak={speak} />
      </section>
    </div>
  );
}
