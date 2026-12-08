"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/apiClient";
import type { AchievementsPayload } from "@/lib/achievements/types";
import { useAuthStore } from "@/store/authStore";

type AchievementsQueryState = {
  data: AchievementsPayload | undefined;
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useAchievementsQuery(): AchievementsQueryState {
  const accessToken = useAuthStore((s) => s.accessToken);
  const [data, setData] = useState<AchievementsPayload | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    if (!accessToken) {
      setData(undefined);
      setIsLoading(false);
      setIsError(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setIsError(false);
    setError(null);

    try {
      const payload = await apiRequest<AchievementsPayload>("/achievements", {
        accessToken,
      });
      setData(payload);
      const { usePointsStore } = await import("@/store/pointsStore");
      void usePointsStore.getState().fetchPoints({ force: true });
    } catch (fetchError) {
      setIsError(true);
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Başarılar yüklenemedi",
      );
    } finally {
      setIsLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const onProgress = () => {
      void refetch();
    };
    window.addEventListener("achievements-progress-changed", onProgress);
    return () => {
      window.removeEventListener("achievements-progress-changed", onProgress);
    };
  }, [refetch]);

  return { data, isLoading, isError, error, refetch };
}
