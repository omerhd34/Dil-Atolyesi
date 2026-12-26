"use client";

import {
  ArrowDownRight,
  ClipboardCheck,
  Lock,
  PencilLine,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { SectionEntryButton } from "@/components/features/entry/SectionEntryLink";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import {
  useGrammarExercisesDone,
  useGrammarPendingWork,
} from "@/hooks/useGrammarExercisesDone";
import {
  getAdjacentGrammarTopics,
  getGrammarTopicWorkshopHref,
} from "@/lib/topicNavigation";
import { grammarTopicEntry } from "@/lib/sectionEntry/grammar";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type TopicAdjacentNavProps = {
  topicId: string;
  activeTab: "lesson" | "exam";
};

export function TopicAdjacentNav({
  topicId,
  activeTab,
}: TopicAdjacentNavProps) {
  const t = useTranslations("Topic");
  const { next } = getAdjacentGrammarTopics(topicId);
  const current = getDashboardTopicById(topicId);
  const exercisesDone = useGrammarExercisesDone(topicId);
  const { exercisesPending, testPending } = useGrammarPendingWork(topicId);
  const isRegularTopic = Boolean(current && !current.isExam);
  const showExercises = isRegularTopic && exercisesPending;
  const showTest = isRegularTopic && testPending && activeTab !== "exam";

  if (!next && !showExercises && !showTest) {
    return null;
  }

  return (
    <nav
      aria-label={t("topicAdjacentNavAria")}
      className="flex flex-wrap items-center gap-2 border-t border-border pt-6"
    >
      {showExercises ? (
        <ButtonLink
          href={`/grammar/${topicId}/exercises`}
          variant="outline"
          size="sm"
          className="gap-1.5"
        >
          <PencilLine className="size-4" aria-hidden />
          {<BoldMessageText text={t("exercises")} />}
        </ButtonLink>
      ) : null}
      {showTest && exercisesDone ? (
        <ButtonLink
          href={`/grammar/${topicId}/exam`}
          variant="outline"
          size="sm"
          className="gap-1.5"
        >
          <ClipboardCheck className="size-4" aria-hidden />
          {<BoldMessageText text={t("topicExamTab")} />}
        </ButtonLink>
      ) : showTest ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5"
          title={t("exercisesLockedTitle")}
          disabled
        >
          <Lock className="size-4" aria-hidden />
          {<BoldMessageText text={t("topicExamTab")} />}
        </Button>
      ) : null}
      {next ? (
        <SectionEntryButton
          entry={grammarTopicEntry(next.id)}
          href={getGrammarTopicWorkshopHref(next, "lesson")}
          variant="outline"
          size="sm"
          className="ml-auto gap-1.5"
          aria-label={`${t("nextTopic")}: ${next.title}`}
        >
          {<BoldMessageText text={t("nextTopic")} />}
          <ArrowDownRight className="size-4" aria-hidden />
        </SectionEntryButton>
      ) : null}
    </nav>
  );
}
