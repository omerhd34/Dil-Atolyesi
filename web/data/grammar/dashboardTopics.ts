import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { TopicContent } from "@/data/grammar/types";
import {
  isLevelExamTopicId,
  resolveLevelExamTopicId,
} from "./levelExamTopicIds";
import { getOrderedGrammarTopicContents } from "./topicRegistry";

export type { CefrLevel };

export type DashboardSubtopic = {
  id: string;
  title: string;
  titleEng: string;
  titleEx: string;
  progress: number;
};

export type DashboardTopic = {
  id: string;
  title: string;
  titleEng: string;
  titleEx: string;
  level: CefrLevel;
  isExam?: boolean;
  subtopics: DashboardSubtopic[];
};

function subtopicsFromContent(content: TopicContent): DashboardSubtopic[] {
  const parts = content.lesson.parts;
  if (parts && parts.length > 0) {
    return parts.map((part) => ({
      id: part.id,
      title: part.title,
      titleEng: part.titleEn ?? content.titleEng,
      titleEx: part.shortTitle ?? part.title,
      progress: 0,
    }));
  }
  return [
    {
      id: `${content.topicId}-1`,
      title: content.title,
      titleEng: content.titleEng,
      titleEx: content.titleEx,
      progress: 0,
    },
  ];
}

function toDashboardTopic(content: TopicContent): DashboardTopic {
  return {
    id: content.topicId,
    title: content.title,
    titleEng: content.titleEng,
    titleEx: content.titleEx,
    level: content.level,
    isExam: isLevelExamTopicId(content.topicId) || undefined,
    subtopics: subtopicsFromContent(content),
  };
}

const LEVEL_ORDER: CefrLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const dashboardTopics: DashboardTopic[] = LEVEL_ORDER.flatMap(
  (level) => {
    const topics = getOrderedGrammarTopicContents().filter(
      (c) => c.level === level && !isLevelExamTopicId(c.topicId),
    );
    const exams = getOrderedGrammarTopicContents().filter(
      (c) => c.level === level && isLevelExamTopicId(c.topicId),
    );
    return [...topics, ...exams].map(toDashboardTopic);
  },
);

export function getDashboardTopicById(
  topicId: string,
): DashboardTopic | undefined {
  const direct = dashboardTopics.find((topic) => topic.id === topicId);
  if (direct) {
    return direct;
  }
  const resolved = resolveLevelExamTopicId(topicId);
  if (resolved === topicId) {
    return undefined;
  }
  return dashboardTopics.find((topic) => topic.id === resolved);
}

export function getTopicTitleEx(topicId: string, fallback = ""): string {
  return getDashboardTopicById(topicId)?.titleEx ?? fallback;
}
