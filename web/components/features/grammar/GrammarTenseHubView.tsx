"use client";

import { BookOpen, ClipboardCheck, PencilLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { TopicGrammarAccessGate } from "@/components/features/topics/TopicGrammarAccessGate";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EnglishUiHint } from "@/components/ui/EnglishUiHint";
import type { EnglishTenseDefinition } from "@/data/grammar/englishTenses";
import { useTopicProgress } from "@/hooks/useTopicProgress";
import { WORKSHOP_GRAMMER_TENSES_PATH } from "@/lib/workshopSectionRoutes";
import { cn } from "@/lib/utils";

type GrammarTenseHubViewProps = {
  tense: EnglishTenseDefinition;
};

export function GrammarTenseHubView({ tense }: GrammarTenseHubViewProps) {
  const t = useTranslations("GrammarTenses");
  const tDash = useTranslations("Dashboard");
  const progress = Math.min(100, Math.max(0, useTopicProgress(tense.topicId)));
  const title = t(tense.titleKey);
  const subtitle = t(tense.subtitleKey);
  const groupLabel = t(`group.${tense.group}`);

  return (
    <TopicGrammarAccessGate topicId={tense.topicId} lockedKind="tense">
      <div className="space-y-6">
        <ButtonLink
          href={WORKSHOP_GRAMMER_TENSES_PATH}
          variant="ghost"
          size="sm"
          className="h-auto px-0 text-muted-foreground hover:text-foreground"
        >
          {t("backToList")}
        </ButtonLink>

        <header className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            {groupLabel}
          </p>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle mt-0 max-w-2xl" lang="en">
            {subtitle}
          </p>
        </header>

        <div className="workshop-card max-w-xl space-y-4">
          <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
            <span>{t("progressLabel")}</span>
            <span className="text-emerald-600 dark:text-emerald-400">
              %{progress}
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-(--glass-line)"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t("progressAria", { progress })}
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className={cn("grid grid-cols-1 gap-2 pt-2 sm:grid-cols-3")}>
            <EnglishUiHint hint={tDash("lessonHint")} wrapperClassName="w-full">
              <ButtonLink
                href={`/grammer/${tense.topicId}/lesson`}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <BookOpen className="text-current" aria-hidden />
                {tDash("lesson")}
              </ButtonLink>
            </EnglishUiHint>
            <EnglishUiHint
              hint={tDash("exercisesHint")}
              wrapperClassName="w-full"
            >
              <ButtonLink
                href={`/grammer/${tense.topicId}/exercises`}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <PencilLine className="text-current" aria-hidden />
                {tDash("exercises")}
              </ButtonLink>
            </EnglishUiHint>
            <EnglishUiHint
              hint={tDash("topicExamHint")}
              wrapperClassName="w-full"
            >
              <ButtonLink
                href={`/grammer/${tense.topicId}/exam`}
                size="sm"
                className="w-full"
              >
                <ClipboardCheck className="text-current" aria-hidden />
                {tDash("topicExam")}
              </ButtonLink>
            </EnglishUiHint>
          </div>
        </div>
      </div>
    </TopicGrammarAccessGate>
  );
}
