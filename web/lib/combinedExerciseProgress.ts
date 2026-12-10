import {
  combinedExerciseStorageId,
  getCombinedExerciseById,
  getCombinedExerciseQuestions,
  type CombinedExercise,
} from "@/data/combinedExercises";
import { computeExerciseTypeProgress } from "@/lib/exerciseTypeProgress";
import { getCompletedTopicExerciseTypes } from "@/lib/topicProgressStorage";

export function computeCombinedExerciseProgress(
  combined: CombinedExercise,
): number {
  const exercises = getCombinedExerciseQuestions(combined);
  const storageId = combinedExerciseStorageId(combined.id);
  const progress = computeExerciseTypeProgress({
    topicId: storageId,
    exercises,
    completedTypes: getCompletedTopicExerciseTypes(storageId),
    treatAsMixed: true,
  });
  return progress.mixed ?? 0;
}

export function isCombinedExerciseComplete(combinedId: string): boolean {
  const combined = getCombinedExerciseById(combinedId);
  if (!combined) {
    return false;
  }
  return computeCombinedExerciseProgress(combined) >= 100;
}
