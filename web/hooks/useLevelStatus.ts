"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { EXERCISE_DRAFT_EVENT } from "@/lib/exerciseDraftStorage";
import { LEVEL_EXAM_PROGRESS_EVENT } from "@/lib/levelExamProgressStorage";
import { PASSED_LEVEL_EXAMS_CHANGED_EVENT } from "@/lib/levelExamStorage";
import {
  getActiveCefrLevel,
  getLevelSkillProgress,
  getLevelStatus,
  LEVEL_SKILL_KEYS,
  type LevelSkillProgress,
  type LevelStatus,
} from "@/lib/levelStatus";
import { LISTENING_PROGRESS_EVENT } from "@/lib/listeningProgressStorage";
import { READING_PROGRESS_EVENT } from "@/lib/readingProgressStorage";
import { SPEAKING_PROGRESS_EVENT } from "@/lib/speakingProgressStorage";
import { WRITING_PROGRESS_EVENT } from "@/lib/writingProgressStorage";
import { TOPIC_EXAM_DRAFT_EVENT } from "@/lib/topicExamDraftStorage";
import { TOPIC_PROGRESS_CHANGED_EVENT } from "@/lib/topicProgressStorage";
import { VOCABULARY_ACTIVITY_EVENT } from "@/lib/vocabularyActivityStorage";
import { usePassedLevelExams } from "@/hooks/usePassedLevelExams";
import { useKnownVocabularyWordsQuery } from "@/store/api";

export type { LevelSkillProgress, LevelStatus } from "@/lib/levelStatus";
export {
  computeLevelCompletionPercent,
  getLevelSkillProgress,
  getLevelStatus,
} from "@/lib/levelStatus";

export type LevelStatusWithSkills = LevelStatus & {
  skills: LevelSkillProgress[];
};

const LEVEL_STATUS_EVENTS = [
  TOPIC_PROGRESS_CHANGED_EVENT,
  TOPIC_EXAM_DRAFT_EVENT,
  EXERCISE_DRAFT_EVENT,
  LEVEL_EXAM_PROGRESS_EVENT,
  PASSED_LEVEL_EXAMS_CHANGED_EVENT,
  READING_PROGRESS_EVENT,
  LISTENING_PROGRESS_EVENT,
  WRITING_PROGRESS_EVENT,
  SPEAKING_PROGRESS_EVENT,
  VOCABULARY_ACTIVITY_EVENT,
  "storage",
] as const;

function subscribeNoop(): () => void {
  return () => {};
}

/** Sunucuda ve hydration sırasında false, sonrasında true. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

/**
 * İlerleme localStorage'dan okunduğu için sunucu onu göremez. Hydration
 * bitene kadar sunucuyla aynı (boş) durumu döndürürüz; aksi hâlde sunucu ve
 * istemci farklı HTML üretir.
 */
function emptyLevelStatus(): LevelStatusWithSkills {
  return {
    level: getActiveCefrLevel(),
    percent: 0,
    complete: false,
    skills: LEVEL_SKILL_KEYS.map((key) => ({ key, percent: 0 })),
  };
}

export function useLevelStatus(): LevelStatusWithSkills {
  const hydrated = useHydrated();
  const passedExams = usePassedLevelExams();
  const { data: knownWords } = useKnownVocabularyWordsQuery();
  const knownWordIds = useMemo(
    () => new Set((knownWords?.words ?? []).map((word) => word.id)),
    [knownWords],
  );
  const [storageVersion, setStorageVersion] = useState(0);

  useEffect(() => {
    function refresh() {
      setStorageVersion((version) => version + 1);
    }

    for (const name of LEVEL_STATUS_EVENTS) {
      window.addEventListener(name, refresh);
    }
    return () => {
      for (const name of LEVEL_STATUS_EVENTS) {
        window.removeEventListener(name, refresh);
      }
    };
  }, []);

  return useMemo(() => {
    if (!hydrated) {
      return emptyLevelStatus();
    }
    void storageVersion;
    const base = getLevelStatus(passedExams, knownWordIds);
    return {
      ...base,
      skills: getLevelSkillProgress(base.level, passedExams, knownWordIds),
    };
  }, [hydrated, passedExams, knownWordIds, storageVersion]);
}
