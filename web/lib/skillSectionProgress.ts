import { minutesToMs, resolveStudyMinutes } from "@/lib/points/xpAmounts";
import { getSkillViewRemainingMs } from "@/lib/skillViewTimeStorage";

export const SKILL_VIEW_TIME_SHARE = 60;
export const SKILL_PRACTICE_SHARE = 40;

export function isSkillViewTimeComplete(
  storageKey: string,
  viewMinutes: number | undefined,
  fallbackMinutes: number,
): boolean {
  const requiredMs = minutesToMs(
    resolveStudyMinutes(viewMinutes, fallbackMinutes),
  );
  if (requiredMs <= 0) {
    return true;
  }
  return getSkillViewRemainingMs(storageKey, requiredMs) <= 0;
}

export function skillSectionPercent(
  viewTimeComplete: boolean,
  practiceDone: boolean,
): number {
  return (
    (viewTimeComplete ? SKILL_VIEW_TIME_SHARE : 0) +
    (practiceDone ? SKILL_PRACTICE_SHARE : 0)
  );
}
