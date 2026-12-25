import {
  Box,
  Gauge,
  Hash,
  KeyRound,
  Link2,
  ListOrdered,
  MapPin,
  Megaphone,
  Palette,
  Puzzle,
  Quote,
  Target,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type {
  VocabularyCategory,
  VocabularyWordClass,
} from "@/data/vocabulary";

export const VOCABULARY_WORD_CLASS_STYLE: Record<
  VocabularyWordClass,
  { icon: LucideIcon; iconClass: string; ring: string; tone: string }
> = {
  verbs: {
    icon: Zap,
    iconClass:
      "bg-sky-500/15 text-sky-700 dark:bg-sky-400/20 dark:text-sky-100",
    ring: "#0ea5e9",
    tone: "a1",
  },
  nouns: {
    icon: Box,
    iconClass:
      "bg-teal-500/15 text-teal-700 dark:bg-teal-400/20 dark:text-teal-100",
    ring: "#14b8a6",
    tone: "a2",
  },
  adjectives: {
    icon: Palette,
    iconClass:
      "bg-rose-500/15 text-rose-700 dark:bg-rose-400/20 dark:text-rose-100",
    ring: "#f43f5e",
    tone: "c1",
  },
  adverbs: {
    icon: Gauge,
    iconClass:
      "bg-orange-500/15 text-orange-800 dark:bg-orange-400/20 dark:text-orange-100",
    ring: "#f97316",
    tone: "b2",
  },
  pronouns: {
    icon: UserRound,
    iconClass:
      "bg-violet-500/15 text-violet-800 dark:bg-violet-400/20 dark:text-violet-100",
    ring: "#8b5cf6",
    tone: "c2",
  },
  prepositions: {
    icon: MapPin,
    iconClass:
      "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-100",
    ring: "#10b981",
    tone: "tense",
  },
  conjunctions: {
    icon: Link2,
    iconClass:
      "bg-indigo-500/15 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-100",
    ring: "#6366f1",
    tone: "indigo",
  },
  determiners: {
    icon: Target,
    iconClass:
      "bg-yellow-500/20 text-yellow-800 dark:bg-yellow-400/20 dark:text-yellow-100",
    ring: "#eab308",
    tone: "b1",
  },
  exclamations: {
    icon: Megaphone,
    iconClass:
      "bg-pink-500/15 text-pink-700 dark:bg-pink-400/20 dark:text-pink-100",
    ring: "#ec4899",
    tone: "pink",
  },
  numbers: {
    icon: Hash,
    iconClass:
      "bg-cyan-500/15 text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-100",
    ring: "#06b6d4",
    tone: "cyan",
  },
  phrases: {
    icon: Quote,
    iconClass:
      "bg-lime-500/20 text-lime-800 dark:bg-lime-400/20 dark:text-lime-100",
    ring: "#84cc16",
    tone: "lime",
  },
};

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Phrasal Verbs": Puzzle,
  "Modal Verbs": KeyRound,
  "Ordinal Numbers": ListOrdered,
};

export function vocabularyCategoryIcon(
  category: VocabularyCategory,
  wordClass: VocabularyWordClass,
): LucideIcon {
  return (
    CATEGORY_ICONS[category.titleEn ?? ""] ??
    VOCABULARY_WORD_CLASS_STYLE[wordClass].icon
  );
}
