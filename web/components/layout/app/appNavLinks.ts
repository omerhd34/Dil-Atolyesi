import type { LucideIcon } from "lucide-react";
import {
  BookA,
  BookOpen,
  CalendarDays,
  CircleCheck,
  CircleHelp,
  Clock3,
  Gamepad2,
  GitBranch,
  Headphones,
  Home,
  Languages,
  Link2,
  ListOrdered,
  MapPin,
  Network,
  SlidersHorizontal,
  Mic,
  PenLine,
  SpellCheck2,
} from "lucide-react";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import {
  WORKSHOP_GAMES_PATH,
  WORKSHOP_GRAMMER_PATH,
  WORKSHOP_HELP_PATH,
  WORKSHOP_LISTENING_PATH,
  WORKSHOP_READING_PATH,
  WORKSHOP_SPEAKING_PATH,
  WORKSHOP_VOCABULARY_PATH,
  WORKSHOP_WRITING_PATH,
} from "@/lib/workshopSectionRoutes";

export type AppNavTooltipKey = `${AppNavLabelKey}Tooltip`;

export function appNavTooltipKey(labelKey: AppNavLabelKey): AppNavTooltipKey {
  return `${labelKey}Tooltip`;
}

export type AppNavLabelKey =
  | "home"
  | "topics"
  | "grammarTenses"
  | "grammarModals"
  | "grammarPrepositions"
  | "grammarConditionals"
  | "grammarRelativeClauses"
  | "grammarConjunctions"
  | "vocabulary"
  | "vocabularyStudiedToday"
  | "vocabularyKnown"
  | "vocabularyVerbs"
  | "vocabularyFalseFriends"
  | "listening"
  | "writing"
  | "speaking"
  | "games"
  | "reading"
  | "exercises"
  | "help";

export type AppNavLink = {
  href: string;
  labelKey: AppNavLabelKey;
  Icon: LucideIcon;
};

export const grammarSubNav = [
  {
    href: "/grammer/times",
    labelKey: "grammarTenses",
    Icon: Clock3,
  },
  {
    href: "/grammer/modals",
    labelKey: "grammarModals",
    Icon: SlidersHorizontal,
  },
  {
    href: "/grammer/prepositions",
    labelKey: "grammarPrepositions",
    Icon: MapPin,
  },
  {
    href: "/grammer/conditionals",
    labelKey: "grammarConditionals",
    Icon: GitBranch,
  },
  {
    href: "/grammer/relative-clauses",
    labelKey: "grammarRelativeClauses",
    Icon: Network,
  },
  {
    href: "/grammer/conjunctions",
    labelKey: "grammarConjunctions",
    Icon: Link2,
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
    href: "/vocabulary/verbs",
    labelKey: "vocabularyVerbs",
    Icon: ListOrdered,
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
    href: WORKSHOP_GRAMMER_PATH,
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
    href: WORKSHOP_HELP_PATH,
    labelKey: "help",
    Icon: CircleHelp,
  },
];
