"use client";

import { useMemo, type ReactNode } from "react";
import {
  TopicItemLocked,
  type TopicItemLockedKind,
} from "@/components/features/topics/TopicItemLocked";
import {
  useGrammarExercisesDone,
  useGrammarLessonComplete,
} from "@/hooks/useGrammarLessonComplete";
import { useTopicItemAccessVersion } from "@/hooks/useTopicItemAccessVersion";
import { canAccessTenseInGroupSequence } from "@/lib/grammar/tenseSequenceAccess";
import { isTenseTopicId } from "@/lib/grammar/tenseAccess";
import {
  canAccessCombinedExercise,
  canAccessGrammarTopicOrExam,
  getTopicDisplayIndex,
} from "@/lib/topicItemAccess";

type TopicGrammarAccessGateProps = {
  children: ReactNode;
  topicId?: string;
  combinedId?: string;
  lockedKind: TopicItemLockedKind;
  displayIndex?: number;
  requireLessonTime?: boolean;
  requireExercises?: boolean;
  fallback?: ReactNode;
};

export function TopicGrammarAccessGate({
  children,
  topicId,
  combinedId,
  lockedKind,
  displayIndex,
  requireLessonTime = false,
  requireExercises = false,
  fallback = null,
}: TopicGrammarAccessGateProps) {
  const accessVersion = useTopicItemAccessVersion();
  const lessonComplete = useGrammarLessonComplete(topicId ?? "");
  const exercisesDone = useGrammarExercisesDone(topicId ?? "");

  const allowed = useMemo(() => {
    if (topicId) {
      return canAccessGrammarTopicOrExam(topicId);
    }
    if (combinedId) {
      return canAccessCombinedExercise(combinedId);
    }
    return false;
  }, [topicId, combinedId, accessVersion]);

  if (!allowed) {
    const index =
      displayIndex ?? (topicId ? getTopicDisplayIndex(topicId) : undefined);
    const kind =
      topicId &&
      isTenseTopicId(topicId) &&
      !canAccessTenseInGroupSequence(topicId)
        ? "tense"
        : lockedKind;
    return <TopicItemLocked kind={kind} index={index} />;
  }

  if (requireLessonTime && topicId) {
    if (lessonComplete === null) {
      return fallback;
    }
    if (!lessonComplete) {
      return <TopicItemLocked kind="lesson" topicId={topicId} />;
    }
  }

  if (requireExercises && topicId) {
    if (exercisesDone === null) {
      return fallback;
    }
    if (!exercisesDone) {
      return <TopicItemLocked kind="exercises" topicId={topicId} />;
    }
  }

  return children;
}
