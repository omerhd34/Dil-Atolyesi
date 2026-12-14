"use client";

import type { MouseEvent, PointerEvent } from "react";
import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import { AchievementIcon } from "@/components/features/achievements/AchievementIcon";
import { AchievementMilestoneRewards } from "@/components/features/achievements/AchievementMilestoneRewards";
import { AchievementProgressBar } from "@/components/features/achievements/AchievementProgressBar";
import { TenseAchievementActionButton } from "@/components/features/achievements/TenseAchievementActionButton";
import { CATEGORY_CARD_ACCENT } from "@/components/features/achievements/achievementCategoryStyles";
import { Button } from "@/components/ui/Button";
import { formatAchievementMilestoneAria } from "@/lib/achievements/milestoneAria";
import { canUseTenseAchievementAction } from "@/lib/achievements/tenseAchievementAccess";
import { tenseAchievementAction } from "@/lib/achievements/tenseAchievementActions";
import {
  ACHIEVEMENT_CARD_MILESTONE_REWARDS_CLASS,
  ACHIEVEMENT_CARD_PROGRESS_SECTION_CLASS,
} from "@/lib/achievements/achievementDialogLayout";
import { LOGIN_STREAK_ACHIEVEMENT_ID } from "@/lib/achievements/streakAchievements";
import type { AchievementItemPayload } from "@/lib/achievements/types";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type AchievementCardProps = {
  item: AchievementItemPayload;
  onOpen: (item: AchievementItemPayload) => void;
};

function stopCardOpen(event: MouseEvent | PointerEvent) {
  event.stopPropagation();
}

export function AchievementCard({ item, onOpen }: AchievementCardProps) {
  const t = useTranslations("Achievements");
  const accessVersion = useTopicItemAccessVersion();
  const showProgressBar = !item.completed && item.active;
  const category = item.category;
  const tenseAction =
    item.category === "tenses" ? tenseAchievementAction(item.id) : null;
  const tenseActionAccessible = useMemo(() => {
    if (!tenseAction) {
      return false;
    }
    return canUseTenseAchievementAction(tenseAction);
  }, [tenseAction, accessVersion]);

  const isLoginStreak = item.id === LOGIN_STREAK_ACHIEVEMENT_ID;
  const isCompetitionLocked = !item.active && !item.completed;

  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-stretch rounded-2xl border transition-colors",
        isLoginStreak ? "min-h-[13rem]" : "min-h-[12.5rem]",
        item.completed
          ? cn(
              "border-emerald-500/40 bg-gradient-to-br text-foreground shadow-md",
              CATEGORY_CARD_ACCENT[category],
            )
          : isCompetitionLocked
            ? "border-(--glass-line) bg-(--glass-2)/40 text-muted-foreground"
            : "border-(--glass-line) bg-(--glass-2)/40 hover:bg-(--glass-2)/60",
      )}
    >
      <Button
        type="button"
        variant="unstyled"
        data-btn-motion="off"
        onClick={() => onOpen(item)}
        className="flex w-full flex-1 flex-col items-stretch gap-3 rounded-2xl p-4 pb-0 text-left"
      >
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--glass-line) bg-(--glass-1)/60",
              item.completed && "border-white/20 bg-black/10",
            )}
          >
            <AchievementIcon achievementId={item.id} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-base font-semibold text-foreground">
              <BoldMessageText
                text={t(`definitions.${item.id}.title`)}
                emphasisClassName="font-semibold text-foreground"
              />
            </p>
            <p
              className={cn(
                "mt-1 text-sm text-muted-foreground",
                isLoginStreak
                  ? "min-h-[2.75rem] sm:line-clamp-none sm:min-h-0"
                  : "line-clamp-2 min-h-[2.5rem]",
              )}
            >
              <BoldMessageText
                text={t(`definitions.${item.id}.description`)}
                emphasisClassName="font-semibold text-foreground"
              />
            </p>
          </div>
        </div>

        <div
          className={cn(
            ACHIEVEMENT_CARD_PROGRESS_SECTION_CLASS,
            "mt-auto",
            item.milestones?.length ? "pb-4" : "pb-3",
            showProgressBar || item.milestones?.length || isCompetitionLocked
              ? "min-h-[2.75rem]"
              : "min-h-0",
          )}
        >
          {isCompetitionLocked ? (
            <p className="text-xs leading-snug text-muted-foreground">
              <BoldMessageText text={t("competitionLeaderboardLockedHint")} />
            </p>
          ) : showProgressBar ? (
            <AchievementProgressBar
              progress={item.progress}
              target={item.target}
            />
          ) : null}
          {item.milestones?.length ? (
            <AchievementMilestoneRewards
              progress={item.progress}
              milestones={item.milestones}
              formatReward={(xp) => t("rewardXp", { xp })}
              formatMilestoneAria={(threshold, xp) =>
                formatAchievementMilestoneAria(item, threshold, xp, {
                  gameMilestoneAria: (values) => t("gameMilestoneAria", values),
                  streakMilestoneAria: (values) =>
                    t("streakMilestoneAria", values),
                  energyMilestoneAria: (values) =>
                    t("energyMilestoneAria", values),
                  stylistMilestoneAria: (values) =>
                    t("stylistMilestoneAria", values),
                  vocabWordsMilestoneAria: (values) =>
                    t("vocabWordsMilestoneAria", values),
                  wordOfDayMilestoneAria: (values) =>
                    t("wordOfDayMilestoneAria", values),
                  questionsMilestoneAria: (values) =>
                    t("questionsMilestoneAria", values),
                  dailySentenceMilestoneAria: (values) =>
                    t("dailySentenceMilestoneAria", values),
                })
              }
              className={ACHIEVEMENT_CARD_MILESTONE_REWARDS_CLASS}
            />
          ) : null}
        </div>
      </Button>

      {tenseAction || !item.milestones?.length ? (
        <div className="flex items-center justify-between gap-2 px-4 pb-4">
          {!item.milestones?.length ? (
            <span className="inline-flex w-fit items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/12 px-2.5 py-1 text-xs font-semibold text-amber-900 dark:text-amber-100">
              <Sparkles className="size-3.5" aria-hidden />
              {<BoldMessageText text={t("rewardXp", { xp: item.rewardXp })} />}
            </span>
          ) : null}
          {tenseAction ? (
            <TenseAchievementActionButton
              action={tenseAction}
              goToLessonLabel={t("goToLesson")}
              goToTenseMapLabel={t("goToTenseMap")}
              accessible={tenseActionAccessible}
              className={cn("shrink-0", item.milestones?.length && "ms-auto")}
              onInteraction={stopCardOpen}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
