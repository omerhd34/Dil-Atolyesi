import {
  activitySkill,
  type ContinueActivity,
  type ContinueActivitySkill,
} from "@/lib/continueActivityStorage";

export const HOME_SKILL_CONTINUE_ORDER = [
  "topics",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
] as const satisfies readonly ContinueActivitySkill[];

export type HomeSkillContinueSkill = (typeof HOME_SKILL_CONTINUE_ORDER)[number];

export type HomeSkillContinueSlot = {
  skill: HomeSkillContinueSkill;
  activity: ContinueActivity | null;
};

function isRealContinueActivity(activity: ContinueActivity): boolean {
  return activity.kind !== "skill_hub";
}

export function buildHomeSkillContinueSlots(
  stored: ContinueActivity[],
): HomeSkillContinueSlot[] {
  return HOME_SKILL_CONTINUE_ORDER.map((skill) => {
    const activity =
      stored.find(
        (item) => isRealContinueActivity(item) && activitySkill(item) === skill,
      ) ?? null;
    return { skill, activity };
  });
}
