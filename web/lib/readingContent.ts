import { readingCatalog } from "@/data/readings/catalog";
import type {
  ReadingLevel,
  ReadingSectionSummary,
} from "@/data/readings/types";

export const READING_LEVEL_ORDER: ReadingLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const readingSections: ReadingSectionSummary[] = readingCatalog;

const sectionsById = new Map<string, ReadingSectionSummary>(
  readingSections.map((section) => [section.id, section]),
);

export function getReadingSectionById(id: string): ReadingSectionSummary | null {
  return sectionsById.get(id) ?? null;
}

export function getReadingSectionsByLevel(
  level: ReadingLevel,
): ReadingSectionSummary[] {
  return readingSections.filter((section) => section.level === level);
}

export function getReadingSectionIndexInLevel(sectionId: string): number {
  const section = getReadingSectionById(sectionId);
  if (!section) {
    return 0;
  }
  const levelSections = getReadingSectionsByLevel(section.level);
  return levelSections.findIndex((item) => item.id === sectionId) + 1;
}

export function getNextReadingSection(
  sectionId: string,
): ReadingSectionSummary | null {
  const section = getReadingSectionById(sectionId);
  if (!section) {
    return null;
  }
  const levelSections = getReadingSectionsByLevel(section.level);
  const index = levelSections.findIndex((item) => item.id === sectionId);
  if (index < 0 || index >= levelSections.length - 1) {
    return null;
  }
  return levelSections[index + 1];
}
