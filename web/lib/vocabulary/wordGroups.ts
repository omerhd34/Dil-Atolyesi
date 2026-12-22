import type { VocabularyWord } from "@/data/vocabulary";

export const VOCABULARY_GROUP_SIZE = 10;

export const ACTIVE_VOCABULARY_GROUP_WINDOW = 3;

export type VocabularyWordGroup = {
  number: number;
  words: VocabularyWord[];
};

export function orderVocabularyWords(
  words: VocabularyWord[],
  priority?: string[],
): VocabularyWord[] {
  if (!priority || priority.length === 0) {
    return words;
  }
  const rank = new Map(priority.map((id, index) => [id, index]));
  return words
    .map((word, index) => ({ word, index }))
    .sort((a, b) => {
      const rankA = rank.get(a.word.id) ?? priority.length + a.index;
      const rankB = rank.get(b.word.id) ?? priority.length + b.index;
      return rankA - rankB;
    })
    .map((item) => item.word);
}

export function groupVocabularyWords(
  words: VocabularyWord[],
  priority?: string[],
): VocabularyWordGroup[] {
  const ordered = orderVocabularyWords(words, priority);
  const groups: VocabularyWordGroup[] = [];
  for (let start = 0; start < ordered.length; start += VOCABULARY_GROUP_SIZE) {
    groups.push({
      number: groups.length + 1,
      words: ordered.slice(start, start + VOCABULARY_GROUP_SIZE),
    });
  }
  const last = groups[groups.length - 1];
  if (groups.length > 1 && last.words.length < VOCABULARY_GROUP_SIZE / 2) {
    groups.pop();
    groups[groups.length - 1].words.push(...last.words);
  }
  return groups;
}

export function isVocabularyWordGroupComplete(
  group: VocabularyWordGroup,
  knownWordIds: ReadonlySet<string>,
): boolean {
  return (
    group.words.length > 0 &&
    group.words.every((word) => knownWordIds.has(word.id))
  );
}

export function getUnlockedVocabularyGroupCount(
  groups: readonly VocabularyWordGroup[],
  knownWordIds: ReadonlySet<string>,
): number {
  const completed = groups.reduce(
    (count, group) =>
      isVocabularyWordGroupComplete(group, knownWordIds) ? count + 1 : count,
    0,
  );
  return Math.min(groups.length, ACTIVE_VOCABULARY_GROUP_WINDOW + completed);
}

export function isVocabularyGroupUnlocked(
  groups: readonly VocabularyWordGroup[],
  groupNumber: number,
  knownWordIds: ReadonlySet<string>,
): boolean {
  const index = groups.findIndex((group) => group.number === groupNumber);
  if (index < 0) {
    return false;
  }
  return index < getUnlockedVocabularyGroupCount(groups, knownWordIds);
}

export function vocabularyKnownIdsFromStatuses(
  statuses: Readonly<Record<string, string>> | undefined,
): ReadonlySet<string> | null {
  if (!statuses) {
    return null;
  }
  const ids = new Set<string>();
  for (const [id, status] of Object.entries(statuses)) {
    if (status === "KNOWN") {
      ids.add(id);
    }
  }
  return ids;
}
