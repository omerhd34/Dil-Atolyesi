"use client";

import { useLocale, useTranslations } from "next-intl";
import { BookOpen } from "lucide-react";
import type { EnglishTenseDefinition } from "@/data/grammar/englishTenses";
import { TenseCurriculumLevelBadge } from "@/components/features/grammar/TenseCurriculumLevelBadge";
import {
  DashboardItemCardHeader,
  dashboardItemTitleSecondary,
} from "@/components/features/dashboard/DashboardItemCardHeader";
import {
  DashboardProgressCard,
  dashboardItemCardFooterClass,
} from "@/components/features/dashboard/DashboardProgressCard";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CardFooter } from "@/components/ui/Card";
import { EnglishUiHint } from "@/components/ui/EnglishUiHint";
import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { useTopicProgress } from "@/hooks/useTopicProgress";
import { tenseEnglishSpeakText } from "@/lib/grammar/tenseBilingualLabels";
import { TENSE_PROGRESS_RING_COLOR } from "@/lib/grammar/tenseTopicPresentation";
import { canAccessLevel } from "@/lib/topicAccess";
import { canAccessGrammarTopicOrExam } from "@/lib/topicItemAccess";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type TenseHubCardProps = {
  tense: EnglishTenseDefinition;
  timelineSelected?: boolean;
};

export function TenseHubCard({
  tense,
  timelineSelected = false,
}: TenseHubCardProps) {
  const locale = useLocale();
  const t = useTranslations("GrammarTenses");
  const tDashboard = useTranslations("Dashboard");
  useTopicItemAccessVersion();
  const passedExams = usePassedLevelExams();
  const curriculumTopic = getDashboardTopicById(tense.topicId);
  const levelUnlocked = curriculumTopic
    ? canAccessLevel(curriculumTopic.level, passedExams)
    : false;
  const locked = !levelUnlocked || !canAccessGrammarTopicOrExam(tense.topicId);
  const progress = Math.min(100, Math.max(0, useTopicProgress(tense.topicId)));
  const title = t(tense.titleKey);
  const subtitle =
    getDistinctSecondaryTitle(title, t(tense.subtitleKey)) ?? "";
  const englishSpeakText = tenseEnglishSpeakText(
    tense.titleKey,
    tense.subtitleKey,
    locale,
    t,
  );
  const lessonHref = `/grammar/${tense.topicId}/lesson`;
  const subjectButtonClassName = cn(
    "tense-hub-subject-button pointer-events-auto w-full",
  );

  return (
    <div
      className={cn(
        "relative h-full rounded-2xl",
        !locked &&
          cn(
            "z-0 transform-gpu transition-transform duration-200 ease-out will-change-transform",
            "focus-within:z-10 focus-within:scale-[1.03]",
            "motion-reduce:transition-none motion-reduce:focus-within:scale-100",
          ),
      )}
    >
      <DashboardProgressCard
        progress={progress}
        locked={locked}
        progressRingColor={TENSE_PROGRESS_RING_COLOR}
        progressAriaLabel={t("progressAria", { progress })}
        contentClassName={cn(
          "group/tense-card relative transition-shadow duration-200",
          timelineSelected && "ring-2 ring-sky-500/45",
        )}
      >
        <DashboardItemCardHeader
          indexBadge={null}
          progressWithTitle
          progressLabel={`%${progress}`}
          locked={locked}
          title={title}
          titleSecondary={dashboardItemTitleSecondary(subtitle, {
            speakText: englishSpeakText,
            speakButtonClassName: "relative z-[2] pointer-events-auto",
          })}
          description={<TenseCurriculumLevelBadge topicId={tense.topicId} />}
        />
        <CardFooter
          className={cn(
            dashboardItemCardFooterClass(2),
            "relative z-[2] mt-auto overflow-visible sm:grid-cols-1",
          )}
        >
          {locked ? (
            <EnglishUiHint
              hint={tDashboard("lessonHint")}
              wrapperClassName="w-full"
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled
                className={subjectButtonClassName}
              >
                <BookOpen className="text-current" aria-hidden />
                {<BoldMessageText text={tDashboard("lesson")} />}
              </Button>
            </EnglishUiHint>
          ) : (
            <EnglishUiHint
              hint={tDashboard("lessonHint")}
              wrapperClassName="w-full"
            >
              <ButtonLink
                href={lessonHref}
                variant="outline"
                size="sm"
                className={subjectButtonClassName}
                aria-label={t("openLessonAria", { title })}
              >
                <BookOpen className="text-current" aria-hidden />
                {<BoldMessageText text={tDashboard("lesson")} />}
              </ButtonLink>
            </EnglishUiHint>
          )}
        </CardFooter>
      </DashboardProgressCard>
    </div>
  );
}
