import {
  BookA,
  CircleCheckBig,
  ClipboardCheck,
  Flame,
  LayoutDashboard,
  SpellCheck2,
  type LucideIcon,
} from "lucide-react";
import { WORKSHOP_PATH } from "@/lib/appPaths";
import {
  WORKSHOP_ACHIEVEMENTS_PATH,
  WORKSHOP_GRAMMAR_PATH,
  WORKSHOP_READING_PATH,
  WORKSHOP_VOCABULARY_PATH,
} from "@/lib/workshopSectionRoutes";

export type FaqStepTone = {
  bar: string;
  badge: string;
  icon: string;
  link: string;
};

const TONES = {
  brand: {
    bar: "bg-brand-500/70 dark:bg-brand-300/70",
    badge:
      "bg-brand-600 text-white shadow-brand-600/25 dark:bg-brand-300 dark:text-brand-950",
    icon: "bg-brand-500/10 text-brand-700 dark:bg-brand-400/15 dark:text-brand-200",
    link: "text-brand-700 hover:text-brand-900 dark:text-brand-200 dark:hover:text-white",
  },
  sky: {
    bar: "bg-sky-500/70 dark:bg-sky-300/70",
    badge:
      "bg-sky-600 text-white shadow-sky-600/25 dark:bg-sky-300 dark:text-sky-950",
    icon: "bg-sky-500/12 text-sky-800 dark:bg-sky-400/15 dark:text-sky-100",
    link: "text-sky-700 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-100",
  },
  teal: {
    bar: "bg-teal-500/70 dark:bg-teal-300/70",
    badge:
      "bg-teal-600 text-white shadow-teal-600/25 dark:bg-teal-300 dark:text-teal-950",
    icon: "bg-teal-500/12 text-teal-800 dark:bg-teal-400/15 dark:text-teal-100",
    link: "text-teal-700 hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-100",
  },
  indigo: {
    bar: "bg-indigo-500/70 dark:bg-indigo-300/70",
    badge:
      "bg-indigo-600 text-white shadow-indigo-600/25 dark:bg-indigo-300 dark:text-indigo-950",
    icon: "bg-indigo-500/12 text-indigo-800 dark:bg-indigo-400/15 dark:text-indigo-100",
    link: "text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-100",
  },
  amber: {
    bar: "bg-amber-500/70 dark:bg-amber-300/70",
    badge:
      "bg-amber-500 text-white shadow-amber-500/25 dark:bg-amber-300 dark:text-amber-950",
    icon: "bg-amber-500/12 text-amber-900 dark:bg-amber-400/15 dark:text-amber-100",
    link: "text-amber-800 hover:text-amber-950 dark:text-amber-300 dark:hover:text-amber-100",
  },
  rose: {
    bar: "bg-rose-500/70 dark:bg-rose-300/70",
    badge:
      "bg-rose-600 text-white shadow-rose-600/25 dark:bg-rose-300 dark:text-rose-950",
    icon: "bg-rose-500/12 text-rose-800 dark:bg-rose-400/15 dark:text-rose-100",
    link: "text-rose-700 hover:text-rose-900 dark:text-rose-300 dark:hover:text-rose-100",
  },
} satisfies Record<string, FaqStepTone>;

export const FAQ_STEPS = [
  {
    key: "overview",
    Icon: LayoutDashboard,
    href: WORKSHOP_PATH,
    tone: TONES.brand,
  },
  {
    key: "grammar",
    Icon: SpellCheck2,
    href: WORKSHOP_GRAMMAR_PATH,
    tone: TONES.sky,
  },
  {
    key: "vocabulary",
    Icon: BookA,
    href: WORKSHOP_VOCABULARY_PATH,
    tone: TONES.teal,
  },
  {
    key: "skills",
    Icon: CircleCheckBig,
    href: WORKSHOP_READING_PATH,
    tone: TONES.indigo,
  },
  {
    key: "levelExam",
    Icon: ClipboardCheck,
    href: WORKSHOP_GRAMMAR_PATH,
    tone: TONES.amber,
  },
  {
    key: "progress",
    Icon: Flame,
    href: WORKSHOP_ACHIEVEMENTS_PATH,
    tone: TONES.rose,
  },
] as const satisfies readonly {
  key: string;
  Icon: LucideIcon;
  href: string;
  tone: FaqStepTone;
}[];
