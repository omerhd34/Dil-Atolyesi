import { a1ReadingSections } from "@/data/readings/a1/sections";
import { a2ReadingSections } from "@/data/readings/a2/sections";
import { b1ReadingSections } from "@/data/readings/b1/sections";
import { b2ReadingSections } from "@/data/readings/b2/sections";
import { c1ReadingSections } from "@/data/readings/c1/sections";
import { c2ReadingSections } from "@/data/readings/c2/sections";
import type { ReadingSection } from "@/data/readings/types";

const fullSectionsById = new Map<string, ReadingSection>(
  [
    ...a1ReadingSections,
    ...a2ReadingSections,
    ...b1ReadingSections,
    ...b2ReadingSections,
    ...c1ReadingSections,
    ...c2ReadingSections,
  ].map((section) => [section.id, section]),
);

export function getFullReadingSectionById(id: string): ReadingSection | null {
  return fullSectionsById.get(id) ?? null;
}

export function getReadingSpeakText(section: ReadingSection): string {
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
