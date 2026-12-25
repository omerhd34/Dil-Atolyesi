"use client";

import { useTranslations } from "next-intl";
import { Check, ArrowRight, GraduationCap, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { Link } from "@/i18n/navigation";
import type {
  LearningExamStep,
  LearningStepState,
} from "@/lib/grammar/learningPath";
import { getNextLevel } from "@/lib/topicAccess";

type LearningPathExamProps = {
  step: LearningExamStep;
  state: LearningStepState;
};

export function LearningPathExam({ step, state }: LearningPathExamProps) {
  const t = useTranslations("Dashboard");
  const { level, id } = step.topic;
  const nextLevel = getNextLevel(level);
  const href = `/grammar/${id}/exercises`;

  return (
    <Card className="path-tone-exam relative z-1 mx-auto w-full max-w-2xl flex-row flex-wrap items-center gap-x-5 gap-y-4 p-5 sm:p-6">
      <span className="path-tile size-16 rounded-[18px]">
        {state.done ? (
          <Check className="size-8" strokeWidth={3} aria-hidden />
        ) : (
          <GraduationCap className="size-8" aria-hidden />
        )}
      </span>
      <div className="min-w-0 flex-1 basis-48">
        <h2 className="text-2xl font-bold tracking-tight text-brand-950 dark:text-brand-100">
          {t("examTitle", { level })}
        </h2>
        <p className="text-base text-brand-700 dark:text-brand-300">
          {nextLevel
            ? t("examSubtitle", { nextLevel })
            : t("examSubtitleFinal")}
        </p>
        <p className="mt-1 flex gap-3 text-sm font-semibold tabular-nums">
          <span className="text-(--tone-ink)">
            {state.done
              ? t("examPassed")
              : t("examProgress", { progress: state.percent })}
          </span>
          <span className="text-amber-800 dark:text-amber-300">
            {t("pathXp", { xp: step.xp })}
          </span>
        </p>
      </div>
      {state.locked ? (
        <Button className="w-full sm:w-auto" disabled>
          <Lock aria-hidden />
          {t("locked")}
        </Button>
      ) : state.done ? (
        <ButtonLink href={href} className="w-full sm:w-auto">
          {t("examRetakeCta")}
        </ButtonLink>
      ) : (
        <Link href={href} className="path-cta w-full sm:w-auto">
          {t("pathExamStart")}
          <span className="path-cta__icon" aria-hidden>
            <ArrowRight className="size-4" strokeWidth={2.75} />
          </span>
        </Link>
      )}
    </Card>
  );
}
