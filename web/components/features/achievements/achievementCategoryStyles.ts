import type { AchievementCategoryId } from "@/lib/achievements/constants";

export const CATEGORY_CHIP_ACTIVE: Record<AchievementCategoryId, string> = {
  learning:
    "border-emerald-500/50 bg-emerald-500/20 text-emerald-950 dark:text-emerald-100",
  tenses: "border-sky-500/50 bg-sky-500/20 text-sky-950 dark:text-sky-100",
  vocabulary:
    "border-violet-500/50 bg-violet-500/20 text-violet-950 dark:text-violet-100",
  games:
    "border-fuchsia-500/50 bg-fuchsia-500/20 text-fuchsia-950 dark:text-fuchsia-100",
  streak:
    "border-amber-500/50 bg-amber-500/20 text-amber-950 dark:text-amber-100",
  energy: "border-teal-500/50 bg-teal-500/20 text-teal-950 dark:text-teal-100",
  economy: "border-lime-600/45 bg-lime-500/18 text-lime-950 dark:text-lime-100",
  competition:
    "border-orange-500/50 bg-orange-500/20 text-orange-950 dark:text-orange-100",
};

export const CATEGORY_CARD_ACCENT: Record<AchievementCategoryId, string> = {
  learning: "from-emerald-500/22 to-emerald-600/6",
  tenses: "from-sky-500/22 to-sky-600/6",
  vocabulary: "from-violet-500/22 to-violet-600/6",
  games: "from-fuchsia-500/22 to-fuchsia-600/6",
  streak: "from-amber-500/22 to-amber-600/6",
  energy: "from-teal-500/22 to-teal-600/6",
  economy: "from-lime-500/22 to-lime-600/6",
  competition: "from-orange-500/22 to-orange-600/6",
};
