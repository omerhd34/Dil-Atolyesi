"use client";

import { useEffect, useMemo, useState } from "react";
import { mergeTenseAchievementProgress } from "@/lib/achievements/mergeTenseAchievementProgress";
import type { AchievementsPayload } from "@/lib/achievements/types";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";

export function useAchievementsWithTenseProgress(
  data: AchievementsPayload | undefined,
): AchievementsPayload | undefined {
  const [progressVersion, setProgressVersion] = useState(0);

  useEffect(() => {
    const onChange = () => {
      setProgressVersion((version) => version + 1);
    };
    window.addEventListener(TOPIC_PROGRESS_CHANGED_EVENT, onChange);
    return () => {
      window.removeEventListener(TOPIC_PROGRESS_CHANGED_EVENT, onChange);
    };
  }, []);

  return useMemo(() => {
    if (!data) {
      return undefined;
    }
    return mergeTenseAchievementProgress(data);
  }, [data, progressVersion]);
}
