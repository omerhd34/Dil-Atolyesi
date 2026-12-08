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
