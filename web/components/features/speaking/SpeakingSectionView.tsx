"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { SpeakingSection } from "@/data/speakings/types";
import { SkillLessonRewardBanner } from "@/components/features/points/SkillLessonRewardBanner";
import { SpeakingExercisesView } from "@/components/features/speaking/SpeakingExercisesView";
import { SpeakingModelView } from "@/components/features/speaking/SpeakingModelView";
import { useSpeakingSectionStatus } from "@/hooks/useSpeakingProgress";
import { EXAM_PASS_PERCENT } from "@/lib/examPassThreshold";
import { SPEAKING_PRACTICE_COMPLETE_XP } from "@/lib/points/xpAmounts";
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
  const { practiceDone } = useSpeakingSectionStatus(section.id);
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

      <SkillLessonRewardBanner
        earned={practiceDone}
        title={t("studyRewardTitle")}
        body={t("studyRewardBody", { percent: EXAM_PASS_PERCENT })}
        doneTitle={t("studyRewardDoneTitle")}
        doneBody={t("studyRewardDoneBody")}
        xpLabel={t("studyRewardXp", { count: SPEAKING_PRACTICE_COMPLETE_XP })}
      />

      {tab === "model" ? (
        <div className="space-y-4">
          <SpeakingModelView section={section} />
          <div className="flex justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              className="gap-2"
              onClick={() =>
                router.push(speakingSectionHref(section.id, "practice"))
              }
            >
              {t("goToExercisesCta")}
              <ChevronRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      ) : (
        <SpeakingExercisesView section={section} />
      )}
    </div>
  );
}
