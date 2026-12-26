import { writingCatalog } from "@/data/writings/catalog";
import type {
  WritingLevel,
  WritingSection,
  WritingSectionSummary,
} from "@/data/writings/types";

export const WRITING_LEVEL_ORDER: WritingLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const writingSections: WritingSectionSummary[] = writingCatalog;

const sectionsById = new Map<string, WritingSectionSummary>(
  writingSections.map((section) => [section.id, section]),
);

export function getWritingSectionById(
  id: string,
): WritingSectionSummary | null {
  return sectionsById.get(id) ?? null;
}

export function getWritingSectionsByLevel(
  level: WritingLevel,
): WritingSectionSummary[] {
  return writingSections.filter((section) => section.level === level);
}

export function getWritingSectionIndexInLevel(sectionId: string): number {
  const section = getWritingSectionById(sectionId);
  if (!section) {
    return 0;
  }
  const levelSections = getWritingSectionsByLevel(section.level);
  return levelSections.findIndex((item) => item.id === sectionId) + 1;
}

export function getNextWritingSection(
  sectionId: string,
): WritingSectionSummary | null {
  const section = getWritingSectionById(sectionId);
  if (!section) {
    return null;
  }
  const levelSections = getWritingSectionsByLevel(section.level);
  const index = levelSections.findIndex((item) => item.id === sectionId);
  if (index < 0 || index >= levelSections.length - 1) {
    return null;
  }
  return levelSections[index + 1];
}

export function getWritingSpeakText(section: WritingSection): string {
  return section.model.messages.map((message) => message.text).join(" ");
}
