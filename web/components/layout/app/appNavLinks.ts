import type { LucideIcon } from "lucide-react";
import {
  BookA,
  BookOpen,
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  CircleHelp,
  Clock3,
  Gamepad2,
  Headphones,
  Home,
  Languages,
  ListOrdered,
  Mic,
  PenLine,
  SpellCheck2,
  MessageCircleQuestion,
  Medal,
  Trophy,
} from "lucide-react";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import {
  WORKSHOP_ACHIEVEMENTS_PATH,
  WORKSHOP_GAMES_PATH,
  WORKSHOP_PLACEMENT_PATH,
  WORKSHOP_RANKINGS_PATH,
  WORKSHOP_GRAMMAR_PATH,
  WORKSHOP_GRAMMAR_VERBS_PATH,
  WORKSHOP_HELP_PATH,
  WORKSHOP_LISTENING_PATH,
  WORKSHOP_READING_PATH,
  WORKSHOP_SPEAKING_PATH,
  WORKSHOP_VOCABULARY_PATH,
  WORKSHOP_WRITING_PATH,
  WORKSHOP_FAQ_PATH,
} from "@/lib/workshopSectionRoutes";

export type AppNavTooltipKey = `${AppNavLabelKey}Tooltip`;

export function appNavTooltipKey<T extends AppNavLabelKey>(
  labelKey: T,
): `${T}Tooltip` {
  return `${labelKey}Tooltip`;
}

export type AppNavLabelKey =
  | "home"
  | "topics"
  | "grammarTenses"
  | "vocabulary"
  | "vocabularyStudiedToday"
  | "vocabularyKnown"
  | "vocabularyVerbs"
  | "vocabularyFalseFriends"
  | "listening"
  | "writing"
  | "speaking"
  | "games"
  | "rankings"
  | "placement"
  | "achievements"
  | "reading"
  | "exercises"
  | "help"
  | "faq";

export type AppNavLink = {
  href: string;
  labelKey: AppNavLabelKey;
  Icon: LucideIcon;
};

export const grammarSubNav = [
  {
    href: "/grammar/time-map",
    labelKey: "grammarTenses",
    Icon: Clock3,
  },
  {
    href: WORKSHOP_GRAMMAR_VERBS_PATH,
    labelKey: "vocabularyVerbs",
    Icon: ListOrdered,
  },
] as const satisfies readonly {
  href: string;
  labelKey: AppNavLabelKey;
  Icon: LucideIcon;
}[];

export const vocabularySubNav = [
  {
    href: "/vocabulary/today-worked",
    labelKey: "vocabularyStudiedToday",
    Icon: CalendarDays,
  },
  {
    href: "/vocabulary/known-words",
    labelKey: "vocabularyKnown",
    Icon: CircleCheck,
  },
  {
    href: "/vocabulary/false-friends",
    labelKey: "vocabularyFalseFriends",
    Icon: Languages,
  },
] as const satisfies readonly {
  href: string;
  labelKey: AppNavLabelKey;
  Icon: LucideIcon;
}[];

export const appNavLearningSkillLabelKeys = [
  "topics",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
  "games",
] as const satisfies readonly AppNavLabelKey[];

export type AppNavLearningSkillLabelKey =
  (typeof appNavLearningSkillLabelKeys)[number];

const appNavLearningSkillLabelKeySet = new Set<AppNavLabelKey>(
  appNavLearningSkillLabelKeys,
);

export function isAppNavLearningSkillLabelKey(
  key: AppNavLabelKey,
): key is AppNavLearningSkillLabelKey {
  return appNavLearningSkillLabelKeySet.has(key);
}

export const appNavLinks: AppNavLink[] = [
  { href: WORKSHOP_PATH, labelKey: "home", Icon: Home },
  {
    href: WORKSHOP_GRAMMAR_PATH,
    labelKey: "topics",
    Icon: SpellCheck2,
  },
  {
    href: WORKSHOP_VOCABULARY_PATH,
    labelKey: "vocabulary",
    Icon: BookA,
  },
  {
    href: WORKSHOP_READING_PATH,
    labelKey: "reading",
    Icon: BookOpen,
  },
  {
    href: WORKSHOP_LISTENING_PATH,
    labelKey: "listening",
    Icon: Headphones,
  },
  {
    href: WORKSHOP_WRITING_PATH,
    labelKey: "writing",
    Icon: PenLine,
  },
  {
    href: WORKSHOP_SPEAKING_PATH,
    labelKey: "speaking",
    Icon: Mic,
  },
  {
    href: WORKSHOP_GAMES_PATH,
    labelKey: "games",
    Icon: Gamepad2,
  },
  {
    href: WORKSHOP_PLACEMENT_PATH,
    labelKey: "placement",
    Icon: ClipboardCheck,
  },
  {
    href: WORKSHOP_RANKINGS_PATH,
    labelKey: "rankings",
    Icon: Trophy,
  },
  {
    href: WORKSHOP_ACHIEVEMENTS_PATH,
    labelKey: "achievements",
    Icon: Medal,
  },
  {
    href: WORKSHOP_HELP_PATH,
    labelKey: "help",
    Icon: CircleHelp,
  },
  {
    href: WORKSHOP_FAQ_PATH,
    labelKey: "faq",
    Icon: MessageCircleQuestion,
  },
];
