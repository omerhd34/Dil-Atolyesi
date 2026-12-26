"use client";

import { useEffect } from "react";
import { syncSectionUnlocks } from "@/lib/sectionEntry/storage";
import { useAuthStore } from "@/store/authStore";

export function useSectionUnlockSync(): void {
  const userId = useAuthStore((state) => state.user?.id);

  useEffect(() => {
    if (userId) {
      void syncSectionUnlocks(userId);
    }
  }, [userId]);
}
