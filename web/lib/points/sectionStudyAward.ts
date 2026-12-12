import { awardPointsActivityAsync } from "@/lib/points/award";
import type { PointsEventReason } from "@/lib/points/reasons";

async function awardLessonTime(
  reason: PointsEventReason,
  sourceKey: string,
): Promise<void> {
  await awardPointsActivityAsync(reason, sourceKey);
}

export function awardReadingLessonTime(sectionId: string): void {
  void awardLessonTime("READING_LESSON_TIME", `reading:lesson:${sectionId}`);
}

export function awardListeningLessonTime(sectionId: string): void {
  void awardLessonTime(
    "LISTENING_LESSON_TIME",
    `listening:lesson:${sectionId}`,
  );
}

export function awardWritingLessonTime(sectionId: string): void {
  void awardLessonTime("WRITING_LESSON_TIME", `writing:lesson:${sectionId}`);
}

export function awardSpeakingLessonTime(sectionId: string): void {
  void awardLessonTime("SPEAKING_LESSON_TIME", `speaking:lesson:${sectionId}`);
}

export function awardSectionStudyComplete(sourceKey: string): void {
  void awardLessonTime("SECTION_STUDY_COMPLETE", sourceKey);
}

let readGrammarTopicProgress: (topicId: string) => number = () => 0;

export function setGrammarTopicProgressReader(
  reader: (topicId: string) => number,
): void {
  readGrammarTopicProgress = reader;
}

export function grammarTopicPercent(topicId: string): number {
  return readGrammarTopicProgress(topicId);
}

export function noteGrammarTopicCompletion(
  topicId: string,
  wasPercent: number,
): void {
  if (wasPercent >= 100) {
    return;
  }
  if (readGrammarTopicProgress(topicId) >= 100) {
    awardSectionStudyComplete(`grammar:topic:${topicId}`);
  }
}

export function noteSkillSectionCompletion(
  sourceKey: string,
  wasComplete: boolean,
  isComplete: boolean,
): void {
  if (!wasComplete && isComplete) {
    awardSectionStudyComplete(sourceKey);
  }
}
