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
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { useTopicProgress } from "@/hooks/useTopicProgress";
import { Link } from "@/i18n/navigation";
import { tenseEnglishSpeakText } from "@/lib/grammar/tenseBilingualLabels";
import { canAccessTenseInGroupSequence } from "@/lib/grammar/tenseSequenceAccess";
import { TENSE_PROGRESS_RING_COLOR } from "@/lib/grammar/tenseTopicPresentation";
import { cn } from "@/lib/utils";

type TenseHubCardProps = {
  tense: EnglishTenseDefinition;
  timelineSelected?: boolean;
  onTimelineSelect?: (slug: EnglishTenseDefinition["slug"]) => void;
};

export function TenseHubCard({
  tense,
  timelineSelected = false,
  onTimelineSelect,
}: TenseHubCardProps) {
  const locale = useLocale();
  const t = useTranslations("GrammarTenses");
  const tDashboard = useTranslations("Dashboard");
  useTopicItemAccessVersion();
  const locked = !canAccessTenseInGroupSequence(tense.topicId);
  const progress = Math.min(100, Math.max(0, useTopicProgress(tense.topicId)));
  const title = t(tense.titleKey);
  const subtitle = t(tense.subtitleKey);
  const englishSpeakText = tenseEnglishSpeakText(
    tense.titleKey,
    tense.subtitleKey,
    locale,
    t,
  );
  const lessonHref = `/grammer/${tense.topicId}/lesson`;
  const pickForTimeline = Boolean(onTimelineSelect);
  const subjectButtonClassName = cn(
    "tense-hub-subject-button pointer-events-auto w-full",
  );

  const selectForTimeline = () => {
    if (pickForTimeline && !locked) {
      onTimelineSelect?.(tense.slug);
    }
  };

  return (
    <div
      className={cn(
        "relative h-full rounded-2xl",
        !locked &&
          cn(
            "z-0 transform-gpu transition-transform duration-200 ease-out will-change-transform",
            "hover:z-10 hover:scale-[1.03]",
            "focus-within:z-10 focus-within:scale-[1.03]",
            "motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-within:scale-100",
          ),
      )}
    >
      {!pickForTimeline && !locked ? (
        <Link
          href={lessonHref}
          className={cn(
            "absolute inset-0 z-1 rounded-2xl",
            "focus-visible:ring-2 focus-visible:ring-sky-500/80 focus-visible:ring-offset-2 focus-visible:outline-none",
          )}
          aria-label={t("openLessonAria", { title })}
        />
      ) : null}

      <DashboardProgressCard
        progress={progress}
        locked={locked}
        progressRingColor={TENSE_PROGRESS_RING_COLOR}
        progressAriaLabel={t("progressAria", { progress })}
        contentClassName={cn(
          "group/tense-card relative transition-shadow duration-200",
          pickForTimeline && timelineSelected && "ring-2 ring-sky-500/45",
          !locked && "cursor-pointer",
        )}
      >
        <div
          className={cn(pickForTimeline && !locked && "cursor-pointer")}
          onClick={selectForTimeline}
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
        </div>
        <CardFooter
          className={cn(
            dashboardItemCardFooterClass(2),
            "relative z-[2] mt-auto overflow-visible sm:grid-cols-1",
          )}
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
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
                {tDashboard("lesson")}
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
                onClick={(event) => event.stopPropagation()}
              >
                <BookOpen className="text-current" aria-hidden />
                {tDashboard("lesson")}
              </ButtonLink>
            </EnglishUiHint>
          )}
        </CardFooter>
      </DashboardProgressCard>
    </div>
  );
}
