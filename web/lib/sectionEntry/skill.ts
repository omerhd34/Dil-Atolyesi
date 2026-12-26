import {
  LISTENING_PROGRESS_EVENT,
  listeningSectionPercent,
} from "@/lib/listeningProgressStorage";
import {
  READING_PROGRESS_EVENT,
  readingSectionPercent,
} from "@/lib/readingProgressStorage";
import type {
  SectionEntry,
  SectionEntrySource,
} from "@/lib/sectionEntry/types";
import {
  SPEAKING_PROGRESS_EVENT,
  speakingSectionPercent,
} from "@/lib/speakingProgressStorage";
import {
  WRITING_PROGRESS_EVENT,
  writingSectionPercent,
} from "@/lib/writingProgressStorage";

export type SkillKey = "reading" | "listening" | "writing" | "speaking";

const SKILL_ENTRY_SOURCES: Record<SkillKey, SectionEntrySource> = {
  reading: {
    scope: "reading",
    events: [READING_PROGRESS_EVENT],
    hasProgress: (id) => readingSectionPercent(id) > 0,
  },
  listening: {
    scope: "listening",
    events: [LISTENING_PROGRESS_EVENT],
    hasProgress: (id) => listeningSectionPercent(id) > 0,
  },
  writing: {
    scope: "writing",
    events: [WRITING_PROGRESS_EVENT],
    hasProgress: (id) => writingSectionPercent(id) > 0,
  },
  speaking: {
    scope: "speaking",
    events: [SPEAKING_PROGRESS_EVENT],
    hasProgress: (id) => speakingSectionPercent(id) > 0,
  },
};

export function skillSectionEntry(
  skill: SkillKey,
  sectionId: string,
): SectionEntry {
  return { source: SKILL_ENTRY_SOURCES[skill], id: sectionId };
}
