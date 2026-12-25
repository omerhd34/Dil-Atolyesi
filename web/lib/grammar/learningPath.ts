import {
  buildTopicGridItems,
  type CombinedExercise,
} from "@/data/combinedExercises";
import type { CefrLevel, DashboardTopic } from "@/data/grammar/dashboardTopics";
import { computeCombinedExerciseProgress } from "@/lib/combinedExerciseProgress";
import { isTenseTopicId } from "@/lib/grammar/tenseAccess";
import { isTensesHubTopic } from "@/lib/grammar/tensesHubTopics";
import { getGrammarTopicLabelIndex } from "@/lib/grammar/topicLabelIndex";
import { computeLevelExamPercent } from "@/lib/levelExamProgressStorage";
import { getGrammarTopicXp, GRAMMAR_REVIEW_XP } from "@/lib/points/grammarXp";
import { GRAMMAR_LEVEL_EXAM_XP } from "@/lib/points/xpAmounts";
import {
  areTopicExercisesComplete,
  computeDisplayedTopicProgress,
  getTopicProgressWeights,
} from "@/lib/topicCardProgress";
import {
  areGrammarTopicExercisesDone,
  canAccessCombinedExercise,
  canAccessGrammarTopicOrExam,
  canAccessLevelProficiencyExam,
} from "@/lib/topicItemAccess";
import { isTopicExamPassed } from "@/lib/topicProgressStorage";

type LearningStepBase = {
  key: string;
  xp: number;
  hasWork: boolean;
};

export type LearningTopicStep = LearningStepBase & {
  kind: "topic" | "tense";
  topic: DashboardTopic;
  index: number;
  hasExercises: boolean;
  hasTest: boolean;
};

export type LearningReviewStep = LearningStepBase & {
  kind: "review";
  combined: CombinedExercise;
};

export type LearningExamStep = LearningStepBase & {
  kind: "exam";
  topic: DashboardTopic;
};

export type LearningUnitStep = LearningTopicStep | LearningReviewStep;
export type LearningStep = LearningUnitStep | LearningExamStep;

export type LearningUnit = {
  index: number;
  steps: LearningUnitStep[];
  xp: number;
};

export type LearningPathData = {
  units: LearningUnit[];
  exams: LearningExamStep[];
  steps: LearningStep[];
};

export type LearningStepState = {
  percent: number;
  done: boolean;
  locked: boolean;
  nextHref: string;
};

export const INITIAL_STEP_STATE: LearningStepState = {
  percent: 0,
  done: false,
  locked: false,
  nextHref: "",
};

function buildTopicStep(
  topic: DashboardTopic,
  level: CefrLevel,
): LearningTopicStep {
  const { exerciseTypeCount, testPartCount } = getTopicProgressWeights(
    topic.id,
  );
  const hasExercises = exerciseTypeCount > 0;
  const hasTest = testPartCount > 0;
  const hasWork = hasExercises || hasTest;
  return {
    key: `topic:${topic.id}`,
    kind:
      isTenseTopicId(topic.id) || isTensesHubTopic(topic.id)
        ? "tense"
        : "topic",
    topic,
    index: getGrammarTopicLabelIndex(topic.id, level),
    hasExercises,
    hasTest,
    hasWork,
    xp: getGrammarTopicXp(topic.id).total,
  };
}

export function buildLearningPath(level: CefrLevel): LearningPathData {
  const units: LearningUnit[] = [];
  const exams: LearningExamStep[] = [];
  let current: LearningUnitStep[] = [];

  function closeUnit() {
    if (current.length === 0) {
      return;
    }
    units.push({
      index: units.length + 1,
      steps: current,
      xp: current.reduce((sum, step) => sum + step.xp, 0),
    });
    current = [];
  }

  for (const item of buildTopicGridItems(level)) {
    if (item.kind === "combined") {
      current.push({
        key: `review:${item.combined.id}`,
        kind: "review",
        combined: item.combined,
        hasWork: true,
        xp: GRAMMAR_REVIEW_XP,
      });
      closeUnit();
    } else if (item.topic.isExam) {
      exams.push({
        key: `exam:${item.topic.id}`,
        kind: "exam",
        topic: item.topic,
        hasWork: true,
        xp: GRAMMAR_LEVEL_EXAM_XP,
      });
    } else {
      current.push(buildTopicStep(item.topic, level));
    }
  }
  closeUnit();

  return {
    units,
    exams,
    steps: [...units.flatMap((unit) => unit.steps), ...exams],
  };
}

export function computeLearningStepState(
  step: LearningStep,
  levelExamPassed: boolean,
): LearningStepState {
  if (step.kind === "review") {
    const percent = computeCombinedExerciseProgress(step.combined);
    return {
      ...INITIAL_STEP_STATE,
      percent,
      done: percent >= 100,
      locked: !canAccessCombinedExercise(step.combined.id),
      nextHref: `/grammar/combined/${step.combined.id}`,
    };
  }

  if (step.kind === "exam") {
    return {
      ...INITIAL_STEP_STATE,
      percent: computeLevelExamPercent(step.topic.level),
      done: levelExamPassed,
      locked: !canAccessLevelProficiencyExam(step.topic.level),
      nextHref: `/grammar/${step.topic.id}/exercises`,
    };
  }

  const topicId = step.topic.id;
  const percent = computeDisplayedTopicProgress(topicId);
  const exercisesDone = step.hasExercises && areTopicExercisesComplete(topicId);
  const testPassed = step.hasTest && isTopicExamPassed(topicId);
  const testLocked = !areGrammarTopicExercisesDone(topicId);
  const base = `/grammar/${topicId}`;
  let nextHref = `${base}/lesson`;

  if (percent > 0 && percent < 100) {
    if (step.hasExercises && !exercisesDone) {
      nextHref = `${base}/exercises`;
    } else if (step.hasTest && !testPassed && !testLocked) {
      nextHref = `${base}/exam`;
    }
  }

  return {
    percent,
    done: step.hasWork && percent >= 100,
    locked: !canAccessGrammarTopicOrExam(topicId),
    nextHref,
  };
}

export function findCurrentStepKey(
  steps: readonly LearningStep[],
  states: Readonly<Record<string, LearningStepState>>,
): string | null {
  const started = steps.some((step) => (states[step.key]?.percent ?? 0) > 0);
  const current = steps.find((step) => {
    const state = states[step.key];
    return state && !state.locked && !state.done && (step.hasWork || !started);
  });
  return current?.key ?? null;
}
