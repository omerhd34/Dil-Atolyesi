"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Sparkles, X } from "lucide-react";
import { AchievementIcon } from "@/components/features/achievements/AchievementIcon";
import { AchievementMilestoneRewards } from "@/components/features/achievements/AchievementMilestoneRewards";
import { AchievementProgressBar } from "@/components/features/achievements/AchievementProgressBar";
import { TenseAchievementActionButton } from "@/components/features/achievements/TenseAchievementActionButton";
import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import {
  ACHIEVEMENT_DIALOG_CONTENT_CLASS,
  ACHIEVEMENT_DIALOG_MILESTONE_REWARDS_CLASS,
  ACHIEVEMENT_DIALOG_PROGRESS_SECTION_CLASS,
} from "@/lib/achievements/achievementDialogLayout";
import { formatAchievementMilestoneAria } from "@/lib/achievements/milestoneAria";
import { canUseTenseAchievementAction } from "@/lib/achievements/tenseAchievementAccess";
import { tenseAchievementAction } from "@/lib/achievements/tenseAchievementActions";
import type { AchievementItemPayload } from "@/lib/achievements/types";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type AchievementDetailDialogProps = {
  item: AchievementItemPayload | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type AchievementDetailProgressProps = {
  progress: number;
  target: number;
  rewardLabel: string;
  milestones?: AchievementItemPayload["milestones"];
  formatReward: (xp: number) => string;
  formatMilestoneAria: (threshold: number, xp: number) => string;
};

function AchievementDetailProgress({
  progress,
  target,
  rewardLabel,
  milestones,
  formatReward,
  formatMilestoneAria,
}: AchievementDetailProgressProps) {
  return (
    <div className={ACHIEVEMENT_DIALOG_PROGRESS_SECTION_CLASS}>
      <AchievementProgressBar progress={progress} target={target} />
      {milestones?.length ? (
        <AchievementMilestoneRewards
          progress={progress}
          milestones={milestones}
          formatReward={formatReward}
          formatMilestoneAria={formatMilestoneAria}
          size="md"
          className={ACHIEVEMENT_DIALOG_MILESTONE_REWARDS_CLASS}
        />
      ) : (
        <p className="flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-300">
          <Sparkles className="size-4" aria-hidden />
          {rewardLabel}
        </p>
      )}
    </div>
  );
}

export function AchievementDetailDialog({
  item,
  open,
  onOpenChange,
}: AchievementDetailDialogProps) {
  const t = useTranslations("Achievements");
  const accessVersion = useTopicItemAccessVersion();

  const tenseAction =
    item?.category === "tenses" ? tenseAchievementAction(item.id) : null;
  const tenseActionAccessible = useMemo(() => {
    if (!tenseAction) {
      return false;
    }
    return canUseTenseAchievementAction(tenseAction);
  }, [tenseAction, accessVersion]);

  if (!item) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={ACHIEVEMENT_DIALOG_CONTENT_CLASS}>
        <DialogHeader className="w-full min-w-0 items-center gap-2.5 text-center sm:text-center xs:gap-3">
          <span className="mb-0.5 flex size-12 items-center justify-center rounded-2xl border border-(--glass-line) bg-(--glass-2)/50 xs:mb-1 xs:size-14">
            <AchievementIcon
              achievementId={item.id}
              className="size-6 xs:size-7"
            />
          </span>
          <DialogTitle className="w-full text-center text-base leading-snug xs:text-lg">
            <BoldMessageText
              text={t(`definitions.${item.id}.title`)}
              emphasisClassName="font-semibold text-foreground"
            />
          </DialogTitle>
          <DialogDescription className="w-full max-w-none px-0.5 text-pretty text-center text-xs leading-relaxed text-muted-foreground xs:text-sm sm:px-2">
            <BoldMessageText
              text={t(`definitions.${item.id}.description`)}
              emphasisClassName="font-semibold text-foreground"
            />
          </DialogDescription>
        </DialogHeader>

        {!item.completed ? (
          !item.active ? (
            <p className="text-center text-sm text-muted-foreground">
              <BoldMessageText text={t("competitionLeaderboardLockedHint")} />
            </p>
          ) : (
            <AchievementDetailProgress
              progress={item.progress}
              target={item.target}
              rewardLabel={t("rewardXp", { xp: item.rewardXp })}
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
            />
          )
        ) : (
          <p className="text-center text-sm font-medium text-emerald-700 dark:text-emerald-300">
            {<BoldMessageText text={t("completedBadge")} />}
          </p>
        )}

        <DialogFooter className="mt-auto flex w-full flex-col gap-2 pt-1 sm:flex-row sm:justify-center">
          {tenseAction ? (
            <TenseAchievementActionButton
              action={tenseAction}
              goToLessonLabel={t("goToLesson")}
              goToTenseMapLabel={t("goToTenseMap")}
              accessible={tenseActionAccessible}
              size="default"
              className="w-full sm:w-auto"
            />
          ) : null}
          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => onOpenChange(false)}
          >
            <X className="size-4" strokeWidth={2} aria-hidden />
            {<BoldMessageText text={t("dialogClose")} />}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
