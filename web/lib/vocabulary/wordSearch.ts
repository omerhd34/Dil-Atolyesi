import {
  VOCABULARY_LEVEL_ORDER,
  vocabularyCategories,
  type VocabularyCategory,
  type VocabularyLevel,
  type VocabularyWord,
} from "@/data/vocabulary";
import {
  groupVocabularyWords,
  type VocabularyWordGroup,
} from "@/lib/vocabulary/wordGroups";

export const VOCABULARY_SEARCH_RESULT_LIMIT = 60;

export type VocabularySearchEntry = {
  word: VocabularyWord;
  category: VocabularyCategory;
  groups: VocabularyWordGroup[];
  groupNumber: number;
  en: string;
  tr: string;
};

export type VocabularySearchResult = {
  entries: VocabularySearchEntry[];
  total: number;
  hidden: number;
  available: number;
  levelCounts: Record<VocabularyLevel, number>;
};

export type VocabularySearchOptions = {
  limit?: number;
  include?: (entry: VocabularySearchEntry) => boolean;
  prioritize?: (entry: VocabularySearchEntry) => boolean;
  levels?: readonly VocabularyLevel[];
};

function emptyLevelCounts(): Record<VocabularyLevel, number> {
  return Object.fromEntries(
    VOCABULARY_LEVEL_ORDER.map((level) => [level, 0]),
  ) as Record<VocabularyLevel, number>;
}

export function normalizeVocabularySearchText(value: string): string {
  return value
    .toLocaleLowerCase("tr")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[’`]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

const QUOTED_QUERY_PATTERN = /^["“”'‘’]([\s\S]*)["“”'‘’]$/;

export function parseVocabularySearchQuery(rawQuery: string): {
  text: string;
  exact: boolean;
} {
  const trimmed = rawQuery.trim();
  const match = trimmed.match(QUOTED_QUERY_PATTERN);
  if (match) {
    return { text: match[1]!.trim(), exact: true };
  }
  return { text: trimmed, exact: false };
}

function splitTrParts(text: string): string[] {
  return text.split(/\s*[|,;/]\s*/);
}

let cachedIndex: VocabularySearchEntry[] | null = null;

function buildIndex(): VocabularySearchEntry[] {
  const entries: VocabularySearchEntry[] = [];
  for (const category of vocabularyCategories) {
    const groups = groupVocabularyWords(category.words, category.priority);
    for (const group of groups) {
      for (const word of group.words) {
        const trParts = [
          word.tr,
          ...(word.meanings ?? []).map((meaning) => meaning.tr),
        ];
        entries.push({
          word,
          category,
          groups,
          groupNumber: group.number,
          en: normalizeVocabularySearchText(word.en),
          tr: normalizeVocabularySearchText(trParts.join(" | ")),
        });
      }
    }
  }
  return entries;
}

function getIndex(): VocabularySearchEntry[] {
  if (!cachedIndex) {
    cachedIndex = buildIndex();
  }
  return cachedIndex;
}

function startsWord(text: string, query: string): boolean {
  let from = text.indexOf(query);
  while (from >= 0) {
    if (from === 0 || /[^a-z0-9']/.test(text[from - 1])) {
      return true;
    }
    from = text.indexOf(query, from + 1);
  }
  return false;
}

function rankText(text: string, query: string, base: number): number | null {
  if (text === query) {
    return base;
  }
  if (text.startsWith(query)) {
    return base + 1;
  }
  if (startsWord(text, query)) {
    return base + 2;
  }
  if (text.includes(query)) {
    return base + 6;
  }
  return null;
}

function rankTr(text: string, query: string): number | null {
  const parts = text.split(/\s*[|,;/]\s*/);
  if (parts.includes(query)) {
    return 3;
  }
  return rankText(text, query, 3);
}

export function searchVocabularyWords(
  rawQuery: string,
  options: VocabularySearchOptions = {},
): VocabularySearchResult {
  const limit = options.limit ?? VOCABULARY_SEARCH_RESULT_LIMIT;
  const parsed = parseVocabularySearchQuery(rawQuery);
  const query = normalizeVocabularySearchText(parsed.text);
  const levelCounts = emptyLevelCounts();
  if (!query) {
    return { entries: [], total: 0, hidden: 0, available: 0, levelCounts };
  }
  const levelFilter =
    options.levels && options.levels.length > 0
      ? new Set(options.levels)
      : null;
  let hidden = 0;
  let available = 0;

  const ranked: {
    entry: VocabularySearchEntry;
    rank: number;
    priority: number;
  }[] = [];
  for (const entry of getIndex()) {
    const enRank = parsed.exact
      ? entry.en === query
        ? 0
        : null
      : rankText(entry.en, query, 0);
    const trRank = parsed.exact
      ? splitTrParts(entry.tr).includes(query)
        ? 3
        : null
      : rankTr(entry.tr, query);
    if (enRank === null && trRank === null) {
      continue;
    }
    const level = entry.category.level;
    const levelMatches =
      !levelFilter || (level !== undefined && levelFilter.has(level));
    if (options.include && !options.include(entry)) {
      if (levelMatches) {
        hidden += 1;
      }
      continue;
    }
    available += 1;
    if (level) {
      levelCounts[level] += 1;
    }
    if (!levelMatches) {
      continue;
    }
    const rank = Math.min(enRank ?? Infinity, trRank ?? Infinity);
    const priority = options.prioritize && !options.prioritize(entry) ? 1 : 0;
    ranked.push({ entry, rank, priority });
  }

  ranked.sort(
    (a, b) =>
      a.priority - b.priority ||
      a.rank - b.rank ||
      a.entry.en.length - b.entry.en.length ||
      a.entry.en.localeCompare(b.entry.en),
  );

  return {
    entries: ranked.slice(0, limit).map((item) => item.entry),
    total: ranked.length,
    hidden,
    available,
    levelCounts,
  };
}

export function findVocabularySearchMatch(
  text: string,
  rawQuery: string,
): { start: number; end: number } | null {
  const query = normalizeVocabularySearchText(
    parseVocabularySearchQuery(rawQuery).text,
  );
  if (!query) {
    return null;
  }
  let normalized = "";
  const origin: number[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const piece = /\s/.test(char)
      ? " "
      : char
          .toLocaleLowerCase("tr")
          .normalize("NFKD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/ı/g, "i")
          .replace(/[’`]/g, "'");
    for (let offset = 0; offset < piece.length; offset += 1) {
      normalized += piece[offset];
      origin.push(index);
    }
  }
  const found = normalized.indexOf(query);
  if (found < 0) {
    return null;
  }
  return {
    start: origin[found],
    end: origin[found + query.length - 1] + 1,
  };
}
