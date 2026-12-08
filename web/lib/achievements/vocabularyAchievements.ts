import type {
  AchievementDefinition,
  AchievementMilestone,
} from "@/lib/achievements/types";

const VOCABULARY_CATEGORY = "vocabulary" as const;

export const VOCAB_WORDS_LEARNED_ACHIEVEMENT_ID =
  "vocab_words_learned" as const;

export const VOCAB_WORD_COUNT_TIERS = [100, 500, 1000, 2500] as const;

const VOCAB_WORD_TIER_REWARD_XP: Record<
  (typeof VOCAB_WORD_COUNT_TIERS)[number],
  number
> = {
  100: 75,
  500: 200,
  1000: 500,
  2500: 800,
};

export function vocabWordsLearnedMilestones(): AchievementMilestone[] {
  return VOCAB_WORD_COUNT_TIERS.map((count) => ({
    target: count,
    rewardXp: VOCAB_WORD_TIER_REWARD_XP[count],
  }));
}

export const WORD_OF_DAY_ACHIEVEMENT_ID = "word_of_day" as const;

export const WORD_OF_DAY_COUNT_TIERS = [10, 50, 100, 250] as const;

const WORD_OF_DAY_TIER_REWARD_XP: Record<
  (typeof WORD_OF_DAY_COUNT_TIERS)[number],
  number
> = {
  10: 50,
  50: 100,
  100: 200,
  250: 350,
};

export function wordOfDayMilestones(): AchievementMilestone[] {
  return WORD_OF_DAY_COUNT_TIERS.map((count) => ({
    target: count,
    rewardXp: WORD_OF_DAY_TIER_REWARD_XP[count],
  }));
}

function wordOfDayAchievementDefinition(): AchievementDefinition {
  const milestones = wordOfDayMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: WORD_OF_DAY_ACHIEVEMENT_ID,
    category: VOCABULARY_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: "placeholder",
  };
}

function vocabWordsLearnedAchievementDefinition(): AchievementDefinition {
  const milestones = vocabWordsLearnedMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: VOCAB_WORDS_LEARNED_ACHIEVEMENT_ID,
    category: VOCABULARY_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: "vocabulary_known",
  };
}

export function vocabularyAchievementDefinitions(): AchievementDefinition[] {
  return [
    vocabWordsLearnedAchievementDefinition(),
    wordOfDayAchievementDefinition(),
    {
      id: "vocab_a1_done",
      category: VOCABULARY_CATEGORY,
      target: 1,
      rewardXp: 100,
      metric: "placeholder",
    },
    {
      id: "vocab_a2_done",
      category: VOCABULARY_CATEGORY,
      target: 1,
      rewardXp: 125,
      metric: "placeholder",
    },
    {
      id: "vocab_b1_done",
      category: VOCABULARY_CATEGORY,
      target: 1,
      rewardXp: 150,
      metric: "placeholder",
    },
    {
      id: "vocab_b2_done",
      category: VOCABULARY_CATEGORY,
      target: 1,
      rewardXp: 300,
      metric: "placeholder",
    },
    {
      id: "vocab_c1_done",
      category: VOCABULARY_CATEGORY,
      target: 1,
      rewardXp: 400,
      metric: "placeholder",
    },
    {
      id: "vocab_c2_done",
      category: VOCABULARY_CATEGORY,
      target: 1,
      rewardXp: 500,
      metric: "placeholder",
    },
  ];
}
