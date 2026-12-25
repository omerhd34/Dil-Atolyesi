import { getTopicContent } from "@/data/grammar";
import { getTopicPracticeExercises } from "@/data/grammar/topicExercises";
import { computeExerciseTypeProgress } from "@/lib/exerciseTypeProgress";
import { setGrammarTopicProgressReader } from "@/lib/points/sectionStudyAward";
import {
  availableExerciseTypes,
  availableTestParts,
} from "@/lib/grammar/topicWork";
import {
  getTopicProgressRecord,
  isTopicExamPassed,
} from "@/lib/topicProgressStorage";

export const TOPIC_EXERCISES_SHARE = 50;
export const TOPIC_TEST_SHARE = 50;

export type TopicProgressWeights = {
  exercisesPercent: number;
  testPercent: number;
  exerciseTypeCount: number;
  testPartCount: number;
};

function pillarShareFromItemPercents(
  pillarPoints: number,
  itemPercents: readonly number[],
): number {
  if (itemPercents.length === 0) {
    return 0;
  }

  const sharePerItem = pillarPoints / itemPercents.length;
  return itemPercents.reduce((sum, value) => {
    const clamped = Math.min(100, Math.max(0, value));
    return sum + sharePerItem * (clamped / 100);
  }, 0);
}

export function getTopicProgressWeights(topicId: string): TopicProgressWeights {
  const exerciseTypeCount = availableExerciseTypes(topicId).length;
  const testPartCount = availableTestParts(topicId).length;

  const exercisesBase = exerciseTypeCount > 0 ? TOPIC_EXERCISES_SHARE : 0;
  const testBase = testPartCount > 0 ? TOPIC_TEST_SHARE : 0;
  const baseTotal = exercisesBase + testBase;
  const scale = baseTotal > 0 ? 100 / baseTotal : 0;

  return {
    exercisesPercent: exercisesBase * scale,
    testPercent: testBase * scale,
    exerciseTypeCount,
    testPartCount,
  };
}

export function hasTopicProgressWork(topicId: string): boolean {
  const { exerciseTypeCount, testPartCount } = getTopicProgressWeights(topicId);
  return exerciseTypeCount > 0 || testPartCount > 0;
}

export function topicExerciseTypeWeightPercent(topicId: string): number {
  const { exercisesPercent, exerciseTypeCount } =
    getTopicProgressWeights(topicId);
  if (exerciseTypeCount <= 0) {
    return 0;
  }
  return exercisesPercent / exerciseTypeCount;
}

export function topicTestPartWeightPercent(topicId: string): number {
  const { testPercent, testPartCount } = getTopicProgressWeights(topicId);
  if (testPartCount <= 0) {
    return 0;
  }
  return testPercent / testPartCount;
}

export function computeDisplayedTopicProgress(topicId: string): number {
  const content = getTopicContent(topicId);
  const record = getTopicProgressRecord(topicId);
  const { exercisesPercent, testPercent, exerciseTypeCount, testPartCount } =
    getTopicProgressWeights(topicId);

  const types = availableExerciseTypes(topicId);
  const typeProgress = computeExerciseTypeProgress({
    topicId,
    exercises: content ? getTopicPracticeExercises(content) : [],
    completedTypes: record.completedTypes ?? [],
  });
  const exerciseTypePercents = types.map((type) => typeProgress[type] ?? 0);
  const exercisePoints =
    exerciseTypeCount > 0
      ? pillarShareFromItemPercents(exercisesPercent, exerciseTypePercents)
      : 0;

  const testPoints =
    testPartCount > 0 && isTopicExamPassed(topicId) ? testPercent : 0;

  const total = exercisePoints + testPoints;
  return Math.min(100, Math.max(0, Math.round(total)));
}

export function areTopicExercisesComplete(topicId: string): boolean {
  const content = getTopicContent(topicId);
  const types = availableExerciseTypes(topicId);
  if (!content || types.length === 0) {
    return true;
  }
  const typeProgress = computeExerciseTypeProgress({
    topicId,
    exercises: getTopicPracticeExercises(content),
    completedTypes: getTopicProgressRecord(topicId).completedTypes ?? [],
  });
  return types.every((type) => (typeProgress[type] ?? 0) >= 100);
}

setGrammarTopicProgressReader(computeDisplayedTopicProgress);
