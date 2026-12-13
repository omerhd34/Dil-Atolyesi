"use client";

import { useTranslations } from "next-intl";
import {
  BookOpen,
  ClipboardCheck,
  Clock3,
  Lock,
  PencilLine,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CardFooter } from "@/components/ui/Card";
import type { DashboardTopic } from "@/data/grammar/dashboardTopics";
import {
  useGrammarExercisesDone,
  useGrammarLessonComplete,
} from "@/hooks/useGrammarLessonComplete";
import { useTopicProgress } from "@/hooks/useTopicProgress";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { EnglishUiHint } from "@/components/ui/EnglishUiHint";
import {
  DashboardItemCardHeader,
  dashboardItemDescription,
  dashboardItemTitleSecondary,
} from "@/components/features/dashboard/DashboardItemCardHeader";
import {
  DashboardProgressCard,
  dashboardItemCardFooterClass,
} from "@/components/features/dashboard/DashboardProgressCard";
import { getTenseByTopicId } from "@/lib/grammar/tenseAccess";
import {
  TENSE_CARD_SURFACE_CLASS,
  TENSE_PROGRESS_RING_COLOR,
  TENSES_HUB_BADGE_CLASS,
} from "@/lib/grammar/tenseTopicPresentation";
import { isTensesHubTopic } from "@/lib/grammar/tensesHubTopics";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
type TopicCardProps = {
  topic: DashboardTopic;
  index: number;
  locked?: boolean;
};

export function TopicCard({ topic, index, locked = false }: TopicCardProps) {
  const t = useTranslations("Dashboard");
  const progress = Math.min(100, Math.max(0, useTopicProgress(topic.id)));
  const titleEng = getDistinctSecondaryTitle(topic.title, topic.titleEng);
  const titleEx = getDistinctSecondaryTitle(topic.titleEng, topic.titleEx);
  const tense = getTenseByTopicId(topic.id);
  const showTensesHubBadge = Boolean(tense) || isTensesHubTopic(topic.id);
  const practiceLocked = useGrammarLessonComplete(topic.id) === false;
  const exercisesDone = useGrammarExercisesDone(topic.id);
  const examLocked = practiceLocked || exercisesDone === false;

  return (
    <DashboardProgressCard
      progress={progress}
      locked={locked}
      progressRingColor={
        showTensesHubBadge ? TENSE_PROGRESS_RING_COLOR : undefined
      }
      progressAriaLabel={
        showTensesHubBadge
          ? t("tenseTopicProgressAria", { progress })
          : t("topicProgressAria", { progress })
      }
      contentClassName={
        showTensesHubBadge ? TENSE_CARD_SURFACE_CLASS : undefined
      }
    >
      <DashboardItemCardHeader
        indexBadge={
          showTensesHubBadge ? (
            <Badge variant="outline" className={TENSES_HUB_BADGE_CLASS}>
              <Clock3 className="size-3 shrink-0" strokeWidth={2} aria-hidden />
              {<BoldMessageText text={t("tensesHubLabel")} />}
            </Badge>
          ) : index > 0 ? (
            <Badge variant="secondary">
              {<BoldMessageText text={t("topicLabel", { index })} />}
            </Badge>
          ) : null
        }
        progressLabel={`%${progress}`}
        locked={locked}
        title={topic.title}
        titleSecondary={titleEng ? dashboardItemTitleSecondary(titleEng) : null}
        description={titleEx ? dashboardItemDescription(titleEx) : null}
      />

      <CardFooter className={dashboardItemCardFooterClass(3)}>
        {locked ? (
          <>
            <EnglishUiHint hint={t("lessonHint")} wrapperClassName="w-full">
              <Button type="button" variant="outline" size="sm" disabled>
                <BookOpen className="text-current" aria-hidden />
                {<BoldMessageText text={t("lesson")} />}
              </Button>
            </EnglishUiHint>
            <EnglishUiHint hint={t("exercisesHint")} wrapperClassName="w-full">
              <Button type="button" variant="outline" size="sm" disabled>
                <PencilLine className="text-current" aria-hidden />
                {<BoldMessageText text={t("exercises")} />}
              </Button>
            </EnglishUiHint>
            <EnglishUiHint hint={t("topicExamHint")} wrapperClassName="w-full">
              <Button type="button" size="sm" disabled>
                <ClipboardCheck className="text-current" aria-hidden />
                {<BoldMessageText text={t("topicExam")} />}
              </Button>
            </EnglishUiHint>
          </>
        ) : (
          <>
            <EnglishUiHint hint={t("lessonHint")} wrapperClassName="w-full">
              <ButtonLink
                href={`/grammar/${topic.id}/lesson`}
                variant="outline"
                size="sm"
              >
                <BookOpen className="text-current" aria-hidden />
                {<BoldMessageText text={t("lesson")} />}
              </ButtonLink>
            </EnglishUiHint>
            <EnglishUiHint hint={t("exercisesHint")} wrapperClassName="w-full">
              {practiceLocked ? (
                <Button type="button" variant="outline" size="sm" disabled>
                  <Lock className="text-current" aria-hidden />
                  {<BoldMessageText text={t("exercises")} />}
                </Button>
              ) : (
                <ButtonLink
                  href={`/grammar/${topic.id}/exercises`}
                  variant="outline"
                  size="sm"
                >
                  <PencilLine className="text-current" aria-hidden />
                  {<BoldMessageText text={t("exercises")} />}
                </ButtonLink>
              )}
            </EnglishUiHint>
            <EnglishUiHint hint={t("topicExamHint")} wrapperClassName="w-full">
              {examLocked ? (
                <Button type="button" size="sm" disabled>
                  <Lock className="text-current" aria-hidden />
                  {<BoldMessageText text={t("topicExam")} />}
                </Button>
              ) : (
                <ButtonLink href={`/grammar/${topic.id}/exam`} size="sm">
                  <ClipboardCheck className="text-current" aria-hidden />
                  {<BoldMessageText text={t("topicExam")} />}
                </ButtonLink>
              )}
            </EnglishUiHint>
          </>
        )}
      </CardFooter>
    </DashboardProgressCard>
  );
}
