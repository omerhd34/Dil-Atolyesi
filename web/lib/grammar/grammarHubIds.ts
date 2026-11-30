export const grammarHubIds = [
  "modals",
  "prepositions",
  "conditionals",
  "relativeClauses",
  "conjunctions",
] as const;

export type GrammarHubId = (typeof grammarHubIds)[number];

export function isGrammarHubId(value: string): value is GrammarHubId {
  return (grammarHubIds as readonly string[]).includes(value);
}
