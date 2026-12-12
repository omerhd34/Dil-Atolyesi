"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { SpeakingSection } from "@/data/speakings/types";
import { SkillLessonRewardBanner } from "@/components/features/points/SkillLessonRewardBanner";
import { SpeakingExercisesView } from "@/components/features/speaking/SpeakingExercisesView";
import { SpeakingModelView } from "@/components/features/speaking/SpeakingModelView";
import { useSpeakingSectionStatus } from "@/hooks/useSpeakingProgress";
import {
  resolveStudyMinutes,
  SPEAKING_LESSON_TIME_MINUTES,
  SPEAKING_LESSON_TIME_XP,
} from "@/lib/points/xpAmounts";
import { useSkillViewCountdown } from "@/hooks/useSkillViewCountdown";
import { useTranslations } from "next-intl";
import { SpeakingSectionTabs } from "@/components/features/speaking/SpeakingSectionTabs";
import { useRouter } from "@/i18n/navigation";
import {
  parseSpeakingSectionTab,
  tabFromSpeakingLocationHash,
  type SpeakingSectionTab,
} from "@/lib/speakingSectionTab";

type SpeakingSectionViewProps = {
  section: SpeakingSection;
};

function speakingSectionHref(
  sectionId: string,
  tab: SpeakingSectionTab,
): string {
  return tab === "practice"
    ? `/speaking/${sectionId}?tab=practice`
    : `/speaking/${sectionId}`;
}

export function SpeakingSectionView({ section }: SpeakingSectionViewProps) {
  const t = useTranslations("Speaking");
  const { chatComplete } = useSpeakingSectionStatus(section.id);
  const viewMinutes = resolveStudyMinutes(
    section.viewMinutes,
    SPEAKING_LESSON_TIME_MINUTES,
  );
  const remainingTime = useSkillViewCountdown(
    `speaking:${section.id}`,
    viewMinutes,
  );
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = parseSpeakingSectionTab(searchParams.get("tab") ?? undefined);

  useEffect(() => {
    const hashTab = tabFromSpeakingLocationHash();
    if (hashTab !== "practice") {
      return;
    }
    router.replace(speakingSectionHref(section.id, "practice"), {
      scroll: false,
    });
  }, [router, section.id]);

  function handleTabChange(next: SpeakingSectionTab) {
    if (next === tab) {
      return;
    }
    router.replace(speakingSectionHref(section.id, next), { scroll: false });
  }

  return (
    <div className="space-y-8">
      <SpeakingSectionTabs activeTab={tab} onChange={handleTabChange} />

      {tab === "model" ? (
        <div className="space-y-4">
          <SkillLessonRewardBanner
            earned={chatComplete}
            title={t("studyRewardTitle")}
            body={t("studyRewardBody")}
            doneTitle={t("studyRewardDoneTitle")}
            doneBody={t("studyRewardDoneBody")}
            remainingTime={remainingTime}
            remainingLabel={t("remainingTime", { time: remainingTime })}
            xpLabel={t("studyRewardXp", { count: SPEAKING_LESSON_TIME_XP })}
          />
          <SpeakingModelView section={section} />
        </div>
      ) : (
        <SpeakingExercisesView section={section} />
      )}
    </div>
  );
}
