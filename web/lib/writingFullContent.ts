import { a1WritingSections } from "@/data/writings/a1/sections";
import { a2WritingSections } from "@/data/writings/a2/sections";
import { b1WritingSections } from "@/data/writings/b1/sections";
import { b2WritingSections } from "@/data/writings/b2/sections";
import { c1WritingSections } from "@/data/writings/c1/sections";
import { c2WritingSections } from "@/data/writings/c2/sections";
import type { WritingSection } from "@/data/writings/types";

const fullSectionsById = new Map<string, WritingSection>(
  [
    ...a1WritingSections,
    ...a2WritingSections,
    ...b1WritingSections,
    ...b2WritingSections,
    ...c1WritingSections,
    ...c2WritingSections,
  ].map((section) => [section.id, section]),
);

export function getFullWritingSectionById(id: string): WritingSection | null {
  return fullSectionsById.get(id) ?? null;
}
