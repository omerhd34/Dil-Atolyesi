"use client";

import { useTranslations } from "next-intl";
import { BookOpen, Clock, Lock, PencilLine } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TOPIC_BATCH_INTERVAL } from "@/data/combinedExercises";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { getLessonViewRequiredMs } from "@/lib/topicProgressStorage";

export type TopicItemLockedKind =
  "topic" | "combined" | "levelExam" | "tense" | "lesson" | "exercises";

type TopicItemLockedProps = {
  kind: TopicItemLockedKind;
  index?: number;
  topicId?: string;
};

export function TopicItemLocked({
  kind,
  index,
  topicId,
}: TopicItemLockedProps) {
  const t = useTranslations("Topic");

  if (kind === "exercises" && topicId) {
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
          <PencilLine className="size-5" aria-hidden />
        </span>
        <h2 className="section-title">{t("exercisesLockedTitle")}</h2>
        <p className="page-subtitle mt-0">
          <BoldMessageText text={t("exercisesLockedBody")} />
        </p>
        <ButtonLink href={`/grammar/${topicId}/exercises`}>
          <PencilLine className="size-4" aria-hidden />
          {t("exercisesLockedCta")}
        </ButtonLink>
      </div>
    );
  }

  if (kind === "lesson" && topicId) {
    const minutes = Math.ceil(getLessonViewRequiredMs(topicId) / 60_000);
    return (
      <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
          <Clock className="size-5" aria-hidden />
        </span>
        <h2 className="section-title">{t("lessonLockedTitle")}</h2>
        <p className="page-subtitle mt-0">
          <BoldMessageText text={t("lessonLockedBody", { minutes })} />
        </p>
        <ButtonLink href={`/grammar/${topicId}/lesson`}>
          <BookOpen className="size-4" aria-hidden />
          {t("lessonLockedCta")}
        </ButtonLink>
      </div>
    );
  }

  const title =
    kind === "tense"
      ? t("tenseSequenceLockedTitle")
      : kind === "topic" && index != null
        ? t("topicItemLockedTitleTopic", { index })
        : kind === "combined" && index != null
          ? t("topicItemLockedTitleCombined", { index })
          : t("topicItemLockedTitleLevelExam");

  const body =
    kind === "tense"
      ? t("tenseSequenceLockedBody")
      : kind === "levelExam"
        ? t("topicItemLockedBodyLevelExam")
        : kind === "combined"
          ? t("topicItemLockedBodyCombined", { count: TOPIC_BATCH_INTERVAL })
          : t("topicItemLockedBody", { count: TOPIC_BATCH_INTERVAL });

  const backHref = kind === "tense" ? "/grammar/time-map" : "/grammar";
  const backLabel = kind === "tense" ? t("backToTenses") : t("backToTopics");

  return (
    <div className="workshop-card mx-auto max-w-lg space-y-4 text-center">
      <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300">
        <Lock className="size-5" aria-hidden />
      </span>
      <h2 className="section-title">{title}</h2>
      <p className="page-subtitle mt-0">{body}</p>
      <ButtonLink href={backHref} variant="outline">
        {backLabel}
      </ButtonLink>
    </div>
  );
}
