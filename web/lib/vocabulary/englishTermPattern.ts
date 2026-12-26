import { irregularVerbs } from "@/data/vocabulary/verbs";

const EXTRA_IRREGULAR_FORMS: Record<string, string[]> = {
  be: ["am", "is", "are", "being"],
  bear: ["bore", "borne", "born"],
  bid: ["bade", "bidden"],
  bind: ["bound"],
  bleed: ["bled"],
  breed: ["bred"],
  burn: ["burnt"],
  cling: ["clung"],
  dream: ["dreamt"],
  dwell: ["dwelt"],
  fling: ["flung"],
  forsake: ["forsook", "forsaken"],
  grind: ["ground"],
  have: ["has"],
  lean: ["leant"],
  leap: ["leapt"],
  learn: ["learnt"],
  mow: ["mown"],
  saw: ["sawn"],
  slay: ["slew", "slain"],
  sling: ["slung"],
  smell: ["smelt"],
  sow: ["sown"],
  speed: ["sped"],
  spell: ["spelt"],
  spill: ["spilt"],
  spin: ["spun"],
  spoil: ["spoilt"],
  stride: ["strode", "stridden"],
  strive: ["strove", "striven"],
  swell: ["swollen"],
  tread: ["trod", "trodden"],
  weave: ["wove", "woven"],
  will: ["won['’]t"],
  wind: ["wound"],
  wring: ["wrung"],
};

const IRREGULAR_PREFIX =
  /^(?:inter|under|over|with|fore|for|out|mis|be|re|un|up|a)(?=\p{L}{2})/iu;

const irregularFormsByVerb = new Map<string, Set<string>>();

for (const verb of irregularVerbs) {
  irregularFormsByVerb.set(
    verb.infinitive,
    new Set(`${verb.pastSimple} / ${verb.pastParticiple}`.split(/\s*\/\s*/)),
  );
}

for (const [verb, forms] of Object.entries(EXTRA_IRREGULAR_FORMS)) {
  const known = irregularFormsByVerb.get(verb) ?? new Set<string>();
  forms.forEach((form) => known.add(form));
  irregularFormsByVerb.set(verb, known);
}

function getIrregularForms(word: string): string[] {
  const verb = word.toLowerCase();
  const direct = irregularFormsByVerb.get(verb);
  if (direct) {
    return [...direct];
  }
  const prefix = verb.match(IRREGULAR_PREFIX)?.[0];
  if (!prefix) {
    return [];
  }
  const baseForms = irregularFormsByVerb.get(verb.slice(prefix.length));
  return baseForms ? [...baseForms].map((form) => `${prefix}${form}`) : [];
}

let basesByIrregularForm: Map<string, string[]> | null = null;

export function getIrregularVerbBases(form: string): string[] {
  if (!basesByIrregularForm) {
    basesByIrregularForm = new Map();
    for (const [verb, forms] of irregularFormsByVerb) {
      for (const item of forms) {
        const bases = basesByIrregularForm.get(item) ?? [];
        bases.push(verb);
        basesByIrregularForm.set(item, bases);
      }
    }
  }
  return basesByIrregularForm.get(form.toLowerCase()) ?? [];
}

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function englishTermPattern(term: string): string {
  const words = term.split(/\s+/);
  const first = words[0];
  const rest = words.slice(1).map(escapeRegex);
  const variants = new Set<string>([escapeRegex(first)]);
  if (first.length > 2 && first.endsWith("e")) {
    variants.add(escapeRegex(first.slice(0, -1)));
  }
  if (first.length > 2 && /[^aeiou]y$/i.test(first)) {
    variants.add(`${escapeRegex(first.slice(0, -1))}(?:ie|i)`);
  }
  const suffix =
    first.toLowerCase() === "be" ? "" : "(?:s|es|ed|d|ing|ies|ied)?";
  const forms = [
    `(?:${[...variants].join("|")})${suffix}`,
    ...getIrregularForms(first),
  ];
  if (/[aeiou][bdfgklmnprstvz]$/i.test(first)) {
    forms.push(`${escapeRegex(first)}${first.slice(-1)}(?:ed|ing)`);
  }
  if (first.length > 2 && /ie$/i.test(first)) {
    forms.push(`${escapeRegex(first.slice(0, -2))}ying`);
  }
  const head = `(?:${forms.join("|")})(?:n?['’]t|not)?`;
  return [head, ...rest].join("\\s+");
}
