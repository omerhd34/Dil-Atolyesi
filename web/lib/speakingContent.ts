import { speakingCatalog } from "@/data/speakings/catalog";
import type {
  SpeakingLevel,
  SpeakingSectionSummary,
} from "@/data/speakings/types";

export const SPEAKING_LEVEL_ORDER: SpeakingLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const speakingSections: SpeakingSectionSummary[] = speakingCatalog;

const sectionsById = new Map<string, SpeakingSectionSummary>(
  speakingSections.map((section) => [section.id, section]),
);

export function getSpeakingSectionById(
  id: string,
): SpeakingSectionSummary | null {
  return sectionsById.get(id) ?? null;
}

export function getSpeakingSectionsByLevel(
  level: SpeakingLevel,
): SpeakingSectionSummary[] {
  return speakingSections.filter((section) => section.level === level);
}

export function getSpeakingSectionIndexInLevel(sectionId: string): number {
  const section = getSpeakingSectionById(sectionId);
  if (!section) {
    return 0;
  }
  const levelSections = getSpeakingSectionsByLevel(section.level);
  return levelSections.findIndex((item) => item.id === sectionId) + 1;
}

export function getNextSpeakingSection(
  sectionId: string,
): SpeakingSectionSummary | null {
  const section = getSpeakingSectionById(sectionId);
  if (!section) {
    return null;
  }
  const levelSections = getSpeakingSectionsByLevel(section.level);
  const index = levelSections.findIndex((item) => item.id === sectionId);
  if (index < 0 || index >= levelSections.length - 1) {
    return null;
  }
  return levelSections[index + 1];
}
