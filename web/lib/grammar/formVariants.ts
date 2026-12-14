import { allEnglishVerbs } from "@/data/vocabulary/verbs";

type VerbForms = {
  base: string;
  s: string;
  ing: string;
  v2: string[];
  v3: string[];
  irregular: boolean;
};

type VerbFormKind = "base" | "s" | "ing" | "v2" | "v3";

const EXTRA_REGULAR_VERBS = [
  "accept",
  "add",
  "agree",
  "allow",
  "answer",
  "apologise",
  "apologize",
  "appear",
  "arrive",
  "ask",
  "attend",
  "avoid",
  "bake",
  "believe",
  "belong",
  "borrow",
  "call",
  "carry",
  "change",
  "check",
  "clean",
  "climb",
  "close",
  "collect",
  "complain",
  "complete",
  "consider",
  "continue",
  "cook",
  "copy",
  "cry",
  "dance",
  "decide",
  "deliver",
  "deny",
  "depend",
  "describe",
  "destroy",
  "die",
  "discover",
  "discuss",
  "dislike",
  "enjoy",
  "enter",
  "explain",
  "fail",
  "fill",
  "finish",
  "fix",
  "follow",
  "help",
  "hate",
  "hope",
  "hurry",
  "imagine",
  "improve",
  "include",
  "insist",
  "invite",
  "join",
  "jump",
  "kill",
  "kiss",
  "laugh",
  "learn",
  "like",
  "listen",
  "live",
  "look",
  "love",
  "marry",
  "manage",
  "mind",
  "miss",
  "move",
  "need",
  "offer",
  "open",
  "order",
  "paint",
  "pass",
  "pick",
  "plan",
  "play",
  "practise",
  "practice",
  "prefer",
  "prepare",
  "promise",
  "pull",
  "push",
  "rain",
  "reach",
  "receive",
  "recommend",
  "refuse",
  "regret",
  "relax",
  "remember",
  "repair",
  "repeat",
  "reply",
  "report",
  "rest",
  "return",
  "save",
  "seem",
  "share",
  "shop",
  "shout",
  "smile",
  "snow",
  "solve",
  "start",
  "stay",
  "stop",
  "study",
  "suggest",
  "talk",
  "taste",
  "thank",
  "touch",
  "travel",
  "try",
  "turn",
  "use",
  "visit",
  "wait",
  "walk",
  "want",
  "wash",
  "watch",
  "work",
  "worry",
  "admit",
  "advise",
  "arrange",
  "attempt",
  "cancel",
  "clear",
  "deserve",
  "expect",
  "fancy",
  "happen",
  "intend",
  "involve",
  "mention",
  "phone",
  "postpone",
  "pretend",
  "realise",
  "realize",
  "recognise",
  "risk",
  "warn",
  "wish",
  "wonder",
];

const BE_PRESENT = ["am", "is", "are"];
const BE_PAST = ["was", "were"];
const BE_NEG_PRESENT = ["isn't", "aren't"];
const BE_NEG_PAST = ["wasn't", "weren't"];
const DO_FORMS = ["do", "does", "did"];
const DO_NEG = ["don't", "doesn't", "didn't"];
const HAVE_FORMS = ["have", "has", "had"];
const HAVE_NEG = ["haven't", "hasn't", "hadn't"];
const MODALS = new Set([
  "can",
  "could",
  "will",
  "would",
  "shall",
  "should",
  "may",
  "might",
  "must",
]);
const NEG_MODALS = new Set([
  "can't",
  "cannot",
  "couldn't",
  "won't",
  "wouldn't",
  "shouldn't",
  "mustn't",
  "mightn't",
]);
const BE_WORDS = new Set([
  "am",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "'m",
  "'s",
  "'re",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "i'm",
  "you're",
  "he's",
  "she's",
  "it's",
  "we're",
  "they're",
]);
const HAVE_WORDS = new Set([
  "have",
  "has",
  "had",
  "haven't",
  "hasn't",
  "hadn't",
  "'ve",
  "'d",
  "i've",
  "you've",
  "we've",
  "they've",
  "i'd",
  "you'd",
  "he'd",
  "she'd",
  "we'd",
  "they'd",
]);
const BASE_TRIGGERS = new Set([
  "to",
  "do",
  "does",
  "did",
  "don't",
  "doesn't",
  "didn't",
  "let's",
  "let",
  "make",
  "makes",
  "made",
  "please",
  "can",
  "could",
  "will",
  "would",
  "shall",
  "should",
  "may",
  "might",
  "must",
  "can't",
  "cannot",
  "couldn't",
  "won't",
  "wouldn't",
  "shouldn't",
  "mustn't",
  "i'll",
  "you'll",
  "he'll",
  "she'll",
  "we'll",
  "they'll",
  "it'll",
  "rather",
  "better",
]);
const ING_GOVERNORS = new Set([
  "enjoy",
  "enjoys",
  "enjoyed",
  "enjoying",
  "finish",
  "finishes",
  "finished",
  "mind",
  "minds",
  "minded",
  "avoid",
  "avoids",
  "avoided",
  "keep",
  "keeps",
  "kept",
  "suggest",
  "suggests",
  "suggested",
  "practise",
  "practises",
  "practised",
  "practice",
  "practices",
  "practiced",
  "miss",
  "misses",
  "missed",
  "consider",
  "considers",
  "considered",
  "admit",
  "admits",
  "admitted",
  "deny",
  "denies",
  "denied",
  "fancy",
  "imagine",
  "risk",
  "postpone",
  "delay",
  "quit",
  "spend",
  "spent",
  "gave",
  "give",
  "gives",
]);
const TO_GOVERNORS = new Set([
  "want",
  "wants",
  "wanted",
  "decide",
  "decides",
  "decided",
  "need",
  "needs",
  "needed",
  "hope",
  "hopes",
  "hoped",
  "plan",
  "plans",
  "planned",
  "promise",
  "promises",
  "promised",
  "agree",
  "agrees",
  "agreed",
  "refuse",
  "refuses",
  "refused",
  "learn",
  "learns",
  "learned",
  "learnt",
  "manage",
  "manages",
  "managed",
  "offer",
  "offers",
  "offered",
  "expect",
  "expects",
  "expected",
  "would",
  "afford",
  "seem",
  "seems",
  "seemed",
  "pretend",
  "pretended",
  "intend",
  "intends",
  "intended",
  "choose",
  "chose",
  "chosen",
  "attempt",
  "attempted",
  "fail",
  "failed",
  "deserve",
  "arrange",
  "arranged",
]);
const BOTH_GOVERNORS = new Set([
  "like",
  "likes",
  "liked",
  "love",
  "loves",
  "loved",
  "hate",
  "hates",
  "hated",
  "prefer",
  "prefers",
  "preferred",
  "start",
  "starts",
  "started",
  "begin",
  "begins",
  "began",
  "begun",
  "continue",
  "continues",
  "continued",
  "try",
  "tries",
  "tried",
  "remember",
  "remembers",
  "remembered",
  "forget",
  "forgets",
  "forgot",
  "stop",
  "stops",
  "stopped",
  "regret",
  "regrets",
  "regretted",
  "go",
  "goes",
  "went",
]);

const PRONOUN_ROWS: string[][] = [
  ["i", "me", "my", "mine", "myself"],
  ["you", "you", "your", "yours", "yourself"],
  ["he", "him", "his", "his", "himself"],
  ["she", "her", "her", "hers", "herself"],
  ["it", "it", "its", "its", "itself"],
  ["we", "us", "our", "ours", "ourselves"],
  ["they", "them", "their", "theirs", "themselves"],
];
const EXTRA_PRONOUN_ERRORS: Record<string, string[]> = {
  himself: ["hisself"],
  themselves: ["theirselves", "themself"],
  ourselves: ["ourself"],
  yourselves: ["yourself", "yourselfs"],
  its: ["it's"],
};

const QUESTION_WORDS = [
  "what",
  "who",
  "where",
  "when",
  "why",
  "how",
  "which",
  "whose",
];
const RELATIVE_VARIANTS: Record<string, string[]> = {
  who: ["which", "what"],
  which: ["who", "what"],
  whose: ["who's", "whom"],
  whom: ["whose", "which"],
  that: ["what"],
  where: ["which", "what"],
  when: ["which", "what"],
};

const SWAP_GROUPS: string[][] = [
  ["much", "many"],
  ["a few", "a little"],
  ["few", "little"],
  ["fewer", "less"],
  ["for", "since"],
  ["in", "on", "at"],
  ["although", "despite"],
  ["though", "in spite of"],
  ["because", "because of"],
  ["so", "such"],
  ["either", "neither"],
  ["and", "but", "or"],
  ["too", "enough"],
  ["used to", "use to"],
];

const IRREGULAR_ADJECTIVES: Record<string, [string, string]> = {
  good: ["better", "best"],
  bad: ["worse", "worst"],
  far: ["further", "furthest"],
  little: ["less", "least"],
  many: ["more", "most"],
  much: ["more", "most"],
};

const SHORT_ADJECTIVES = [
  "big",
  "small",
  "tall",
  "short",
  "old",
  "young",
  "new",
  "fast",
  "slow",
  "cheap",
  "long",
  "hot",
  "cold",
  "warm",
  "cool",
  "high",
  "low",
  "strong",
  "weak",
  "rich",
  "poor",
  "clean",
  "dark",
  "light",
  "hard",
  "soft",
  "large",
  "nice",
  "late",
  "early",
  "easy",
  "happy",
  "busy",
  "heavy",
  "funny",
  "pretty",
  "lazy",
  "dirty",
  "noisy",
  "quiet",
  "kind",
  "smart",
  "near",
  "safe",
  "wide",
  "thin",
  "fat",
  "sad",
  "wet",
  "deep",
  "clever",
  "simple",
  "close",
  "tidy",
  "healthy",
  "lucky",
  "angry",
  "hungry",
  "friendly",
  "great",
  "fine",
];

const IRREGULAR_PLURALS: Record<string, string[]> = {
  men: ["mans", "mens"],
  women: ["womans", "womens"],
  children: ["childs", "childrens"],
  feet: ["foots", "feets"],
  teeth: ["tooths", "teeths"],
  mice: ["mouses", "mices"],
  people: ["peoples", "persons"],
  geese: ["gooses", "geeses"],
  sheep: ["sheeps"],
  fish: ["fishes"],
};

const VOWEL_SOUND_EXCEPTIONS = new Set([
  "hour",
  "honest",
  "honour",
  "honor",
  "heir",
]);
const CONSONANT_SOUND_EXCEPTIONS = [
  "uni",
  "use",
  "usu",
  "eu",
  "one",
  "once",
  "ufo",
  "uk",
  "us ",
];

const verbIndex = new Map<string, { forms: VerbForms; kind: VerbFormKind }>();
const verbForms = new Map<string, VerbForms>();

function doubleFinal(base: string): boolean {
  return (
    /^[^aeiou]*[aeiou][bdgklmnprt]$/.test(base) &&
    !/(w|x|y)$/.test(base) &&
    base.length <= 4
  );
}

function regularPast(base: string): string {
  if (base.endsWith("e")) {
    return `${base}d`;
  }
  if (/[^aeiou]y$/.test(base)) {
    return `${base.slice(0, -1)}ied`;
  }
  if (doubleFinal(base)) {
    return `${base}${base.at(-1)}ed`;
  }
  return `${base}ed`;
}

function thirdPerson(base: string): string {
  if (base === "have") {
    return "has";
  }
  if (base === "be") {
    return "is";
  }
  if (base === "do" || base === "go") {
    return `${base}es`;
  }
  if (/(s|sh|ch|x|z|o)$/.test(base)) {
    return `${base}es`;
  }
  if (/[^aeiou]y$/.test(base)) {
    return `${base.slice(0, -1)}ies`;
  }
  return `${base}s`;
}

function ingForm(base: string): string {
  if (base === "be") {
    return "being";
  }
  if (base.endsWith("ie")) {
    return `${base.slice(0, -2)}ying`;
  }
  if (base.endsWith("e") && !base.endsWith("ee") && base !== "see") {
    return `${base.slice(0, -1)}ing`;
  }
  if (doubleFinal(base)) {
    return `${base}${base.at(-1)}ing`;
  }
  return `${base}ing`;
}

function registerVerb(
  base: string,
  v2: string[],
  v3: string[],
  irregular: boolean,
) {
  if (verbForms.has(base)) {
    return;
  }
  const forms: VerbForms = {
    base,
    s: thirdPerson(base),
    ing: ingForm(base),
    v2,
    v3,
    irregular,
  };
  verbForms.set(base, forms);
  const entries: Array<[string, VerbFormKind]> = [
    [forms.base, "base"],
    [forms.s, "s"],
    [forms.ing, "ing"],
    ...v3.map((value): [string, VerbFormKind] => [value, "v3"]),
    ...v2.map((value): [string, VerbFormKind] => [value, "v2"]),
  ];
  for (const [word, kind] of entries) {
    if (!verbIndex.has(word)) {
      verbIndex.set(word, { forms, kind });
    }
  }
}

for (const verb of allEnglishVerbs) {
  if (["be", "have", "do"].includes(verb.infinitive)) {
    continue;
  }
  const split = (value: string) =>
    value
      .split("/")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
  registerVerb(
    verb.infinitive.toLowerCase(),
    split(verb.pastSimple),
    split(verb.pastParticiple),
    !verb.regular,
  );
}
for (const base of EXTRA_REGULAR_VERBS) {
  const past = regularPast(base);
  registerVerb(base, [past], [past], false);
}

export function lookupVerb(
  word: string,
): { forms: VerbForms; kind: VerbFormKind } | null {
  return verbIndex.get(word.toLowerCase()) ?? null;
}

export function verbLemma(word: string): string | null {
  return lookupVerb(word)?.forms.base ?? null;
}

function matchCase(template: string, value: string): string {
  if (!value) {
    return value;
  }
  if (value === "i" || value.startsWith("i'")) {
    return `I${value.slice(1)}`;
  }
  if (
    template.length > 1 &&
    template === template.toUpperCase() &&
    /[A-Z]/.test(template)
  ) {
    return value.toUpperCase();
  }
  if (/^[A-Z]/.test(template)) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }
  return value;
}

function startsWithVowelSound(word: string): boolean {
  const lower = word.toLowerCase();
  if (VOWEL_SOUND_EXCEPTIONS.has(lower)) {
    return true;
  }
  if (
    CONSONANT_SOUND_EXCEPTIONS.some((prefix) => lower.startsWith(prefix.trim()))
  ) {
    return false;
  }
  return /^[aeiou]/.test(lower);
}

type WordContext = {
  prev: string;
  prev2: string;
  next: string;
  isFirst: boolean;
  sentence: string;
  negative: boolean;
  question: boolean;
};

function verbVariants(word: string, ctx: WordContext): string[] {
  const hit = lookupVerb(word);
  if (!hit) {
    return [];
  }
  const { forms, kind } = hit;
  const prev = ctx.prev;
  const out: string[] = [];
  const regularized = forms.irregular ? regularPast(forms.base) : null;
  const v2 = forms.v2[0] ?? regularPast(forms.base);
  const v3 = forms.v3[0] ?? v2;
  const afterBe =
    BE_WORDS.has(prev) || prev.endsWith("'m") || prev.endsWith("'re");
  const afterHave =
    HAVE_WORDS.has(prev) ||
    (ctx.prev2 &&
      HAVE_WORDS.has(ctx.prev2) &&
      ["not", "just", "already", "never", "ever", "been"].includes(prev));
  if (kind === "base" && BASE_TRIGGERS.has(prev)) {
    out.push(forms.s, forms.ing, v2);
    if (MODALS.has(prev) || NEG_MODALS.has(prev)) {
      out.unshift(`to ${forms.base}`);
    }
    return out;
  }
  if (kind === "ing" && ING_GOVERNORS.has(prev)) {
    return [`to ${forms.base}`, forms.base, v2];
  }
  if (kind === "ing" && afterBe) {
    const list = [forms.base, forms.s];
    if (forms.irregular && v2 !== v3) {
      list.push(v2);
    }
    return list;
  }
  if (
    kind === "ing" &&
    [
      "for",
      "of",
      "about",
      "at",
      "in",
      "without",
      "before",
      "after",
      "by",
      "on",
      "to",
      "from",
      "instead",
    ].includes(prev) &&
    !BOTH_GOVERNORS.has(ctx.prev2)
  ) {
    return [forms.base, `to ${forms.base}`, v2];
  }
  if ((kind === "v3" || kind === "v2") && afterHave) {
    const list = [forms.base, forms.ing];
    if (forms.irregular && v2 !== v3) {
      list.unshift(v2);
    } else if (regularized && regularized !== v3) {
      list.push(regularized);
    }
    return list;
  }
  if ((kind === "v3" || kind === "v2") && afterBe) {
    const list = [forms.base, forms.s];
    if (forms.irregular && v2 !== v3) {
      list.unshift(v2);
    }
    return list;
  }
  const isPast =
    kind === "v2" || (kind === "v3" && forms.v2.includes(word.toLowerCase()));
  if (isPast && !afterBe && !afterHave) {
    const list: string[] = [];
    if (regularized && regularized !== v2) {
      list.push(regularized);
    }
    if (forms.irregular && v3 !== v2) {
      list.push(v3);
    }
    list.push(forms.ing);
    list.push(forms.base);
    return list;
  }
  if (kind === "s" && !BASE_TRIGGERS.has(prev)) {
    return [forms.base, forms.ing, `is ${forms.base}`];
  }
  if (kind === "base" && !ctx.isFirst && /^(i|you|we|they)$/i.test(prev)) {
    return [forms.s, forms.ing, `to ${forms.base}`];
  }
  if (kind === "base" && ctx.isFirst) {
    return [forms.ing, forms.s, `to ${forms.base}`];
  }
  return out;
}

function toInfinitiveVariants(verb: string, ctx: WordContext): string[] {
  const hit = lookupVerb(verb);
  if (!hit || hit.kind !== "base") {
    return [];
  }
  const governor = ctx.prev;
  if (BOTH_GOVERNORS.has(governor)) {
    return [hit.forms.s, hit.forms.v2[0] ?? regularPast(hit.forms.base)].map(
      (item) => `to ${item}`,
    );
  }
  return [hit.forms.ing, hit.forms.base, `to ${hit.forms.ing}`];
}

function adjectiveVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  for (const [base, [comp, sup]] of Object.entries(IRREGULAR_ADJECTIVES)) {
    if (lower === comp && ["good", "bad", "far"].includes(base)) {
      return [`more ${base}`, `${base}er`, sup];
    }
    if (lower === sup && ["good", "bad", "far"].includes(base)) {
      return [`most ${base}`, `${base}est`, comp];
    }
  }
  for (const base of SHORT_ADJECTIVES) {
    const stem = base.endsWith("e")
      ? base.slice(0, -1)
      : /[^aeiou]y$/.test(base)
        ? `${base.slice(0, -1)}i`
        : doubleFinal(base)
          ? `${base}${base.at(-1)}`
          : base;
    if (lower === `${stem}er`) {
      return [`more ${base}`, `more ${lower}`, `${stem}est`];
    }
    if (lower === `${stem}est`) {
      return [`most ${base}`, `${stem}er`, `more ${base}`];
    }
  }
  if (lower === "more" && ctx.next && /^[a-z]+$/.test(ctx.next)) {
    return ["most", "much"];
  }
  if (lower === "most" && ctx.next && /^[a-z]+$/.test(ctx.next)) {
    return ["more", "much"];
  }
  return [];
}

function pronounVariants(word: string): string[] {
  const lower = word.toLowerCase();
  const out: string[] = [];
  for (const row of PRONOUN_ROWS) {
    if (row.includes(lower)) {
      for (const form of row) {
        if (form !== lower && !out.includes(form)) {
          out.push(form);
        }
      }
    }
  }
  out.push(...(EXTRA_PRONOUN_ERRORS[lower] ?? []));
  if (lower === "yourselves") {
    out.push("yours", "your");
  }
  return out.filter((item) => item !== "you" || lower !== "you");
}

function auxVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  const swap = (group: string[], extra: string[] = []) => [
    ...group.filter((item) => item !== lower),
    ...extra,
  ];
  if (BE_PRESENT.includes(lower)) {
    return swap(BE_PRESENT, ["be"]);
  }
  if (BE_PAST.includes(lower)) {
    const subjunctive =
      /\b(if|wish|wishes|wished|only|as if|though|suppose|rather)\b/i.test(
        ctx.sentence.split(new RegExp(`\\b${lower}\\b`, "i"))[0] ?? "",
      );
    if (lower === "were" && subjunctive) {
      return ["are", "be", "been"];
    }
    return swap(BE_PAST, ["be", "been"]);
  }
  if (BE_NEG_PRESENT.includes(lower)) {
    return swap(BE_NEG_PRESENT, ["doesn't", "don't"]);
  }
  if (BE_NEG_PAST.includes(lower)) {
    return swap(BE_NEG_PAST, ["didn't"]);
  }
  if (DO_FORMS.includes(lower)) {
    const group = lower === "did" ? ["does", "do"] : swap(["do", "does"]);
    return [
      ...group,
      lower === "did" ? "was" : lower === "does" ? "is" : "are",
    ];
  }
  if (DO_NEG.includes(lower)) {
    const base =
      lower === "didn't" ? ["doesn't", "don't"] : swap(["don't", "doesn't"]);
    if (ctx.isFirst) {
      return ["not", "no", ...base.slice(0, 1)];
    }
    return [
      ...base,
      lower === "didn't" ? "wasn't" : lower === "doesn't" ? "isn't" : "aren't",
    ];
  }
  if (HAVE_FORMS.includes(lower)) {
    if (lower === "had") {
      return ["has", "have", "having"];
    }
    return [...swap(["have", "has"]), "having", "is"];
  }
  if (HAVE_NEG.includes(lower)) {
    return [...swap(HAVE_NEG), "don't"];
  }
  if (MODALS.has(lower)) {
    return [`${lower}s`, `${lower} to`, `does ${lower}`];
  }
  if (NEG_MODALS.has(lower)) {
    const positive =
      lower === "won't"
        ? "will"
        : lower === "cannot"
          ? "can"
          : lower.replace("n't", "");
    return [`don't ${positive}`, `${lower} to`, `doesn't ${positive}`];
  }
  return [];
}

function articleVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  if (!["a", "an", "the"].includes(lower) || !ctx.next) {
    return [];
  }
  const vowel = startsWithVowelSound(ctx.next);
  if (lower === "a") {
    return vowel ? [] : ["an"];
  }
  if (lower === "an") {
    return vowel ? ["a"] : [];
  }
  return [vowel ? "a" : "an"];
}

function questionWordVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  if (ctx.isFirst && QUESTION_WORDS.includes(lower)) {
    if (
      ctx.next.toLowerCase() === "old" ||
      ctx.next.toLowerCase() === "much" ||
      ctx.next.toLowerCase() === "many" ||
      ctx.next.toLowerCase() === "long" ||
      ctx.next.toLowerCase() === "often"
    ) {
      return lower === "how" ? ["what", "which"] : [];
    }
    if (lower === "which" || lower === "whose") {
      return lower === "which" ? ["who", "where"] : ["who", "who's"];
    }
    const pool = ["what", "who", "where", "when", "why", "how"].filter(
      (item) => item !== lower,
    );
    return pool;
  }
  if (!ctx.isFirst && RELATIVE_VARIANTS[lower]) {
    return RELATIVE_VARIANTS[lower] ?? [];
  }
  return [];
}

function quantifierAndLinkerVariants(
  phrase: string,
  ctx: WordContext,
): string[] {
  const lower = phrase.toLowerCase();
  if (lower === "some") {
    return !ctx.negative && !ctx.question ? ["any", "much"] : [];
  }
  if (lower === "any") {
    return ctx.negative ? ["some", "many"] : [];
  }
  for (const group of SWAP_GROUPS) {
    if (group.includes(lower)) {
      if (
        ["in", "on", "at"].includes(lower) &&
        !/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|night|noon|midnight|the|\d|january|february|march|april|may|june|july|august|september|october|november|december|weekend|summer|winter|spring|autumn|christmas|home)/i.test(
          ctx.next,
        )
      ) {
        return [];
      }
      if (lower === "so" && !/^[a-z]+$/i.test(ctx.next)) {
        return [];
      }
      return group.filter((item) => item !== lower);
    }
  }
  return [];
}

const INDEFINITE_PREFIXES = ["some", "any", "no", "every"];
const INDEFINITE_SUFFIXES = ["body", "one", "thing", "where"];

function indefiniteVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  const prefix = INDEFINITE_PREFIXES.find((item) =>
    INDEFINITE_SUFFIXES.some((suffix) => lower === `${item}${suffix}`),
  );
  if (!prefix) {
    return [];
  }
  const suffix = lower.slice(prefix.length);
  const negated = /\b(not|never)\b|n't\b/i.test(ctx.sentence);
  let order: string[];
  if (prefix === "no") {
    order = ["any", "some", "every"];
  } else if (ctx.question || negated) {
    order = ["no", "every"].filter((item) => item !== prefix);
    if (prefix !== "any") {
      order.unshift("any");
    }
  } else {
    order = ["any", "no", "every", "some"].filter((item) => item !== prefix);
  }
  return order.map((item) =>
    item === "no" && suffix === "one" ? "no one" : `${item}${suffix}`,
  );
}

const MOVEMENT_VERBS = new Set([
  "walk",
  "run",
  "go",
  "come",
  "drive",
  "swim",
  "jump",
  "fly",
  "climb",
  "get",
  "ride",
  "move",
  "travel",
  "hurry",
  "rush",
  "fall",
  "cycle",
  "sail",
  "crawl",
  "march",
  "step",
]);

const MOVEMENT_SWAPS: Record<string, string[]> = {
  into: ["out of", "onto", "at"],
  "out of": ["into", "onto", "off"],
  onto: ["into", "off", "out of"],
  across: ["through", "along", "into"],
  through: ["across", "along", "past"],
  along: ["across", "through", "into"],
  past: ["through", "into", "along"],
  up: ["down", "into", "off"],
  down: ["up", "into", "off"],
  off: ["on", "into", "out"],
  towards: ["into", "through", "out of"],
  toward: ["into", "through", "out of"],
  over: ["under", "through", "into"],
  under: ["over", "through", "into"],
  around: ["across", "through", "into"],
};

function movementVariants(phrase: string, ctx: WordContext): string[] {
  const swaps = MOVEMENT_SWAPS[phrase.toLowerCase()];
  if (!swaps) {
    return [];
  }
  const lemma = verbLemma(ctx.prev) ?? ctx.prev;
  if (!MOVEMENT_VERBS.has(lemma)) {
    return [];
  }
  return swaps;
}

function comparativeOf(adjective: string): string {
  const lower = adjective.toLowerCase();
  const irregular = IRREGULAR_ADJECTIVES[lower];
  if (irregular) {
    return irregular[0];
  }
  const vowelGroups = lower.match(/[aeiouy]+/g)?.length ?? 0;
  const short =
    SHORT_ADJECTIVES.includes(lower) ||
    vowelGroups <= 1 ||
    (vowelGroups === 2 && /[^aeiou]y$/.test(lower));
  if (!short) {
    return `more ${lower}`;
  }
  if (lower.endsWith("e")) {
    return `${lower}r`;
  }
  if (/[^aeiou]y$/.test(lower)) {
    return `${lower.slice(0, -1)}ier`;
  }
  if (doubleFinal(lower)) {
    return `${lower}${lower.at(-1)}er`;
  }
  return `${lower}er`;
}

function asAsVariants(segment: string): string[] {
  const match = segment.trim().match(/^as\s+([a-z]+)\s+as$/i);
  if (!match) {
    return [];
  }
  const adjective = match[1] ?? "";
  if (["much", "many", "long", "soon", "well", "far"].includes(adjective.toLowerCase())) {
    return [];
  }
  const comparative = comparativeOf(adjective);
  return [
    `as ${comparative} as`,
    `${comparative} as`,
    `as ${adjective} than`,
  ].map((item) => matchCase(segment.trim(), item));
}

function nounVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  if (IRREGULAR_PLURALS[lower]) {
    return IRREGULAR_PLURALS[lower] ?? [];
  }
  if (/'s$/.test(word) && /^[A-ZÇĞİÖŞÜ]/.test(word)) {
    const bare = word.slice(0, -2);
    return [`${bare}s`, bare];
  }
  if (lookupVerb(lower)) {
    return [];
  }
  if (/[^aeiou]ies$/.test(lower) && lower.length > 4) {
    const stem = lower.slice(0, -3);
    return [`${stem}ys`, `${stem}y`];
  }
  if (/(ches|shes|xes|sses|oes)$/.test(lower)) {
    const stem = lower.slice(0, -2);
    return [`${stem}s`, stem];
  }
  if (
    /^(two|three|four|five|six|seven|eight|nine|ten|many|these|those|several|few|some|lots|both)$/i.test(
      ctx.prev,
    ) &&
    /[^s]s$/.test(lower)
  ) {
    return [lower.slice(0, -1), `${lower.slice(0, -1)}es`];
  }
  return [];
}

const IRREGULAR_ADVERBS: Record<string, string[]> = {
  well: ["good", "goodly"],
  badly: ["bad", "badlly"],
  fast: ["fastly"],
  hard: ["hardly"],
  late: ["lately"],
};

function adverbVariants(word: string): string[] {
  const lower = word.toLowerCase();
  if (IRREGULAR_ADVERBS[lower]) {
    return IRREGULAR_ADVERBS[lower] ?? [];
  }
  if (
    !/^[a-z]{3,}ly$/.test(lower) ||
    [
      "only",
      "early",
      "family",
      "ugly",
      "friendly",
      "lovely",
      "lonely",
      "silly",
      "holy",
      "rarely",
      "really",
      "usually",
      "hardly",
      "nearly",
      "fly",
      "reply",
      "apply",
      "supply",
      "july",
      "italy",
    ].includes(lower)
  ) {
    return [];
  }
  if (lower.endsWith("ily")) {
    return [`${lower.slice(0, -3)}y`];
  }
  if (lower.endsWith("ully")) {
    return [lower.slice(0, -2)];
  }
  if (lower.endsWith("ally")) {
    return [lower.slice(0, -4)];
  }
  if (lower.endsWith("bly") || lower.endsWith("ply")) {
    return [`${lower.slice(0, -1)}e`];
  }
  return [lower.slice(0, -2)];
}

function wordVariants(word: string, ctx: WordContext): string[] {
  const lower = word.toLowerCase();
  const results = [
    ...adverbVariants(word),
    ...auxVariants(word, ctx),
    ...pronounVariants(word),
    ...articleVariants(word, ctx),
    ...questionWordVariants(word, ctx),
    ...adjectiveVariants(word, ctx),
    ...verbVariants(word, ctx),
    ...nounVariants(word, ctx),
    ...quantifierAndLinkerVariants(word, ctx),
    ...indefiniteVariants(word, ctx),
    ...movementVariants(word, ctx),
  ];
  const seen = new Set<string>([lower]);
  const out: string[] = [];
  for (const item of results) {
    const key = item.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(matchCase(word, item));
  }
  return out;
}

const CONTRACTIONS: Array<[string, string]> = [
  ["isn't", "is not"],
  ["aren't", "are not"],
  ["wasn't", "was not"],
  ["weren't", "were not"],
  ["don't", "do not"],
  ["doesn't", "does not"],
  ["didn't", "did not"],
  ["haven't", "have not"],
  ["hasn't", "has not"],
  ["hadn't", "had not"],
  ["can't", "cannot"],
  ["couldn't", "could not"],
  ["won't", "will not"],
  ["wouldn't", "would not"],
  ["shouldn't", "should not"],
  ["mustn't", "must not"],
  ["needn't", "need not"],
  ["i'm", "i am"],
  ["you're", "you are"],
  ["we're", "we are"],
  ["they're", "they are"],
  ["he's", "he is"],
  ["she's", "she is"],
  ["it's", "it is"],
  ["i've", "i have"],
  ["you've", "you have"],
  ["we've", "we have"],
  ["they've", "they have"],
  ["i'll", "i will"],
  ["you'll", "you will"],
  ["he'll", "he will"],
  ["she'll", "she will"],
  ["we'll", "we will"],
  ["they'll", "they will"],
  ["it'll", "it will"],
  ["i'd", "i would"],
  ["let's", "let us"],
];

export function normalizeApostrophes(value: string): string {
  return value.replace(/[’‘]/g, "'");
}

export function contractionAlternatives(value: string): string[] {
  const base = normalizeApostrophes(value);
  const results = new Set<string>([base]);
  for (const [short, long] of CONTRACTIONS) {
    for (const current of [...results]) {
      const lower = current.toLowerCase();
      if (
        new RegExp(`\\b${short.replace("'", "'")}(?![a-z])`, "i").test(lower)
      ) {
        results.add(
          current.replace(new RegExp(`\\b${short}(?![a-z])`, "i"), (m) =>
            matchCase(m, long),
          ),
        );
      }
      if (new RegExp(`\\b${long}\\b`, "i").test(lower)) {
        results.add(
          current.replace(new RegExp(`\\b${long}\\b`, "i"), (m) =>
            matchCase(m, short),
          ),
        );
      }
    }
  }
  return [...results];
}

function tokenize(value: string): string[] {
  return (
    value.match(
      /[A-Za-zÇĞİÖŞÜçğıöşü][A-Za-zÇĞİÖŞÜçğıöşü'-]*|\d+|\s+|[^\sA-Za-zÇĞİÖŞÜçğıöşü\d]+/g,
    ) ?? []
  );
}

function isWord(token: string): boolean {
  return /^[A-Za-zÇĞİÖŞÜçğıöşü]/.test(token);
}

const MULTIWORD_UNITS = [
  "a few",
  "a little",
  "in spite of",
  "because of",
  "used to",
  "use to",
  "a lot of",
  "lots of",
  "out of",
];

export type SegmentVariantInput = {
  sentence: string;
  start: number;
  end: number;
};

export function segmentVariants(
  input: SegmentVariantInput,
  limit = 3,
): string[] {
  const { sentence, start, end } = input;
  const segment = sentence.slice(start, end);
  const before = sentence.slice(0, start);
  const after = sentence.slice(end);
  const beforeWords = tokenize(before)
    .filter(isWord)
    .map((item) => item.toLowerCase());
  const afterWords = tokenize(after).filter(isWord);
  const segTokens = tokenize(segment);
  const wordPositions = segTokens
    .map((token, index) => ({ token, index }))
    .filter((item) => isWord(item.token));
  const negative = /\b(not|never|no|nobody|nothing)\b|n't\b/i.test(sentence);
  const question = /\?\s*$/.test(sentence);
  const candidates: Array<{ text: string; priority: number }> = [];
  const lowerSegment = segment.toLowerCase().trim();

  for (const unit of MULTIWORD_UNITS) {
    if (lowerSegment === unit) {
      const ctx: WordContext = {
        prev: beforeWords.at(-1) ?? "",
        prev2: beforeWords.at(-2) ?? "",
        next: afterWords[0] ?? "",
        isFirst: beforeWords.length === 0,
        sentence,
        negative,
        question,
      };
      for (const variant of [
        ...quantifierAndLinkerVariants(unit, ctx),
        ...movementVariants(unit, ctx),
      ]) {
        candidates.push({ text: matchCase(segment, variant), priority: 0 });
      }
    }
  }

  for (const variant of asAsVariants(segment)) {
    candidates.push({ text: variant, priority: 0 });
  }

  const segWordsLower = wordPositions.map((item) => item.token.toLowerCase());
  if (segWordsLower[0] === "to" && segWordsLower.length === 2) {
    const ctx: WordContext = {
      prev: beforeWords.at(-1) ?? "",
      prev2: beforeWords.at(-2) ?? "",
      next: afterWords[0] ?? "",
      isFirst: beforeWords.length === 0,
      sentence,
      negative,
      question,
    };
    for (const variant of toInfinitiveVariants(segWordsLower[1] ?? "", ctx)) {
      candidates.push({ text: variant, priority: 0 });
    }
  }

  wordPositions.forEach((item, wordIndex) => {
    const prevInside = wordPositions[wordIndex - 1]?.token.toLowerCase();
    const prev2Inside = wordPositions[wordIndex - 2]?.token.toLowerCase();
    const prev = prevInside ?? beforeWords.at(-1) ?? "";
    const prev2 =
      prev2Inside ??
      (prevInside ? beforeWords.at(-1) : beforeWords.at(-2)) ??
      "";
    const nextInside = wordPositions[wordIndex + 1]?.token;
    const ctx: WordContext = {
      prev,
      prev2,
      next: nextInside ?? afterWords[0] ?? "",
      isFirst: wordIndex === 0 && beforeWords.length === 0,
      sentence,
      negative,
      question,
    };
    const variants = wordVariants(item.token, ctx);
    const isLast = wordIndex === wordPositions.length - 1;
    variants.forEach((variant, variantIndex) => {
      const next = [...segTokens];
      next[item.index] = variant;
      candidates.push({
        text: next.join("").replace(/\s+/g, " "),
        priority: (isLast ? 1 : 2) + variantIndex * 0.1,
      });
    });
  });

  const original = new Set(
    contractionAlternatives(segment).map((item) => item.toLowerCase().trim()),
  );
  const seen = new Set<string>();
  const out: string[] = [];
  for (const candidate of candidates.sort((a, b) => a.priority - b.priority)) {
    const text = candidate.text.replace(/\s+/g, " ").trim();
    const key = text.toLowerCase();
    if (!text || original.has(key) || seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(text);
  }
  return out.slice(0, limit);
}

export function sentenceWithSegment(
  sentence: string,
  start: number,
  end: number,
  replacement: string,
): string {
  const head = sentence.slice(0, start);
  const result = `${head}${replacement}${sentence.slice(end)}`
    .replace(/\s+/g, " ")
    .trim();
  if (start === 0) {
    return result.charAt(0).toUpperCase() + result.slice(1);
  }
  return result;
}

export function segmentLemmaClue(segment: string): string | null {
  const words = segment.toLowerCase().match(/[a-z][a-z'-]*/g) ?? [];
  for (let index = words.length - 1; index >= 0; index -= 1) {
    const word = words[index] ?? "";
    const hit = lookupVerb(word);
    if (hit) {
      const isOnlyBase = words.length === 1 && hit.kind === "base";
      return isOnlyBase ? null : hit.forms.base;
    }
  }
  if (
    words.some((word) =>
      [
        "am",
        "is",
        "are",
        "was",
        "were",
        "been",
        "being",
        "isn't",
        "aren't",
        "wasn't",
        "weren't",
      ].includes(word),
    )
  ) {
    return words.length === 1 ||
      words.every((word) => BE_WORDS.has(word) || word === "not")
      ? "be"
      : null;
  }
  return null;
}
