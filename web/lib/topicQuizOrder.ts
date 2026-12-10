import type { TopicQuizPart } from "@/lib/topicExamDraftStorage";
import { shuffleRandom } from "@/lib/seededRandom";

export const TOPIC_QUIZ_SESSION_SIZE = 33;

function quizItemKey(item: {
  id: string;
  type?: string;
  prompt?: string;
  answer?: string;
  speakText?: string;
}): string {
  const prompt = item.prompt?.trim().toLocaleLowerCase("tr") ?? "";
  const answer = item.answer?.trim().toLocaleLowerCase("tr") ?? "";
  const speakText = item.speakText?.trim().toLocaleLowerCase("tr") ?? "";
  if (!prompt && !answer && !speakText) {
    return item.id;
  }
  return `${item.type ?? ""}|${prompt}|${answer}|${speakText}`;
}

function uniqueQuizItems<T extends { id: string }>(items: readonly T[]): T[] {
  const seen = new Set<string>();
  const unique: T[] = [];
  for (const item of items) {
    const key = quizItemKey(item);
    if (seen.has(item.id) || seen.has(key)) {
      continue;
    }
    seen.add(item.id);
    seen.add(key);
    unique.push(item);
  }
  return unique;
}

export function quizSessionSize(
  itemCount: number,
  limit: number = TOPIC_QUIZ_SESSION_SIZE,
): number {
  return Math.min(limit, Math.max(itemCount, 0));
}

export function isQuizSessionOrder(
  ids: readonly string[] | undefined,
  items: readonly { id: string }[],
  limit: number = TOPIC_QUIZ_SESSION_SIZE,
): ids is string[] {
  if (!ids || ids.length === 0) {
    return false;
  }
  const available = uniqueQuizItems(items);
  const target = quizSessionSize(available.length, limit);
  if (ids.length !== target) {
    return false;
  }
  const known = new Set(available.map((item) => item.id));
  const seen = new Set<string>();
  for (const id of ids) {
    if (!known.has(id) || seen.has(id)) {
      return false;
    }
    seen.add(id);
  }
  return true;
}

export function pickQuizSessionIds<T extends { id: string }>(
  items: readonly T[],
  limit: number = TOPIC_QUIZ_SESSION_SIZE,
): string[] {
  const unique = uniqueQuizItems(items);
  const count = quizSessionSize(unique.length, limit);
  return shuffleRandom(unique)
    .slice(0, count)
    .map((item) => item.id);
}

export function resolveQuizSessionOrderIds<T extends { id: string }>(
  items: readonly T[],
  saved: readonly string[] | undefined,
  sessionStarted: boolean,
  freshOrder: { current: string[] | null },
  limit: number = TOPIC_QUIZ_SESSION_SIZE,
): string[] {
  if (items.length === 0) {
    return [];
  }
  if (sessionStarted && isQuizSessionOrder(saved, items, limit)) {
    return [...saved];
  }
  const current = freshOrder.current;
  if (!current || !isQuizSessionOrder(current, items, limit)) {
    freshOrder.current = pickQuizSessionIds(items, limit);
  }
  return freshOrder.current ? [...freshOrder.current] : [];
}

export function orderItemsByIds<T extends { id: string }>(
  items: readonly T[],
  ids: readonly string[],
): T[] {
  if (ids.length === 0) {
    return [...items];
  }
  const map = new Map(items.map((item) => [item.id, item]));
  const ordered: T[] = [];
  for (const id of ids) {
    const item = map.get(id);
    if (item) {
      ordered.push(item);
    }
  }
  return ordered.length === ids.length ? ordered : [...items];
}

type QuizPartDraftLike =
  | {
      active: boolean;
      index: number;
      correct: number;
      total: number;
      slots: { checked: boolean }[];
    }
  | undefined;

export function quizPartSessionStarted(
  part: TopicQuizPart,
  partDraft: QuizPartDraftLike,
): boolean {
  if (!partDraft?.active) {
    return false;
  }
  if (partDraft.index > 0) {
    return true;
  }
  if (part === "crossword" || partDraft.slots.length === 0) {
    return partDraft.correct > 0;
  }
  return partDraft.slots.some((slot) => slot.checked);
}

export function quizPartProgressPercent(
  _part: TopicQuizPart,
  _partDraft: QuizPartDraftLike,
  passed: boolean,
): number {
  return passed ? 100 : 0;
}
