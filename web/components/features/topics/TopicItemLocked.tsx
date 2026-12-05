"use client";

import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TOPIC_BATCH_INTERVAL } from "@/data/combinedExercises";

export type TopicItemLockedKind = "topic" | "combined" | "levelExam" | "tense";

type TopicItemLockedProps = {
  kind: TopicItemLockedKind;
  index?: number;
};

export function TopicItemLocked({ kind, index }: TopicItemLockedProps) {
  const t = useTranslations("Topic");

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
