import { listeningCatalog } from "@/data/listenings/catalog";
import type {
  ListeningLevel,
  ListeningSectionSummary,
} from "@/data/listenings/types";

export const LISTENING_LEVEL_ORDER: ListeningLevel[] = [
  "A1",
  "A2",
  "B1",
  "B2",
  "C1",
  "C2",
];

export const listeningSections: ListeningSectionSummary[] = listeningCatalog;

const sectionsById = new Map<string, ListeningSectionSummary>(
  listeningSections.map((section) => [section.id, section]),
);

export function getListeningSectionById(
  id: string,
): ListeningSectionSummary | null {
  return sectionsById.get(id) ?? null;
}

export function getListeningSectionsByLevel(
  level: ListeningLevel,
): ListeningSectionSummary[] {
  return listeningSections.filter((section) => section.level === level);
}

export function getListeningSectionIndexInLevel(sectionId: string): number {
  const section = getListeningSectionById(sectionId);
  if (!section) {
    return 0;
  }
  const levelSections = getListeningSectionsByLevel(section.level);
  return levelSections.findIndex((item) => item.id === sectionId) + 1;
}

export function getNextListeningSection(
  sectionId: string,
): ListeningSectionSummary | null {
  const section = getListeningSectionById(sectionId);
  if (!section) {
    return null;
  }
  const levelSections = getListeningSectionsByLevel(section.level);
  const index = levelSections.findIndex((item) => item.id === sectionId);
  if (index < 0 || index >= levelSections.length - 1) {
    return null;
  }
  return levelSections[index + 1];
}
