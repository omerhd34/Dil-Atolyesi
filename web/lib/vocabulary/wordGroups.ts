import type { VocabularyWord } from "@/data/vocabulary";

export const VOCABULARY_GROUP_SIZE = 10;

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
