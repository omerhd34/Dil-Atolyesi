import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Calendar,
  FastForward,
  Flag,
  History,
  Hourglass,
  Infinity,
  Link2,
  Repeat,
  Rewind,
  Timer,
  Undo2,
} from "lucide-react";
import {
  ENGLISH_TENSES,
  type TenseAspectId,
  type TenseGroupId,
} from "@/data/grammar/englishTenses";

function iconForTenseAspect(
  group: TenseGroupId,
  aspect: TenseAspectId,
): LucideIcon {
  if (aspect === "simple") {
    if (group === "present") return Repeat;
    if (group === "past") return History;
    return Calendar;
  }

  if (aspect === "continuous") {
    if (group === "present") return Activity;
    if (group === "past") return Rewind;
    return FastForward;
  }

  if (aspect === "perfect") {
    if (group === "present") return Link2;
    if (group === "past") return Undo2;
    return Flag;
  }

  if (group === "present") return Timer;
  if (group === "past") return Hourglass;
  return Infinity;
}

const TENSE_ICONS: Record<string, LucideIcon> = Object.fromEntries(
  ENGLISH_TENSES.map((tense) => [
    `tense_${tense.slug}`,
    iconForTenseAspect(tense.group, tense.aspect),
  ]),
);

export function iconForTenseAchievementId(
  achievementId: string,
): LucideIcon | undefined {
  return TENSE_ICONS[achievementId];
}
