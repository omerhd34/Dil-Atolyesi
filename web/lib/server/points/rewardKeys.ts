import { getCombinedExerciseById } from "@/data/combinedExercises";
import { gameCatalogItems } from "@/data/games/catalog";
import { isLevelExamTopicId } from "@/data/grammar/levelExamTopicIds";
import { VERBS_REFERENCE_ID } from "@/data/vocabulary/verbs";
import { getListeningSectionById } from "@/lib/listeningContent";
import type { PointsEventReason } from "@/lib/points/reasons";
import { getReadingSectionById } from "@/lib/readingContent";
import { getSpeakingSectionById } from "@/lib/speakingContent";
import { getWritingSectionById } from "@/lib/writingContent";

const METRIC = "(?:~m\\d+)?$";
const PRACTICE_TYPE =
  "(?:multiple_choice|true_false|fill_blank|crossword|listening|matching)";

const TOPIC_KEY = new RegExp(
  `^grammar:exercise-type:([^:~]+):${PRACTICE_TYPE}${METRIC}`,
);
const REVIEW_KEY = new RegExp(
  `^grammar:exercise-type:combined:([^:~]+):mixed${METRIC}`,
);
const WORD_GROUP_KEY = new RegExp(
  `^vocab:exercise-type:[^:~]+:g[1-9]\\d*:${PRACTICE_TYPE}${METRIC}`,
);
const VERBS_KEY = new RegExp(
  `^vocab:exercise-type:${VERBS_REFERENCE_ID}:${PRACTICE_TYPE}${METRIC}`,
);

const TOPIC_EXAM_KEY = new RegExp(`^grammar:topic-exam:[1-9]\\d*${METRIC}`);
const LEVEL_EXAM_KEY = /^grammar:level:(?:A1|A2|B1|B2|C1|C2)$/;
const GAME_KEY =
  /^game:(?:complete|mastery):([a-z0-9-]+):(?:a1|a2|b1|b2|c1|c2)$/;

const GAME_IDS: ReadonlySet<string> = new Set(
  gameCatalogItems.map((game) => game.id),
);

const SERVER_ONLY_REASONS: ReadonlySet<PointsEventReason> = new Set([
  "VOCABULARY_LEARN",
  "VOCABULARY_WORDS_TIME",
  "VOCABULARY_TEST_COMPLETE",
  "ACHIEVEMENT_MILESTONE",
]);

export function isClientReportableReason(reason: PointsEventReason): boolean {
  return !SERVER_ONLY_REASONS.has(reason);
}

function isSectionKey(
  sourceKey: string,
  prefix: string,
  getSection: (id: string) => { id: string } | null,
): boolean {
  if (!sourceKey.startsWith(prefix)) {
    return false;
  }
  const id = sourceKey.slice(prefix.length);
  return getSection(id)?.id === id;
}

function isExerciseKey(sourceKey: string): boolean {
  const topicId = TOPIC_KEY.exec(sourceKey)?.[1];
  if (topicId) {
    return isLevelExamTopicId(topicId) || /^[1-9]\d*$/.test(topicId);
  }
  const reviewId = REVIEW_KEY.exec(sourceKey)?.[1];
  return Boolean(
    reviewId && getCombinedExerciseById(reviewId)?.id === reviewId,
  );
}

export function isRewardableKey(
  reason: PointsEventReason,
  sourceKey: string,
): boolean {
  switch (reason) {
    case "GRAMMAR_EXERCISE":
      return isExerciseKey(sourceKey);
    case "GRAMMAR_TOPIC_EXAM":
      return TOPIC_EXAM_KEY.test(sourceKey);
    case "GRAMMAR_LEVEL_EXAM":
      return LEVEL_EXAM_KEY.test(sourceKey);
    case "VOCABULARY_CATEGORY_EXERCISE":
      return WORD_GROUP_KEY.test(sourceKey) || VERBS_KEY.test(sourceKey);
    case "READING_PRACTICE":
      return isSectionKey(
        sourceKey,
        "reading:practice:",
        getReadingSectionById,
      );
    case "LISTENING_PRACTICE":
      return isSectionKey(
        sourceKey,
        "listening:practice:",
        getListeningSectionById,
      );
    case "WRITING_PRACTICE":
      return isSectionKey(
        sourceKey,
        "writing:practice:",
        getWritingSectionById,
      );
    case "SPEAKING_PRACTICE":
      return isSectionKey(
        sourceKey,
        "speaking:practice:",
        getSpeakingSectionById,
      );
    case "GAME_COMPLETE":
      return GAME_IDS.has(GAME_KEY.exec(sourceKey)?.[1] ?? "");
    case "READING_EXAM":
    case "SECTION_STUDY_COMPLETE":
      return false;
    default:
      return true;
  }
}
