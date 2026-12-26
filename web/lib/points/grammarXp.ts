import type { ExerciseType } from "@/data/grammar/types";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";
import {
  availableExerciseTypes,
  availableTestParts,
} from "@/lib/grammar/topicWork";
import type { PointsEventReason } from "@/lib/points/reasons";

export const GRAMMAR_TOPIC_XP = 100;
export const GRAMMAR_REVIEW_XP = 100;

const TEST_SHARE = 0.4;

export type GrammarTopicXp = {
  total: number;
  exercises: Partial<Record<ExerciseType, number>>;
  test: number;
};

export function getGrammarTopicXp(topicId: string): GrammarTopicXp {
  const types = availableExerciseTypes(topicId);
  const hasTest = availableTestParts(topicId).length > 0;
  if (types.length === 0 && !hasTest) {
    return { total: 0, exercises: {}, test: 0 };
  }

  const total = GRAMMAR_TOPIC_XP;
  const test = !hasTest
    ? 0
    : types.length === 0
      ? total
      : Math.round(total * TEST_SHARE);
  const pool = total - test;
  const base = types.length > 0 ? Math.floor(pool / types.length) : 0;
  const extra = types.length > 0 ? pool % types.length : 0;

  return {
    total,
    exercises: Object.fromEntries(
      types.map((type, index) => [type, base + (index < extra ? 1 : 0)]),
    ),
    test,
  };
}

const EXERCISE_KEY =
  /^grammar:exercise-type:(combined:[^:~]+|[^:~]+):([a-z_]+)(?:~m\d+)?$/;
const TEST_KEY = /^grammar:topic-exam:([^:~]+)(?:~m\d+)?$/;

export function resolveGrammarPointsAmount(
  reason: PointsEventReason,
  sourceKey: string,
): number | null {
  if (reason === "GRAMMAR_EXERCISE") {
    const match = EXERCISE_KEY.exec(sourceKey);
    const topicId = match?.[1];
    if (!topicId || isLevelExamTopicId(topicId)) {
      return null;
    }
    if (topicId.startsWith("combined:")) {
      return GRAMMAR_REVIEW_XP;
    }
    return getGrammarTopicXp(topicId).exercises[match[2] as ExerciseType] ?? 0;
  }

  if (reason === "GRAMMAR_TOPIC_EXAM") {
    const topicId = TEST_KEY.exec(sourceKey)?.[1];
    return topicId ? getGrammarTopicXp(topicId).test : null;
  }

  return null;
}
