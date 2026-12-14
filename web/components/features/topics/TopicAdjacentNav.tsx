"use client";

import { ArrowDownLeft, ArrowDownRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import { skillLevelPath } from "@/lib/cefrPaths";
import {
  getAdjacentGrammarTopics,
  getGrammarTopicWorkshopHref,
} from "@/lib/topicNavigation";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type TopicAdjacentNavProps = {
  topicId: string;
};

export function TopicAdjacentNav({ topicId }: TopicAdjacentNavProps) {
  const t = useTranslations("Topic");
  const { previous, next } = getAdjacentGrammarTopics(topicId);
  const current = getDashboardTopicById(topicId);
  const backHref = current ? skillLevelPath("/grammar", current.level) : null;

  if (!next && !previous && !backHref) {
    return null;
  }

  return (
    <nav
      aria-label={t("topicAdjacentNavAria")}
      className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        {backHref ? (
          <ButtonLink href={backHref} variant="outline" className="gap-2">
            <ArrowDownLeft className="size-4" aria-hidden />
            {<BoldMessageText text={t("backToTopics")} />}
          </ButtonLink>
        ) : null}
        {previous ? (
          <ButtonLink
            href={getGrammarTopicWorkshopHref(previous, "lesson")}
            variant="outline"
            size="sm"
            className="gap-1.5"
            aria-label={`${t("previousTopic")}: ${previous.title}`}
          >
            <ArrowDownLeft className="size-4" aria-hidden />
            {<BoldMessageText text={t("previousTopic")} />}
          </ButtonLink>
        ) : null}
      </div>
      {next ? (
        <ButtonLink
          href={getGrammarTopicWorkshopHref(next, "lesson")}
          variant="outline"
          size="sm"
          className="gap-1.5"
          aria-label={`${t("nextTopic")}: ${next.title}`}
        >
          {<BoldMessageText text={t("nextTopic")} />}
          <ArrowDownRight className="size-4" aria-hidden />
        </ButtonLink>
      ) : null}
    </nav>
  );
}
