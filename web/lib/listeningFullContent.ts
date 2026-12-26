import { a1ListeningSections } from "@/data/listenings/a1/sections";
import { a2ListeningSections } from "@/data/listenings/a2/sections";
import { b1ListeningSections } from "@/data/listenings/b1/sections";
import { b2ListeningSections } from "@/data/listenings/b2/sections";
import { c1ListeningSections } from "@/data/listenings/c1/sections";
import { c2ListeningSections } from "@/data/listenings/c2/sections";
import type { ListeningSection } from "@/data/listenings/types";

const fullSectionsById = new Map<string, ListeningSection>(
  [
    ...a1ListeningSections,
    ...a2ListeningSections,
    ...b1ListeningSections,
    ...b2ListeningSections,
    ...c1ListeningSections,
    ...c2ListeningSections,
  ].map((section) => [section.id, section]),
);

export function getFullListeningSectionById(
  id: string,
): ListeningSection | null {
  return fullSectionsById.get(id) ?? null;
}

export function getListeningSpeakText(section: ListeningSection): string {
  const parts: string[] = [];
  if (section.body.intro) {
    parts.push(section.body.intro);
  }
  for (const paragraph of section.body.paragraphs) {
    parts.push(paragraph.en);
  }
  if (section.subsections) {
    for (const subsection of section.subsections) {
      for (const paragraph of subsection.paragraphs) {
        parts.push(paragraph.en);
      }
    }
  }
  return parts.join(" ");
}
