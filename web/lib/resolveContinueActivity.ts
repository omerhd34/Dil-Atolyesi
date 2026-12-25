import { getGameCatalogItem, type GameCatalogItem } from "@/data/games/catalog";
import { getCombinedExerciseById } from "@/data/combinedExercises";
import { getDashboardTopicById } from "@/data/grammar/dashboardTopics";
import { getListeningSectionById } from "@/data/listenings";
import { getReadingSectionById } from "@/data/readings";
import { getWritingSectionById } from "@/data/writings";
import { getVocabularyCategoryById } from "@/data/vocabulary";
import { isVocabularyReferenceId } from "@/lib/vocabularyReferenceRoutes";
import {
  findVocabularyCategoryBySlug,
  isVocabularyWordClass,
  legacyVocabularyCategoryPath,
  parseVocabularyLevelParam,
  parseVocabularyWordClassParam,
  vocabularyCategoryPath,
  vocabularyGroupExercisesPath,
  vocabularyGroupPath,
} from "@/lib/vocabularyPaths";
import { getSpeakingSectionById } from "@/lib/speakingContent";
import type {
  ContinueActivity,
  ContinueActivityKind,
  ContinueActivitySkill,
} from "@/lib/continueActivityStorage";
import { activitySkill } from "@/lib/continueActivityStorage";
import { LISTENING_SECTION_ANCHORS } from "@/lib/listeningSectionTab";
import {
  isReadingPracticeHash,
  READING_SECTION_ANCHORS,
} from "@/lib/readingSectionTab";
import { SPEAKING_SECTION_ANCHORS } from "@/lib/speakingSectionTab";
import { WRITING_SECTION_ANCHORS } from "@/lib/writingSectionTab";
import { normalizeLegacyWorkshopPath } from "@/lib/appPaths";
import {
  LEGACY_WORKSHOP_HASH_TO_SEGMENT,
  parseWorkshopSkillHubSegment,
  WORKSHOP_GRAMMAR_VERBS_PATH,
  workshopSkillHubPath,
} from "@/lib/workshopSectionRoutes";

function hashIdFrom(hash: string): string {
  return hash.replace(/^#/, "");
}

function isReadingPractice(hash: string, search: string): boolean {
  const hashId = hashIdFrom(hash);
  if (isReadingPracticeHash(hashId)) {
    return true;
  }

  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  );
  const tab = params.get("tab");
  return tab === "practice" || tab === "exam";
}

function parseVerbsReferenceActivity(
  search: string,
): Omit<ContinueActivity, "updatedAt"> {
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search,
  );
  const query = params.toString();
  const href = query
    ? `${WORKSHOP_GRAMMAR_VERBS_PATH}?${query}`
    : WORKSHOP_GRAMMAR_VERBS_PATH;
  const isVerbExercises = params.get("tab") === "exercises";

  return {
    kind: isVerbExercises
      ? "vocabulary_reference_exercises"
      : "vocabulary_reference",
    href,
    vocabularyRefId: "verbs",
  };
}

function parseReadingActivity(
  sectionId: string,
  hash: string,
  search: string,
): Omit<ContinueActivity, "updatedAt"> | null {
  if (!getReadingSectionById(sectionId)) {
    return null;
  }

  const isPractice = isReadingPractice(hash, search);
  return {
    kind: isPractice ? "reading_exercises" : "reading_text",
    href: isPractice
      ? `/reading/${sectionId}#${READING_SECTION_ANCHORS.practice}`
      : `/reading/${sectionId}`,
    readingId: sectionId,
  };
}

export function parseContinueActivityFromPath(
  pathname: string,
  search = "",
  hash = "",
): Omit<ContinueActivity, "updatedAt"> | null {
  let path = pathname.replace(/\/+$/, "") || "/";
  path = normalizeLegacyWorkshopPath(path);
  if (path.startsWith("/kelime")) {
    path = path.replace(/^\/kelime/, "/vocabulary");
  }
  if (
    path === "/vocabulary/sinav" ||
    path.endsWith("/bilinen") ||
    path.endsWith("/bugun-calisilan")
  ) {
    path = path
      .replace(/\/sinav$/, "/exam")
      .replace(/\/bilinen$/, "/known-words")
      .replace(/\/bugun-calisilan$/, "/word-notebook");
  }

  if (
    path === "/vocabulary/exam" ||
    path === "/vocabulary/word-notebook/practice"
  ) {
    return {
      kind: "vocabulary_test",
      href: "/vocabulary/word-notebook/practice",
    };
  }

  const vocabularyCategoryMatch = path.match(
    /^\/vocabulary\/([^/]+)\/([^/]+)\/([^/]+)(?:\/(\d+)(?:\/(exercises))?)?$/,
  );
  if (vocabularyCategoryMatch) {
    const [, firstSegment, secondSegment, sectionSegment, group, exercises] =
      vocabularyCategoryMatch;
    const level =
      parseVocabularyLevelParam(firstSegment) ??
      parseVocabularyLevelParam(secondSegment);
    const wordClass =
      parseVocabularyWordClassParam(secondSegment) ??
      parseVocabularyWordClassParam(firstSegment);
    const category =
      wordClass && level
        ? findVocabularyCategoryBySlug(wordClass, level, sectionSegment)
        : undefined;
    if (category) {
      const groupNumber = group ? Number(group) : null;
      const isExercises = Boolean(exercises) && groupNumber !== null;
      return {
        kind: isExercises ? "vocabulary_exercises" : "vocabulary_category",
        href:
          groupNumber === null
            ? vocabularyCategoryPath(category.id)
            : isExercises
              ? vocabularyGroupExercisesPath(category.id, groupNumber)
              : vocabularyGroupPath(category.id, groupNumber),
        categoryId: category.id,
      };
    }
  }

  const vocabularyMatch = path.match(/^\/vocabulary\/([^/]+)$/);
  if (vocabularyMatch) {
    const segment = vocabularyMatch[1];
    const params = new URLSearchParams(
      search.startsWith("?") ? search.slice(1) : search,
    );
    const query = params.toString();

    if (isVocabularyWordClass(segment)) {
      return null;
    }

    if (isVocabularyReferenceId(segment)) {
      const href = query
        ? `/vocabulary/${segment}?${query}`
        : `/vocabulary/${segment}`;
      return {
        kind: "vocabulary_reference",
        href,
        vocabularyRefId: segment,
      };
    }

    if (!getVocabularyCategoryById(segment)) {
      return null;
    }

    const isExercises = params.get("tab") === "exercises";
    const href =
      legacyVocabularyCategoryPath(segment, {
        group: params.get("group") ?? undefined,
        tab: params.get("tab") ?? undefined,
      }) ?? vocabularyCategoryPath(segment);

    return {
      kind:
        isExercises && params.get("group")
          ? "vocabulary_exercises"
          : "vocabulary_category",
      href,
      categoryId: segment,
    };
  }

  if (path === WORKSHOP_GRAMMAR_VERBS_PATH) {
    return parseVerbsReferenceActivity(search);
  }

  const combinedMatch = path.match(/^\/grammar\/combined\/([^/]+)$/);
  if (combinedMatch) {
    return {
      kind: "combined_exercise",
      href: `/grammar/combined/${combinedMatch[1]}`,
      combinedId: combinedMatch[1],
    };
  }

  const topicMatch = path.match(
    /^\/grammar\/([^/]+)\/(lesson|exercises|exam)$/,
  );
  if (topicMatch) {
    const topicId = topicMatch[1];
    const section = topicMatch[2];
    const kind: ContinueActivityKind =
      section === "lesson"
        ? "topic_lesson"
        : section === "exercises"
          ? "topic_exercises"
          : "topic_exam";

    return {
      kind,
      href: `/grammar/${topicId}/${section}`,
      topicId,
    };
  }

  const readingNestedMatch = path.match(
    /^\/reading\/([^/]+)\/(text|practice|exam)$/,
  );
  if (readingNestedMatch) {
    const nestedHash =
      readingNestedMatch[2] === "text"
        ? ""
        : `#${READING_SECTION_ANCHORS.practice}`;
    return parseReadingActivity(readingNestedMatch[1], nestedHash, "");
  }

  const readingMatch = path.match(/^\/reading\/([^/]+)$/);
  if (readingMatch) {
    return parseReadingActivity(readingMatch[1], hash, search);
  }

  const listeningMatch = path.match(/^\/listening\/([^/]+)$/);
  if (listeningMatch) {
    const sectionId = listeningMatch[1];
    if (!getListeningSectionById(sectionId)) {
      return null;
    }
    const hashId = hash.replace(/^#/, "");
    const isPractice = hashId === LISTENING_SECTION_ANCHORS.practice;
    return {
      kind: isPractice ? "listening_exercises" : "listening_audio",
      href: isPractice
        ? `/listening/${sectionId}#${LISTENING_SECTION_ANCHORS.practice}`
        : `/listening/${sectionId}`,
      listeningId: sectionId,
    };
  }

  const writingMatch = path.match(/^\/writing\/([^/]+)$/);
  if (writingMatch) {
    const sectionId = writingMatch[1];
    if (!getWritingSectionById(sectionId)) {
      return null;
    }
    const hashId = hash.replace(/^#/, "");
    const isPractice = hashId === WRITING_SECTION_ANCHORS.practice;
    return {
      kind: isPractice ? "writing_exercises" : "writing_model",
      href: isPractice
        ? `/writing/${sectionId}#${WRITING_SECTION_ANCHORS.practice}`
        : `/writing/${sectionId}`,
      writingId: sectionId,
    };
  }

  const speakingMatch = path.match(/^\/speaking\/([^/]+)$/);
  if (speakingMatch) {
    const sectionId = speakingMatch[1];
    if (!getSpeakingSectionById(sectionId)) {
      return null;
    }
    const params = new URLSearchParams(
      search.startsWith("?") ? search.slice(1) : search,
    );
    const hashId = hash.replace(/^#/, "");
    const isPractice =
      params.get("tab") === "practice" ||
      hashId === SPEAKING_SECTION_ANCHORS.practice;
    return {
      kind: isPractice ? "speaking_exercises" : "speaking_model",
      href: isPractice
        ? `/speaking/${sectionId}?tab=practice`
        : `/speaking/${sectionId}`,
      speakingId: sectionId,
    };
  }

  const gameMatch = path.match(/^\/games\/([^/]+)$/);
  if (gameMatch) {
    const gameId = gameMatch[1];
    if (!getGameCatalogItem(gameId)) {
      return null;
    }
    return {
      kind: "game_play",
      href: `/games/${gameId}`,
      gameId,
    };
  }

  const hubSkill = parseWorkshopSkillHubSegment(path);
  if (hubSkill) {
    return {
      kind: "skill_hub",
      href: workshopSkillHubPath(hubSkill),
      skill: hubSkill,
    };
  }

  if (path === "/dashboard" || path === "/") {
    const legacySegment = LEGACY_WORKSHOP_HASH_TO_SEGMENT[hashIdFrom(hash)];
    const legacySkill = legacySegment
      ? parseWorkshopSkillHubSegment(`/${legacySegment}`)
      : null;
    if (legacySkill) {
      return {
        kind: "skill_hub",
        href: workshopSkillHubPath(legacySkill),
        skill: legacySkill,
      };
    }
  }

  return null;
}

export type ContinueActivityDisplay = {
  title: string;
  kindLabel: string;
};

type VocabularyReferenceTitles = Record<
  "word-notebook" | "known-words" | "verbs" | "false-friends",
  string
>;

type ContinueActivityLabels = {
  vocabularyTest: string;
  vocabularyReferenceTitles: VocabularyReferenceTitles;
  combinedExercise: string;
  skillReading: string;
  skillListening: string;
  skillWriting: string;
  skillSpeaking: string;
  skillTopics: string;
  skillVocabulary: string;
  skillGames: string;
  skillHubHomeTitle: string;
  gameTitle: (translationKey: string) => string;
  gameCategory: (category: GameCatalogItem["skillCategory"]) => string;
  fallbackTitle: string;
};

function gamePlayKindLabel(
  catalogItem: GameCatalogItem | undefined,
  labels: ContinueActivityLabels,
): string {
  if (!catalogItem) {
    return labels.skillGames;
  }
  return `${labels.skillGames}/${labels.gameCategory(catalogItem.skillCategory)}`;
}

function mainSectionLabel(
  skill: ContinueActivitySkill | null,
  labels: ContinueActivityLabels,
): string {
  switch (skill) {
    case "reading":
      return labels.skillReading;
    case "listening":
      return labels.skillListening;
    case "writing":
      return labels.skillWriting;
    case "speaking":
      return labels.skillSpeaking;
    case "topics":
      return labels.skillTopics;
    case "vocabulary":
      return labels.skillVocabulary;
    case "games":
      return labels.skillGames;
    default:
      return labels.fallbackTitle;
  }
}

export function resolveContinueActivityDisplay(
  activity: ContinueActivity,
  labels: ContinueActivityLabels,
): ContinueActivityDisplay {
  const sectionLabel = mainSectionLabel(activitySkill(activity), labels);

  switch (activity.kind) {
    case "vocabulary_test":
      return {
        title: labels.vocabularyTest,
        kindLabel: sectionLabel,
      };
    case "vocabulary_reference":
    case "vocabulary_reference_exercises": {
      const refId = activity.vocabularyRefId;
      const title =
        refId && refId in labels.vocabularyReferenceTitles
          ? labels.vocabularyReferenceTitles[
              refId as keyof VocabularyReferenceTitles
            ]
          : labels.fallbackTitle;
      return {
        title,
        kindLabel: sectionLabel,
      };
    }
    case "vocabulary_category":
    case "vocabulary_exercises": {
      const category = activity.categoryId
        ? getVocabularyCategoryById(activity.categoryId)
        : undefined;
      return {
        title: category?.title ?? labels.fallbackTitle,
        kindLabel: sectionLabel,
      };
    }
    case "topic_lesson":
    case "topic_exercises":
    case "topic_exam": {
      const topic = activity.topicId
        ? getDashboardTopicById(activity.topicId)
        : undefined;
      return {
        title: topic?.title ?? labels.fallbackTitle,
        kindLabel: sectionLabel,
      };
    }
    case "combined_exercise": {
      const combined = activity.combinedId
        ? getCombinedExerciseById(activity.combinedId)
        : undefined;
      return {
        title: combined
          ? `${combined.level} · ${labels.combinedExercise}`
          : labels.combinedExercise,
        kindLabel: sectionLabel,
      };
    }
    case "reading_text":
    case "reading_exercises": {
      const section = activity.readingId
        ? getReadingSectionById(activity.readingId)
        : null;
      return {
        title: section?.title ?? labels.fallbackTitle,
        kindLabel: sectionLabel,
      };
    }
    case "listening_audio":
    case "listening_exercises": {
      const section = activity.listeningId
        ? getListeningSectionById(activity.listeningId)
        : null;
      return {
        title: section?.title ?? labels.fallbackTitle,
        kindLabel: sectionLabel,
      };
    }
    case "writing_model":
    case "writing_exercises": {
      const section = activity.writingId
        ? getWritingSectionById(activity.writingId)
        : null;
      return {
        title: section?.title ?? labels.fallbackTitle,
        kindLabel: sectionLabel,
      };
    }
    case "speaking_model":
    case "speaking_exercises": {
      const section = activity.speakingId
        ? getSpeakingSectionById(activity.speakingId)
        : null;
      return {
        title: section?.title ?? labels.fallbackTitle,
        kindLabel: sectionLabel,
      };
    }
    case "game_play": {
      const catalogItem = activity.gameId
        ? getGameCatalogItem(activity.gameId)
        : undefined;
      return {
        title: catalogItem
          ? labels.gameTitle(catalogItem.translationKey)
          : labels.fallbackTitle,
        kindLabel: gamePlayKindLabel(catalogItem, labels),
      };
    }
    case "skill_hub":
      return {
        title: labels.skillHubHomeTitle,
        kindLabel: sectionLabel,
      };
  }
}
