import type { LucideIcon } from "lucide-react";
import {
  Award,
  BarChart3,
  BookOpen,
  BookText,
  CheckCircle2,
  Clock,
  Crown,
  Map,
  Flame,
  Gamepad2,
  GraduationCap,
  Headphones,
  Languages,
  Medal,
  Mic,
  PenLine,
  Moon,
  Palette,
  Rocket,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { getGameCatalogItem } from "@/data/games/catalog";
import { parseGameAchievementId } from "@/lib/achievements/gameAchievements";
import { iconForTenseAchievementId } from "@/lib/achievements/tenseAchievementIcons";
import { cn } from "@/lib/utils";

function iconForGameAchievementId(
  achievementId: string,
): LucideIcon | undefined {
  const parsed = parseGameAchievementId(achievementId);
  if (!parsed) {
    return undefined;
  }
  return getGameCatalogItem(parsed.gameId)?.Icon;
}

const ICONS: Record<string, LucideIcon> = {
  correct_grammar_questions: BookOpen,
  correct_vocabulary_questions: Languages,
  correct_reading_questions: BookText,
  correct_listening_questions: Headphones,
  correct_writing_questions: PenLine,
  correct_speaking_questions: Mic,
  perfectionist: Star,
  sharpshooter: Target,
  hundred_percent: Award,
  a1_master: Medal,
  a2_master: Medal,
  b1_master: GraduationCap,
  b2_master: Trophy,
  c1_master: Crown,
  c2_master: Crown,
  daily_sentence: Search,
  vocab_words_learned: Languages,
  vocab_a1_done: CheckCircle2,
  vocab_a2_done: CheckCircle2,
  vocab_b1_done: Medal,
  vocab_b2_done: Medal,
  vocab_c1_done: GraduationCap,
  vocab_c2_done: Crown,
  word_of_day: Sparkles,
  login_streak: Flame,
  energy_collector: Zap,
  shopper: ShoppingBag,
  stylist: Palette,
  rocket: Rocket,
  leader: BarChart3,
  champion: Trophy,
  champion_daily: Trophy,
  champion_monthly: Trophy,
  champion_six_months: Trophy,
  champion_yearly: Trophy,
  all_tenses_master: Map,
  present_tenses_master: Sun,
  past_tenses_master: Moon,
  future_tenses_master: Rocket,
};

type AchievementIconProps = {
  achievementId: string;
  className?: string;
};

export function AchievementIcon({
  achievementId,
  className,
}: AchievementIconProps) {
  const Icon =
    ICONS[achievementId] ??
    iconForGameAchievementId(achievementId) ??
    iconForTenseAchievementId(achievementId) ??
    (achievementId.startsWith("game_")
      ? Gamepad2
      : achievementId.startsWith("tense_")
        ? Clock
        : Award);
  return (
    <Icon className={cn("size-5", className)} strokeWidth={1.75} aria-hidden />
  );
}
