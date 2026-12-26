import { clearExerciseDraftStorage } from "@/lib/exerciseDraftStorage";
import { clearLevelExamProgress } from "@/lib/levelExamProgressStorage";
import { clearPassedLevelExams } from "@/lib/levelExamStorage";
import { clearListeningProgressStorage } from "@/lib/listeningProgressStorage";
import { clearReadingProgressStorage } from "@/lib/readingProgressStorage";
import { clearSpeakingProgressStorage } from "@/lib/speakingProgressStorage";
import { clearTopicExamDrafts } from "@/lib/topicExamDraftStorage";
import { clearTopicProgressStorage } from "@/lib/topicProgressStorage";
import { clearVocabularyActivityStorage } from "@/lib/vocabularyActivityStorage";
import { clearLastVocabularyTestResult } from "@/lib/vocabularyTestResultStorage";
import { clearPlacementLevel } from "@/lib/placementStorage";
import { clearWritingProgressStorage } from "@/lib/writingProgressStorage";
import { UNLOCK_SCOPES } from "@/lib/sectionEntry/scopes";
import { clearSectionUnlocks } from "@/lib/sectionEntry/storage";
import type { ProgressResetScope } from "@/validators/progress.schema";

function clearGrammarClientProgress(): void {
  clearPassedLevelExams();
  clearLevelExamProgress();
  clearTopicProgressStorage();
  clearExerciseDraftStorage();
  clearTopicExamDrafts();
  clearSectionUnlocks("grammar");
}

function clearVocabularyClientProgress(): void {
  clearLastVocabularyTestResult();
  clearVocabularyActivityStorage();
  clearSectionUnlocks("vocabulary");
}

export function clearClientProgressForScope(scope: ProgressResetScope): void {
  switch (scope) {
    case "grammar":
      clearGrammarClientProgress();
      break;
    case "vocabulary":
      clearVocabularyClientProgress();
      break;
    case "reading":
      clearReadingProgressStorage();
      clearSectionUnlocks("reading");
      break;
    case "listening":
      clearListeningProgressStorage();
      clearSectionUnlocks("listening");
      break;
    case "writing":
      clearWritingProgressStorage();
      clearSectionUnlocks("writing");
      break;
    case "speaking":
      clearSpeakingProgressStorage();
      clearSectionUnlocks("speaking");
      break;
    case "all":
      clearGrammarClientProgress();
      clearVocabularyClientProgress();
      clearReadingProgressStorage();
      clearListeningProgressStorage();
      clearWritingProgressStorage();
      clearSpeakingProgressStorage();
      UNLOCK_SCOPES.forEach(clearSectionUnlocks);
      clearPlacementLevel();
      break;
    default: {
      const _exhaustive: never = scope;
      return _exhaustive;
    }
  }
}
