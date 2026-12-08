import type {
  AchievementDefinition,
  AchievementMilestone,
  AchievementMetricKind,
} from "@/lib/achievements/types";

const LEARNING_CATEGORY = "learning" as const;

export const CORRECT_ANSWER_QUESTION_TIERS = [50, 500, 1000, 2000] as const;

const CORRECT_ANSWER_TIER_REWARD_XP: Record<
  (typeof CORRECT_ANSWER_QUESTION_TIERS)[number],
  number
> = {
  50: 50,
  500: 150,
  1000: 300,
  2000: 500,
};

export function correctAnswerQuestionMilestones(): AchievementMilestone[] {
  return CORRECT_ANSWER_QUESTION_TIERS.map((count) => ({
    target: count,
    rewardXp: CORRECT_ANSWER_TIER_REWARD_XP[count],
  }));
}

type CorrectAnswerAchievementSpec = {
  id: string;
  metric: AchievementMetricKind;
};

export const CORRECT_ANSWER_ACHIEVEMENT_SPECS = [
  {
    id: "correct_grammar_questions",
    metric: "grammar_correct_answers",
  },
  {
    id: "correct_vocabulary_questions",
    metric: "vocabulary_correct_answers",
  },
  {
    id: "correct_reading_questions",
    metric: "reading_correct_answers",
  },
  {
    id: "correct_listening_questions",
    metric: "listening_correct_answers",
  },
  {
    id: "correct_writing_questions",
    metric: "writing_correct_answers",
  },
  {
    id: "correct_speaking_questions",
    metric: "speaking_correct_answers",
  },
] as const satisfies readonly CorrectAnswerAchievementSpec[];

export type CorrectAnswerAchievementId =
  (typeof CORRECT_ANSWER_ACHIEVEMENT_SPECS)[number]["id"];

const CORRECT_ANSWER_ACHIEVEMENT_ID_SET = new Set<string>(
  CORRECT_ANSWER_ACHIEVEMENT_SPECS.map((spec) => spec.id),
);

export function isCorrectAnswerAchievementId(
  achievementId: string,
): achievementId is CorrectAnswerAchievementId {
  return CORRECT_ANSWER_ACHIEVEMENT_ID_SET.has(achievementId);
}

function correctAnswerAchievementDefinition(
  spec: CorrectAnswerAchievementSpec,
): AchievementDefinition {
  const milestones = correctAnswerQuestionMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: spec.id,
    category: LEARNING_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: spec.metric,
  };
}

export function correctAnswerAchievementDefinitions(): AchievementDefinition[] {
  return CORRECT_ANSWER_ACHIEVEMENT_SPECS.map((spec) =>
    correctAnswerAchievementDefinition(spec),
  );
}

export const DAILY_SENTENCE_ACHIEVEMENT_ID = "daily_sentence" as const;

export const DAILY_SENTENCE_COUNT_TIERS = [1, 10, 50] as const;

const DAILY_SENTENCE_TIER_REWARD_XP: Record<
  (typeof DAILY_SENTENCE_COUNT_TIERS)[number],
  number
> = {
  1: 25,
  10: 50,
  50: 150,
};

export function dailySentenceMilestones(): AchievementMilestone[] {
  return DAILY_SENTENCE_COUNT_TIERS.map((count) => ({
    target: count,
    rewardXp: DAILY_SENTENCE_TIER_REWARD_XP[count],
  }));
}

export function dailySentenceAchievementDefinition(): AchievementDefinition {
  const milestones = dailySentenceMilestones();
  const final = milestones[milestones.length - 1];

  return {
    id: DAILY_SENTENCE_ACHIEVEMENT_ID,
    category: LEARNING_CATEGORY,
    target: final.target,
    rewardXp: final.rewardXp,
    milestones,
    metric: "placeholder",
  };
}
