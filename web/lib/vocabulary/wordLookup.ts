import {
  VOCABULARY_LEVEL_ORDER,
  vocabularyCategories,
  type VocabularyCategory,
  type VocabularyWord,
  type VocabularyWordClass,
} from "@/data/vocabulary";
import { getIrregularVerbBases } from "@/lib/vocabulary/englishTermPattern";

export type VocabularyLookupEntry = {
  word: VocabularyWord;
  category: VocabularyCategory;
};

export type VocabularyLookupGroup = {
  surface: string;
  entries: VocabularyLookupEntry[];
  infinitive: boolean;
};

const IRREGULAR_BASES: Readonly<Record<string, string>> = {
  an: "a",
  children: "child",
  men: "man",
  women: "woman",
  people: "person",
  feet: "foot",
  teeth: "tooth",
  mice: "mouse",
  geese: "goose",
  knives: "knife",
  wives: "wife",
  halves: "half",
  shelves: "shelf",
  wolves: "wolf",
  thieves: "thief",
  loaves: "loaf",
  better: "good",
  best: "good",
  worse: "bad",
  worst: "bad",
  further: "far",
  farther: "far",
  furthest: "far",
  farthest: "far",
  has: "have",
  grandchildren: "grandchild",
  cannot: "can",
  ought: "ought to",
  according: "according to",
  gonna: "going to",
  thx: "thanks",
  lmk: "let sb know",
  min: "minute",
  mins: "minute",
};

const PLURAL_OR_VERB_BASES: Readonly<Record<string, readonly string[]>> = {
  leaves: ["leaf", "leave"],
  lives: ["life", "live"],
};

const PROPER_NAMES: ReadonlySet<string> = new Set(["everest", "james"]);

const COMPARABLE_CLASSES: ReadonlySet<VocabularyWordClass> = new Set([
  "adjectives",
  "adverbs",
]);

const BRITISH_SPELLINGS: Readonly<Record<string, string>> = {
  anaemia: "anemia",
  defence: "defense",
  grey: "gray",
  judgement: "judgment",
  mould: "mold",
  offence: "offense",
  plough: "plow",
  practise: "practice",
  pretence: "pretense",
  sceptic: "skeptic",
  sceptical: "skeptical",
};

const BRITISH_PATTERNS: readonly [RegExp, string][] = [
  [/our(?=$|s$|ed$|ing$|able$|ite$|ites$|hood$|hoods$)/, "or"],
  [/is(?=(?:e|es|ed|ing|er|ers|ation|ations)$)/, "iz"],
  [/ys(?=(?:e|es|ed|ing)$)/, "yz"],
  [/([^aeiou])re(?=s?$)/, "$1er"],
  [/ll(?=(?:ed|ing|er|ers)$)/, "l"],
  [/ogue(?=s?$)/, "og"],
];

const IRREGULAR_NEGATIVE_STEMS: Readonly<Record<string, string>> = {
  wo: "will",
  ca: "can",
  sha: "shall",
};

const CONTRACTION_ENDINGS: Readonly<Record<string, string>> = {
  m: "am",
  re: "are",
  ll: "will",
  ve: "have",
  d: "would",
};

const IS_CONTRACTION =
  /^(it|he|she|that|this|there|here|what|who|where|when|how|why)'s$/i;

let cachedIndex: Map<string, VocabularyLookupEntry[]> | null = null;

function normalizeKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’`‘]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function headwordKeys(en: string): string[] {
  const key = normalizeKey(en);
  const keys = new Set([key, key.replace(/[.!?]+$/, "")]);
  if (key.includes("(")) {
    keys.add(normalizeKey(key.replace(/\([^)]*\)/g, " ")));
    keys.add(normalizeKey(key.replace(/[()]/g, "")));
  }
  if (/^[a-z'-]+(?:\s*\/\s*[a-z'-]+)+$/.test(key)) {
    key.split("/").forEach((part) => keys.add(part.trim()));
  }
  keys.delete("");
  return [...keys];
}

function levelRank(entry: VocabularyLookupEntry): number {
  const level = entry.category.level;
  return level ? VOCABULARY_LEVEL_ORDER.indexOf(level) : Infinity;
}

function getIndex(): Map<string, VocabularyLookupEntry[]> {
  if (cachedIndex) {
    return cachedIndex;
  }
  const index = new Map<string, VocabularyLookupEntry[]>();
  for (const category of vocabularyCategories) {
    for (const word of category.words) {
      for (const key of headwordKeys(word.en)) {
        const entries = index.get(key);
        if (entries) {
          entries.push({ word, category });
        } else {
          index.set(key, [{ word, category }]);
        }
      }
    }
  }
  for (const entries of index.values()) {
    entries.sort((a, b) => levelRank(a) - levelRank(b));
  }
  cachedIndex = index;
  return index;
}

function americanSpellings(form: string): string[] {
  const direct = BRITISH_SPELLINGS[form];
  return [
    ...(direct ? [direct] : []),
    ...BRITISH_PATTERNS.filter(([pattern]) => pattern.test(form)).map(
      ([pattern, replacement]) => form.replace(pattern, replacement),
    ),
  ];
}

function undouble(stem: string): string[] {
  return /([bcdfghjklmnpqrstvwxyz])\1$/.test(stem) ? [stem.slice(0, -1)] : [];
}

function suffixStems(stem: string): string[] {
  const keepsStem = /(?:er|[aeiou])$/.test(stem);
  return [
    ...(keepsStem ? [stem, `${stem}e`] : [`${stem}e`, stem]),
    ...undouble(stem),
  ];
}

function comparativeBaseCandidates(form: string): string[] {
  const match = form.match(/^(.{2,}?)(i?)(?:er|est)$/);
  if (!match) {
    return [];
  }
  const [, stem, softened] = match;
  return softened ? [`${stem}y`] : suffixStems(stem);
}

function baseFormCandidates(form: string): string[] {
  const candidates: string[] = [];
  if (/men$/.test(form)) {
    candidates.push(form.replace(/men$/, "man"));
  }
  if (/ies$/.test(form)) {
    candidates.push(`${form.slice(0, -3)}y`);
  }
  if (/s$/.test(form) && !/ss$/.test(form)) {
    candidates.push(form.slice(0, -1));
  }
  if (/es$/.test(form)) {
    candidates.push(form.slice(0, -2));
  }
  if (/ying$/.test(form)) {
    candidates.push(`${form.slice(0, -4)}ie`);
  }
  if (/ing$/.test(form) && form.length > 4) {
    candidates.push(...suffixStems(form.slice(0, -3)));
  }
  if (/ied$/.test(form)) {
    candidates.push(`${form.slice(0, -3)}y`);
  }
  if (/ed$/.test(form) && form.length > 3) {
    candidates.push(...suffixStems(form.slice(0, -2)));
  }
  return candidates.filter((candidate) => candidate.length > 1);
}

function cleanSurface(value: string): string {
  return value
    .replace(/^[^\p{L}\p{N}]+/u, "")
    .replace(/[^\p{L}\p{N}.!?]+$/u, "")
    .trim();
}

function findEntries(surface: string): VocabularyLookupEntry[] {
  const index = getIndex();
  const key = normalizeKey(cleanSurface(surface));
  if (!key || PROPER_NAMES.has(key.replace(/'s$/, ""))) {
    return [];
  }
  const bare = key.replace(/[.!?]+$/, "");
  const direct = index.get(key) ?? index.get(bare);
  const irregular = [
    IRREGULAR_BASES[bare],
    ...(PLURAL_OR_VERB_BASES[bare] ?? []),
    ...getIrregularVerbBases(bare),
  ].flatMap((base) => (base && base !== bare ? (index.get(base) ?? []) : []));
  if (direct || irregular.length > 0) {
    return [...new Set([...(direct ?? []), ...irregular])].sort(
      (a, b) => levelRank(a) - levelRank(b),
    );
  }

  if (bare.includes(" ")) {
    const [first, ...rest] = bare.split(" ");
    for (const base of [
      IRREGULAR_BASES[first],
      ...getIrregularVerbBases(first),
      ...baseFormCandidates(first),
    ]) {
      const found = index.get([base, ...rest].join(" "));
      if (found) {
        return found;
      }
    }
    return [];
  }

  if (bare.includes("'")) {
    const part = bare.replace(/'(?:s|re|ve|ll|d|m)?$/, "");
    return part && part !== bare ? findEntries(part) : [];
  }

  for (const spelling of [bare, ...americanSpellings(bare)]) {
    for (const base of [spelling, ...baseFormCandidates(spelling)]) {
      const found = index.get(base) ?? index.get(BRITISH_SPELLINGS[base] ?? "");
      if (found) {
        return found;
      }
    }
    for (const base of comparativeBaseCandidates(spelling)) {
      const found = (index.get(base) ?? []).filter((entry) =>
        COMPARABLE_CLASSES.has(entry.category.wordClass),
      );
      if (found.length > 0) {
        return found;
      }
    }
  }
  return [];
}

function splitContraction(surface: string): string[] {
  const word = cleanSurface(surface)
    .replace(/[’`‘]/g, "'")
    .replace(/[.!?]+$/, "");
  if (!/^[a-z]+'[a-z]+$/i.test(word) || getIndex().has(normalizeKey(word))) {
    return [];
  }
  const negative = word.match(/^(.+)n't$/i);
  if (negative) {
    const stem = negative[1];
    return [IRREGULAR_NEGATIVE_STEMS[stem.toLowerCase()] ?? stem, "not"];
  }
  const isMatch = word.match(IS_CONTRACTION);
  if (isMatch) {
    return [isMatch[1], "is"];
  }
  const [stem, ending] = word.split("'");
  const expanded = CONTRACTION_ENDINGS[ending.toLowerCase()];
  return expanded ? [stem, expanded] : [];
}

function preferMatchingCase(
  surface: string,
  entries: VocabularyLookupEntry[],
): VocabularyLookupEntry[] {
  const isLower = surface === surface.toLowerCase();
  const isUpper = surface === surface.toUpperCase();
  const matching = entries.filter(({ word }) => {
    const isAcronym = word.en.length > 1 && word.en === word.en.toUpperCase();
    return !(isAcronym && !isUpper) && !(isLower && /^[A-Z]/.test(word.en));
  });
  return matching.length > 0 ? matching : entries;
}

function findInfinitiveEntries(
  surface: string,
  insideSentence: boolean,
): VocabularyLookupEntry[] {
  const match = normalizeKey(cleanSurface(surface)).match(/^to (.+?)[.!?]*$/);
  const entries = match ? (getIndex().get(match[1]) ?? []) : [];
  const verbs = entries.filter((entry) => entry.category.wordClass === "verbs");
  if (verbs.length === 0) {
    return [];
  }
  const mayBeNoun = entries.some(
    (entry) =>
      entry.category.wordClass === "nouns" &&
      levelRank(entry) <= levelRank(verbs[0]),
  );
  return insideSentence && mayBeNoun ? [] : verbs;
}

const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;
const MAX_PHRASE_WORDS = 4;
const LETTER_LABEL = /^(?:[B-HJ-Zb-z]|SH|CH|TH|PH)$/;

export function lookupVocabularyText(text: string): VocabularyLookupGroup[] {
  if (LETTER_LABEL.test(text.trim())) {
    return [];
  }

  const groups: VocabularyLookupGroup[] = [];
  const seen = new Set<string>();

  function addGroup(surface: string, insideSentence = true): boolean {
    const parts = splitContraction(surface);
    if (parts.length > 0) {
      return parts.map((part) => addGroup(part)).some(Boolean);
    }
    const infinitive = findInfinitiveEntries(surface, insideSentence);
    const entries =
      infinitive.length > 0
        ? infinitive
        : preferMatchingCase(surface, findEntries(surface));
    if (entries.length === 0) {
      return false;
    }
    const wordId = entries[0].word.id;
    if (!seen.has(wordId)) {
      seen.add(wordId);
      groups.push({ surface, entries, infinitive: infinitive.length > 0 });
    }
    return true;
  }

  if (addGroup(cleanSurface(text), false)) {
    return groups;
  }

  for (const clause of text.split(/[,;:.!?()[\]/→…—–]+/)) {
    const words = clause.match(WORD_PATTERN) ?? [];
    let start = 0;
    while (start < words.length) {
      let size = Math.min(MAX_PHRASE_WORDS, words.length - start);
      while (
        size > 1 &&
        !addGroup(words.slice(start, start + size).join(" "))
      ) {
        size -= 1;
      }
      if (size === 1 && !LETTER_LABEL.test(words[start])) {
        addGroup(words[start]);
      }
      start += size;
    }
  }
  return groups;
}
