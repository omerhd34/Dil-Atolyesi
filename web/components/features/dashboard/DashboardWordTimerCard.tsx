"use client";

import { useTranslations } from "next-intl";
import { ClipboardCheck, Timer } from "lucide-react";
import {
  useStudiedTodayVocabularyWordsQuery,
  useVocabularyLearnQuotaQuery,
  useVocabularyQuizQuery,
} from "@/store/api";
import { DashboardKpiStatCard } from "@/components/features/dashboard/DashboardKpiStatCard";
import {
  StartStudyTimerButton,
  useStudyCycleOpen,
} from "@/components/features/vocabulary/StartStudyTimerButton";
import { CancelStudyTimerButton } from "@/components/features/vocabulary/CancelStudyTimerButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WORKSHOP_VOCABULARY_PATH } from "@/lib/workshopSectionRoutes";
import { useCountdown } from "@/hooks/useCountdown";
import { formatDurationHms } from "@/lib/formatDuration";
import {
  BYPASS_LEARN_WORD_LOCK,
  LEARN_WORD_PERIOD_LIMIT,
} from "@/lib/vocabularyLimits";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type DashboardWordTimerCardProps = {
  className?: string;
};

export function DashboardWordTimerCard({
  className,
}: DashboardWordTimerCardProps) {
  const t = useTranslations("Dashboard");
  const { data: quota } = useVocabularyLearnQuotaQuery();
  const { data: quiz } = useVocabularyQuizQuery();
  const { data: studiedToday } = useStudiedTodayVocabularyWordsQuery();
  const dueCount = quiz?.dueCount ?? 0;
  const pending = quota?.pendingStudyCount ?? 0;
  const learnLimit =
    quota?.learnLimit ?? quota?.dailyLearnLimit ?? LEARN_WORD_PERIOD_LIMIT;
  const remainingMs = useCountdown(quota?.lockedUntil);
  const isLocked =
    !BYPASS_LEARN_WORD_LOCK && Boolean(quota?.lockedUntil) && remainingMs > 0;
  const cancellableCount = studiedToday?.cancellableCount ?? 0;
  const { open: cycleOpen, ready: cycleKnown } = useStudyCycleOpen();
  const startBlocked = cycleKnown && cycleOpen && pending > 0;
  const timerFooter = isLocked
    ? t("wordTimerRemaining", { time: formatDurationHms(remainingMs) })
    : cancellableCount > 0
      ? t("studyTimerActiveHint", { count: cancellableCount })
      : pending > 0 && startBlocked
        ? t("studyTimerBlockedHint", { count: pending })
        : pending > 0
          ? t("studyTimerPendingHint", { count: pending })
          : dueCount > 0
            ? t("quizCardReady", { count: dueCount })
            : t("wordTimerKpiHint");
  const timerStatus = isLocked
    ? t("wordTimerStatusLocked")
    : cancellableCount > 0
      ? t("wordTimerStatusActive")
      : pending > 0
        ? t("wordTimerStatusPending")
        : dueCount > 0
          ? t("wordTimerStatusQuiz")
          : t("wordTimerStatusIdle");
  const showActions = cancellableCount > 0 || dueCount > 0 || pending > 0;

  return (
    <DashboardKpiStatCard
      icon={Timer}
      title={t("wordTimer")}
      titleInfo={t("wordTimerInfo")}
      trailing={timerStatus}
      value={String(pending)}
      suffix={`/${learnLimit}`}
      progress={pending}
      progressMax={learnLimit}
      progressLabel={t("wordTimerQuota", {
        selected: pending,
        limit: learnLimit,
      })}
      footer={<BoldMessageText text={timerFooter} />}
      href={WORKSHOP_VOCABULARY_PATH}
      className={className}
    >
      {showActions ? (
        <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
          <CancelStudyTimerButton />
          <StartStudyTimerButton />
          {dueCount > 0 ? (
            <ButtonLink href="/vocabulary/exam" variant="ghost" size="xs">
              <ClipboardCheck className="size-3.5 text-current" aria-hidden />
              <BoldMessageText text={t("quizCardCta")} />
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
    </DashboardKpiStatCard>
  );
}
