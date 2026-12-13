export const EXAM_PASS_RATIO = 0.90;
export const EXAM_PASS_PERCENT = Math.round(EXAM_PASS_RATIO * 100);

export const examPassCopy = { percent: EXAM_PASS_PERCENT } as const;

export function didPassExamScore(correct: number, total: number): boolean {
  if (total <= 0) {
    return false;
  }
  return correct / total >= EXAM_PASS_RATIO;
}

export const EXERCISE_PASS_RATIO = 0.90;
export const EXERCISE_PASS_PERCENT = Math.round(EXERCISE_PASS_RATIO * 100);

export const exercisePassCopy = { percent: EXERCISE_PASS_PERCENT } as const;

export function didPassExerciseScore(correct: number, total: number): boolean {
  if (total <= 0) {
    return false;
  }
  return correct / total >= EXERCISE_PASS_RATIO;
}
