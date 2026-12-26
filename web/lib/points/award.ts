import { showXpReward } from "@/lib/points/showXpReward";
import type { PointsEventReason } from "@/lib/points/reasons";

export type AwardPointsActivityResult = {
  awarded: boolean;
  amount: number;
  activityRecorded?: boolean;
};

let awardChain: Promise<void> = Promise.resolve();

const SILENT_XP_REASONS: ReadonlySet<PointsEventReason> = new Set([
  "VOCABULARY_WORDS_TIME",
]);

export type AwardPointsActivityOptions = {
  showXpOverlay?: boolean;
  refreshAchievements?: boolean;
};

export async function awardPointsActivityAsync(
  reason: PointsEventReason,
  sourceKey: string,
  correctCount?: number,
  exerciseType?: string,
  options?: AwardPointsActivityOptions,
): Promise<AwardPointsActivityResult | null> {
  if (typeof window === "undefined") {
    return null;
  }

  const run = async (): Promise<AwardPointsActivityResult | null> => {
    const { useAuthStore } = await import("@/store/authStore");
    const token = useAuthStore.getState().accessToken;
    if (!token) {
      return null;
    }

    const { apiRequest } = await import("@/lib/apiClient");
    try {
      const data = await apiRequest<AwardPointsActivityResult>(
        "/points/record",
        {
          method: "POST",
          accessToken: token,
          body: {
            reason,
            sourceKey,
            ...(correctCount !== undefined ? { correctCount } : {}),
            ...(exerciseType ? { exerciseType } : {}),
          },
        },
      );
      if (data.activityRecorded) {
        const { usePointsStore } = await import("@/store/pointsStore");
        void usePointsStore.getState().fetchPoints({ force: true });
        const { useStreakStore } = await import("@/store/streakStore");
        void useStreakStore.getState().fetchStreak({ force: true });
        const { useNrgStore } = await import("@/store/nrgStore");
        void useNrgStore.getState().fetchState();
      }
      if (data.awarded) {
        if (data.amount > 0) {
          const { usePointsStore } = await import("@/store/pointsStore");
          if (
            options?.showXpOverlay !== false &&
            !SILENT_XP_REASONS.has(reason)
          ) {
            showXpReward(data.amount);
          }
          usePointsStore.getState().applyXpDelta(data.amount);
          void usePointsStore.getState().fetchPoints({ force: true });
          const { useStreakStore } = await import("@/store/streakStore");
          void useStreakStore.getState().fetchStreak({ force: true });
          const { useNrgStore } = await import("@/store/nrgStore");
          void useNrgStore.getState().fetchState();
        }
        if (options?.refreshAchievements) {
          window.dispatchEvent(
            new CustomEvent("achievements-progress-changed"),
          );
        }
      }
      return data;
    } catch {
      return null;
    }
  };

  const resultPromise = awardChain.then(run);
  awardChain = resultPromise.then(() => undefined);
  return resultPromise;
}

export function awardPointsActivity(
  reason: PointsEventReason,
  sourceKey: string,
  correctCount?: number,
  exerciseType?: string,
  options?: AwardPointsActivityOptions,
): void {
  void awardPointsActivityAsync(
    reason,
    sourceKey,
    correctCount,
    exerciseType,
    options,
  );
}
