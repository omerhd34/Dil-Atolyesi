import { a1SpeakingSections } from "@/data/speakings/a1/sections";
import { a2SpeakingSections } from "@/data/speakings/a2/sections";
import { b1SpeakingSections } from "@/data/speakings/b1/sections";
import { b2SpeakingSections } from "@/data/speakings/b2/sections";
import { c1SpeakingSections } from "@/data/speakings/c1/sections";
import { c2SpeakingSections } from "@/data/speakings/c2/sections";
import type { SpeakingSection } from "@/data/speakings/types";

const fullSectionsById = new Map<string, SpeakingSection>(
  [
    ...a1SpeakingSections,
    ...a2SpeakingSections,
    ...b1SpeakingSections,
    ...b2SpeakingSections,
    ...c1SpeakingSections,
    ...c2SpeakingSections,
  ].map((section) => [section.id, section]),
);

export function getFullSpeakingSectionById(id: string): SpeakingSection | null {
  return fullSectionsById.get(id) ?? null;
}
