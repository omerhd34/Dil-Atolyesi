"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";

type EarnedXp = Partial<Record<string, number>>;

export function useEarnedXp(
  scope: string | null,
  active: boolean,
): EarnedXp | undefined {
  const userId = useAuthStore((state) => state.user?.id);
  const key = userId && scope ? `${userId}/${scope}` : null;
  const [result, setResult] = useState<{
    key: string;
    earned: EarnedXp;
  } | null>(null);

  useEffect(() => {
    if (!active || !key || !scope) {
      return;
    }
    let cancelled = false;
    apiRequest<{ earned: EarnedXp }>(
      `/points/earned?scope=${encodeURIComponent(scope)}`,
      { accessToken: useAuthStore.getState().accessToken },
    )
      .then(({ earned }) => {
        if (!cancelled) {
          setResult({ key, earned });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [active, key, scope]);

  return result && result.key === key ? result.earned : undefined;
}
