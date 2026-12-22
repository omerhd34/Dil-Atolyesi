"use client";

import {
  Box,
  ChevronRight,
  Gauge,
  Hash,
  Link2,
  MapPin,
  Megaphone,
  Palette,
  Quote,
  Target,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/Badge";
import { DashboardProgressCard } from "@/components/features/dashboard/DashboardProgressCard";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import type { VocabularyWordClass } from "@/data/vocabulary";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { vocabularyWordClassPath } from "@/lib/vocabularyPaths";

export const VOCABULARY_WORD_CLASS_STYLE: Record<
  VocabularyWordClass,
  { icon: LucideIcon; iconClass: string; ring: string }
> = {
  verbs: {
    icon: Zap,
    iconClass:
      "bg-sky-500/15 text-sky-700 dark:bg-sky-400/20 dark:text-sky-100",
    ring: "#0ea5e9",
  },
  nouns: {
    icon: Box,
    iconClass:
      "bg-teal-500/15 text-teal-700 dark:bg-teal-400/20 dark:text-teal-100",
    ring: "#14b8a6",
  },
  adjectives: {
    icon: Palette,
    iconClass:
      "bg-rose-500/15 text-rose-700 dark:bg-rose-400/20 dark:text-rose-100",
    ring: "#f43f5e",
  },
  adverbs: {
    icon: Gauge,
    iconClass:
      "bg-orange-500/15 text-orange-800 dark:bg-orange-400/20 dark:text-orange-100",
    ring: "#f97316",
  },
  pronouns: {
    icon: UserRound,
    iconClass:
      "bg-violet-500/15 text-violet-800 dark:bg-violet-400/20 dark:text-violet-100",
    ring: "#8b5cf6",
  },
  prepositions: {
    icon: MapPin,
    iconClass:
      "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-100",
    ring: "#10b981",
  },
  conjunctions: {
    icon: Link2,
    iconClass:
      "bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-100",
    ring: "#6366f1",
  },
  determiners: {
    icon: Target,
    iconClass:
      "bg-yellow-500/20 text-yellow-800 dark:bg-yellow-400/20 dark:text-yellow-100",
    ring: "#eab308",
  },
  exclamations: {
    icon: Megaphone,
    iconClass:
      "bg-pink-500/15 text-pink-700 dark:bg-pink-400/20 dark:text-pink-100",
    ring: "#ec4899",
  },
  numbers: {
    icon: Hash,
    iconClass:
      "bg-cyan-500/15 text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-100",
    ring: "#06b6d4",
  },
  phrases: {
    icon: Quote,
    iconClass:
      "bg-lime-500/20 text-lime-800 dark:bg-lime-400/20 dark:text-lime-100",
    ring: "#84cc16",
  },
};

type VocabularyWordClassCardProps = {
  wordClass: VocabularyWordClass;
  wordCount: number;
  levelCount: number;
  percent: number;
};

export function VocabularyWordClassCard({
  wordClass,
  wordCount,
  levelCount,
  percent,
}: VocabularyWordClassCardProps) {
  const t = useTranslations("Dashboard");
  const style = VOCABULARY_WORD_CLASS_STYLE[wordClass];
  const Icon = style.icon;
  const title = t(`vocabularyWordClasses.${wordClass}.title`);
  const name = t(`vocabularyWordClasses.${wordClass}.name`);
  const available = wordCount > 0;

  const card = (
    <DashboardProgressCard
      progress={available ? percent : 0}
      locked={!available}
      progressRingColor={style.ring}
      progressAriaLabel={t("vocabularyWordClassProgressAria", {
        name: title,
        progress: available ? percent : 0,
      })}
      contentClassName="gap-3 p-5"
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl",
            style.iconClass,
          )}
        >
          <Icon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <p className="text-xl font-semibold tracking-tight text-brand-950 dark:text-brand-50">
              <BoldMessageText text={name} />
            </p>
            {available ? (
              <Badge variant="secondary" className="shrink-0 tabular-nums">
                <BoldMessageText
                  text={t("vocabularyWordClassLevelCount", {
                    count: levelCount,
                  })}
                />
              </Badge>
            ) : null}
          </div>
          <p className="text-sm text-brand-600 dark:text-brand-400">{title}</p>
        </div>
      </div>

      <p className="line-clamp-3 text-sm text-brand-600 dark:text-brand-400">
        <BoldMessageText text={t(`vocabularyWordClasses.${wordClass}.blurb`)} />
      </p>

      <div className="mt-auto flex items-center justify-between gap-3">
        {available ? (
          <>
            <p className="text-sm font-medium text-brand-800 dark:text-brand-200">
              <BoldMessageText
                text={t("vocabularyLevelWordCount", { count: wordCount })}
              />
            </p>
            <span className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums text-brand-800 dark:text-brand-100">
              <BoldMessageText
                text={t("vocabularyLevelProgress", { progress: percent })}
              />
              <ChevronRight className="size-4 text-brand-500" aria-hidden />
            </span>
          </>
        ) : (
          <Badge
            variant="outline"
            className="text-brand-600 dark:text-brand-300"
          >
            <BoldMessageText text={t("vocabularyWordClassSoon")} />
          </Badge>
        )}
      </div>
    </DashboardProgressCard>
  );

  if (!available) {
    return (
      <div
        className="block h-full cursor-default rounded-2xl"
        aria-disabled="true"
      >
        {card}
      </div>
    );
  }

  return (
    <Link
      href={vocabularyWordClassPath(wordClass)}
      className="block h-full rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      aria-label={t("vocabularyWordClassOpenAria", { name: title })}
    >
      {card}
    </Link>
  );
}
