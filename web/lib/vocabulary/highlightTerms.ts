import {
  englishTermPattern,
  escapeRegex,
} from "@/lib/vocabulary/englishTermPattern";

export type HighlightLang = "en" | "tr";

export type HighlightSegment = {
  text: string;
  bold: boolean;
};

const BOLD_IN_SENTENCE = /\*\*([^*]+)\*\*/g;
const NARROW_VOWELS = "ıiuü";
const VOWELS = "aeıioöuüâîû";

const PLACEHOLDER_WORDS = new Set([
  "bir",
  "biri",
  "birini",
  "birine",
  "birinin",
  "birinden",
  "biriyle",
  "birisi",
  "birisini",
  "birisine",
  "şey",
  "şeyi",
  "şeye",
  "şeyin",
  "şeyde",
  "şeyden",
  "şeyle",
  "vb",
  "vb.",
  "vs",
  "vs.",
]);

const LIGHT_VERBS = new Set(["olmak", "etmek", "yapmak", "olma", "etme"]);

const SOFTENED_CONSONANTS: Record<string, string> = {
  p: "[pb]",
  ç: "[çc]",
  t: "[td]",
  k: "[kğg]",
};

function foldTurkishI(pattern: string): string {
  return pattern.replace(/[iİ]/g, "[iİ]").replace(/[ıI]/g, "[ıI]");
}

function literal(value: string): string {
  return foldTurkishI(escapeRegex(value));
}

function strictTurkishPattern(term: string): string {
  const words = term.split(/\s+/);
  const last = words[words.length - 1];
  const head = words.slice(0, -1).map(literal);
  const infinitive = last.match(/^(.+?)(mek|mak)$/i);
  let tail: string;
  if (infinitive && infinitive[1].length >= 2) {
    const stem = infinitive[1];
    const lastChar = stem.slice(-1);
    const softened =
      lastChar === "t" ? "[td]" : lastChar === "k" ? "[kğ]" : literal(lastChar);
    tail = `${literal(stem.slice(0, -1))}${softened}\\p{L}*`;
  } else {
    tail = `${literal(last)}\\p{L}*`;
  }
  return [...head, tail].join("\\s+");
}

function inflectedVerbPattern(stem: string): string {
  const lastChar = stem.slice(-1);
  const body = literal(stem.slice(0, -1));
  const forms = [
    lastChar === "t"
      ? `${body}[td]\\p{L}*`
      : lastChar === "k"
        ? `${body}[kğ]\\p{L}*`
        : `${literal(stem)}\\p{L}*`,
  ];
  if (/[ae]$/i.test(stem)) {
    forms.push(`${body}[${NARROW_VOWELS}]yor\\p{L}*`);
  }
  return `(?:${forms.join("|")})`;
}

function inflectedWordPattern(word: string): string {
  const infinitive = word.match(/^(.{2,}?)(mek|mak)$/i);
  if (infinitive) {
    return inflectedVerbPattern(infinitive[1]);
  }
  const forms = [`${literal(word)}\\p{L}*`];
  const lastChar = word.slice(-1).toLowerCase();
  const softened = SOFTENED_CONSONANTS[lastChar];
  if (softened && word.length > 2) {
    forms.push(`${literal(word.slice(0, -1))}${softened}[${VOWELS}]\\p{L}*`);
  }
  if (
    word.length > 3 &&
    new RegExp(`[^${VOWELS}][${NARROW_VOWELS}][^${VOWELS}]$`, "iu").test(word)
  ) {
    const lastConsonant = softened ?? literal(lastChar);
    forms.push(
      `${literal(word.slice(0, -2))}${lastConsonant}[${VOWELS}]\\p{L}*`,
    );
  }
  const verbalNoun = word.match(/^(.{4,})(me|ma)$/i);
  if (verbalNoun) {
    forms.push(inflectedVerbPattern(verbalNoun[1]));
  }
  return `(?:${forms.join("|")})`;
}

function splitTerms(target: string, separator: RegExp): string[] {
  return target
    .replace(/\([^)]*\)/g, " ")
    .split(separator)
    .map((term) => term.trim())
    .filter((term) => term.length > 1)
    .sort((a, b) => b.length - a.length);
}

function contentWords(term: string): string[][] {
  return term
    .replace(/[:—].*$/, "")
    .replace(/\.{3}|…/g, " ")
    .split(/\s+/)
    .map((word) =>
      word
        .split("/")
        .map((option) => option.replace(/[!?"“”]/g, ""))
        .filter(
          (option) =>
            option.length > 1 &&
            !option.startsWith("-") &&
            !PLACEHOLDER_WORDS.has(option.toLocaleLowerCase("tr")),
        ),
    )
    .filter((options) => options.length > 0);
}

function wrapWord(pattern: string): string {
  return `(?<![\\p{L}\\p{N}])(?:${pattern})(?![\\p{L}\\p{N}])`;
}

function phrasePattern(words: string[][], gap: string): RegExp {
  const pieces = words.map(
    (options) => `(${wrapWord(options.map(inflectedWordPattern).join("|"))})`,
  );
  return new RegExp(pieces.join(gap), "giu");
}

function applyPattern(
  sentence: string,
  regex: RegExp,
): HighlightSegment[] | null {
  const segments: HighlightSegment[] = [];
  let cursor = 0;
  for (const match of sentence.matchAll(regex)) {
    if (match.index > cursor) {
      segments.push({ text: sentence.slice(cursor, match.index), bold: false });
    }
    match.slice(1).forEach((text, index) => {
      if (text) {
        segments.push({ text, bold: index % 2 === 0 });
      }
    });
    cursor = match.index + match[0].length;
  }
  if (cursor === 0) {
    return null;
  }
  if (cursor < sentence.length) {
    segments.push({ text: sentence.slice(cursor), bold: false });
  }
  return segments;
}

function strictRegex(target: string, lang: HighlightLang): RegExp | null {
  const terms = splitTerms(target, /[,;/]/);
  if (terms.length === 0) {
    return null;
  }
  const patterns = terms.map((term) =>
    lang === "en" ? englishTermPattern(term) : strictTurkishPattern(term),
  );
  return new RegExp(`(${wrapWord(patterns.join("|"))})`, "giu");
}

function highlightInflectedTurkish(
  sentence: string,
  target: string,
): HighlightSegment[] | null {
  const terms = splitTerms(target, /[,;]|\s\/\s/)
    .map(contentWords)
    .filter((words) => words.length > 0);

  for (const gap of ["(\\s+)", "(\\s+(?:[\\p{L}'’]+\\s+){1,2})"]) {
    for (const words of terms) {
      const segments = applyPattern(sentence, phrasePattern(words, gap));
      if (segments) {
        return segments;
      }
    }
  }

  for (const words of terms) {
    const last = words[words.length - 1];
    if (
      words.length < 2 ||
      !last.every((option) => LIGHT_VERBS.has(option.toLocaleLowerCase("tr")))
    ) {
      continue;
    }
    const head = words.slice(0, -1);
    if (head.some((options) => options.some((option) => option.length < 3))) {
      continue;
    }
    const segments = applyPattern(sentence, phrasePattern(head, "(\\s+)"));
    if (segments) {
      return segments;
    }
  }

  return null;
}

function splitMarkedSentence(sentence: string): HighlightSegment[] {
  return sentence
    .split(BOLD_IN_SENTENCE)
    .map((text, index) => ({ text, bold: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

export function getHighlightSegments(
  sentence: string,
  target: string,
  lang: HighlightLang,
): HighlightSegment[] {
  if (sentence.includes("**")) {
    return splitMarkedSentence(sentence);
  }
  const regex = strictRegex(target, lang);
  const strict = regex ? applyPattern(sentence, regex) : null;
  if (strict) {
    return strict;
  }
  const inflected =
    lang === "tr" ? highlightInflectedTurkish(sentence, target) : null;
  return inflected ?? [{ text: sentence, bold: false }];
}
