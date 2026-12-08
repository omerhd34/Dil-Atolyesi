"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/apiClient";
import type { RankingPeriodId } from "@/lib/rankings/constants";
import { useAuthStore } from "@/store/authStore";
import type { RankingsPayload } from "@/types/api";

type RankingsQueryState = {
  data: RankingsPayload | undefined;
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export function useRankingsQuery(period: RankingPeriodId): RankingsQueryState {
  const accessToken = useAuthStore((s) => s.accessToken);
  const [data, setData] = useState<RankingsPayload | undefined>();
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
      const params = new URLSearchParams({ period });
      const payload = await apiRequest<RankingsPayload>(
        `/rankings?${params.toString()}`,
        { accessToken },
      );
      setData(payload);
    } catch (fetchError) {
      setIsError(true);
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Sıralama yüklenemedi",
      );
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, period]);

  useEffect(() => {
    void refetch();
  }, [refetch]);

  return { data, isLoading, isError, error, refetch };
}
