import type { AchievementDefinition } from "@/lib/achievements/types";
import { tenseAchievementDefinitions } from "@/lib/achievements/tenseAchievements";
import { gameAchievementDefinitions } from "@/lib/achievements/gameAchievements";
import {
  energyCollectorAchievementDefinition,
  stylistAchievementDefinition,
} from "@/lib/achievements/economyAchievements";
import { loginStreakAchievementDefinition } from "@/lib/achievements/streakAchievements";
import {
  correctAnswerAchievementDefinitions,
  dailySentenceAchievementDefinition,
} from "@/lib/achievements/learningAchievements";
import { vocabularyAchievementDefinitions } from "@/lib/achievements/vocabularyAchievements";
import { periodChampionAchievementDefinitions } from "@/lib/achievements/competitionAchievements";

const L = "learning" as const;
const T = "tenses" as const;
const S = "streak" as const;
const EN = "energy" as const;
const EC = "economy" as const;
const C = "competition" as const;

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  ...correctAnswerAchievementDefinitions(),

  {
    id: "perfectionist",
    category: L,
    target: 1,
    rewardXp: 50,
    metric: "placeholder",
  },
  {
    id: "sharpshooter",
    category: L,
    target: 20,
    rewardXp: 100,
    metric: "placeholder",
  },
  {
    id: "hundred_percent",
    category: L,
    target: 50,
    rewardXp: 300,
    metric: "placeholder",
  },
  {
    id: "a1_master",
    category: L,
    target: 1,
    rewardXp: 200,
    metric: "placeholder",
  },
  {
    id: "a2_master",
    category: L,
    target: 1,
    rewardXp: 300,
    metric: "placeholder",
  },
  {
    id: "b1_master",
    category: L,
    target: 1,
    rewardXp: 400,
    metric: "placeholder",
  },
  {
    id: "b2_master",
    category: L,
    target: 1,
    rewardXp: 500,
    metric: "placeholder",
  },
  {
    id: "c1_master",
    category: L,
    target: 1,
    rewardXp: 600,
    metric: "placeholder",
  },
  {
    id: "c2_master",
    category: L,
    target: 1,
    rewardXp: 700,
    metric: "placeholder",
  },
  dailySentenceAchievementDefinition(),

  ...tenseAchievementDefinitions(),

  ...vocabularyAchievementDefinitions(),

  ...gameAchievementDefinitions(),

  loginStreakAchievementDefinition(),

  energyCollectorAchievementDefinition(),

  {
    id: "shopper",
    category: EC,
    target: 1,
    rewardXp: 50,
    metric: "placeholder",
  },
  stylistAchievementDefinition(),

  {
    id: "rocket",
    category: C,
    target: 500,
    rewardXp: 150,
    metric: "max_daily_points",
  },
  {
    id: "leader",
    category: C,
    target: 10,
    rewardXp: 200,
    metric: "all_time_rank_position",
  },
  ...periodChampionAchievementDefinitions(),
];

export const ACHIEVEMENT_TOTAL = ACHIEVEMENT_DEFINITIONS.length;
