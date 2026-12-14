import type { TopicTestPart } from "@/lib/topicExamDraftStorage";
import { shuffleRandom } from "@/lib/seededRandom";

export const TOPIC_TEST_SESSION_SIZE = 33;

function testItemKey(item: {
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

function uniqueTestItems<T extends { id: string }>(items: readonly T[]): T[] {
  const seen = new Set<string>();
  const unique: T[] = [];
  for (const item of items) {
    const key = testItemKey(item);
    if (seen.has(item.id) || seen.has(key)) {
      continue;
    }
    seen.add(item.id);
    seen.add(key);
    unique.push(item);
  }
  return unique;
}

export function testSessionSize(
  itemCount: number,
  limit: number = TOPIC_TEST_SESSION_SIZE,
): number {
  return Math.min(limit, Math.max(itemCount, 0));
}

export function isTestSessionOrder(
  ids: readonly string[] | undefined,
  items: readonly { id: string }[],
  limit: number = TOPIC_TEST_SESSION_SIZE,
): ids is string[] {
  if (!ids || ids.length === 0) {
    return false;
  }
  const available = uniqueTestItems(items);
  const target = testSessionSize(available.length, limit);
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

export function pickTestSessionIds<T extends { id: string }>(
  items: readonly T[],
  limit: number = TOPIC_TEST_SESSION_SIZE,
): string[] {
  const unique = uniqueTestItems(items);
  const count = testSessionSize(unique.length, limit);
  return shuffleRandom(unique)
    .slice(0, count)
    .map((item) => item.id);
}

export function resolveTestSessionOrderIds<T extends { id: string }>(
  items: readonly T[],
  saved: readonly string[] | undefined,
  sessionStarted: boolean,
  freshOrder: { current: string[] | null },
  limit: number = TOPIC_TEST_SESSION_SIZE,
): string[] {
  if (items.length === 0) {
    return [];
  }
  if (sessionStarted && isTestSessionOrder(saved, items, limit)) {
    return [...saved];
  }
  const current = freshOrder.current;
  if (!current || !isTestSessionOrder(current, items, limit)) {
    freshOrder.current = pickTestSessionIds(items, limit);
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

type TestPartDraftLike =
  | {
      active: boolean;
      index: number;
      correct: number;
      total: number;
      slots: { checked: boolean }[];
    }
  | undefined;

export function testPartSessionStarted(
  part: TopicTestPart,
  partDraft: TestPartDraftLike,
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

export function testPartProgressPercent(
  _part: TopicTestPart,
  _partDraft: TestPartDraftLike,
  passed: boolean,
): number {
  return passed ? 100 : 0;
}
