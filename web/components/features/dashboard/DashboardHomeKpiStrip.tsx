"use client";

import { useTranslations } from "next-intl";
import { BookMarked, Clock, Flame } from "lucide-react";
import { useKnownTenseCount } from "@/hooks/useKnownTenseCount";
import { useStreakQuery } from "@/hooks/useStreakQuery";
import { WORKSHOP_GRAMMAR_TIME_MAP_PATH } from "@/lib/workshopSectionRoutes";
import { useKnownVocabularyWordsQuery } from "@/store/api";
import { DashboardKpiStatCard } from "@/components/features/dashboard/DashboardKpiStatCard";
import { ENGLISH_TENSES } from "@/data/grammar/englishTenses";
import { useVocabularyUiStore } from "@/store/vocabularyUiStore";

const TENSE_TOTAL = Math.max(ENGLISH_TENSES.length, 1);

type DashboardHomeKpiStripProps = {
  vocabularyWordTotal: number;
};

export function DashboardHomeKpiStrip({
  vocabularyWordTotal,
}: DashboardHomeKpiStripProps) {
  const t = useTranslations("Dashboard");
  const { data: streak } = useStreakQuery();
  const { data: knownWords } = useKnownVocabularyWordsQuery();
  const knownTenseCount = useKnownTenseCount();
  const vocabularyLevel = useVocabularyUiStore((s) => s.selectedLevel);
  const currentStreak = streak?.currentStreak ?? 0;
  const longestStreak = streak?.longestStreak ?? 0;
  const streakBarMax = Math.max(longestStreak, currentStreak, 1);
  const knownWordCount = knownWords?.count ?? 0;
  const knownTenseValue = Math.min(knownTenseCount, TENSE_TOTAL);
  const tensePercent =
    TENSE_TOTAL <= 0
      ? 0
      : Math.min(100, Math.round((knownTenseValue / TENSE_TOTAL) * 100));

  return (
    <section
      aria-label={t("homeKpiAria")}
      className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3"
    >
      <DashboardKpiStatCard
        icon={Flame}
        title={t("progressStreakTitle")}
        titleInfo={t("progressStreakInfo")}
        value={String(currentStreak)}
        suffix={t("progressStreakSuffix")}
        progress={currentStreak}
        progressMax={streakBarMax}
        progressLabel={t("progressKpiRatioAria", {
          label: t("progressStreakTitle"),
          value: currentStreak,
          max: longestStreak,
        })}
        footer={t("progressStreakLongest", {
          count: longestStreak,
        })}
      />

      <DashboardKpiStatCard
        icon={BookMarked}
        href="/vocabulary/known-words"
        title={t("progressKnownWordsKpi")}
        titleInfo={t("progressKnownWordsKpiInfo")}
        trailing={vocabularyLevel}
        value={String(knownWordCount)}
        suffix={t("progressKnownWordsSuffix", { max: vocabularyWordTotal })}
        progress={knownWordCount}
        progressMax={vocabularyWordTotal}
        progressLabel={t("progressKpiRatioAria", {
          label: t("progressKnownWordsKpi"),
          value: knownWordCount,
          max: vocabularyWordTotal,
        })}
        footer={t("progressKnownWordsHint", { count: vocabularyWordTotal })}
      />

      <DashboardKpiStatCard
        icon={Clock}
        href={WORKSHOP_GRAMMAR_TIME_MAP_PATH}
        title={t("progressKnownTensesKpi")}
        titleInfo={t("progressKnownTensesKpiInfo")}
        trailing={t("progressKpiPercent", { percent: tensePercent })}
        value={String(knownTenseValue)}
        suffix={t("progressKnownTensesSuffix", { max: TENSE_TOTAL })}
        progress={knownTenseValue}
        progressMax={TENSE_TOTAL}
        progressLabel={t("progressKpiRatioAria", {
          label: t("progressKnownTensesKpi"),
          value: knownTenseValue,
          max: TENSE_TOTAL,
        })}
        footer={t("progressKnownTensesFooter", { count: TENSE_TOTAL })}
      />
    </section>
  );
}
