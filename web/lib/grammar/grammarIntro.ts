export type GrammarIntro = string | readonly string[];

export function grammarIntroParagraphs(intro: GrammarIntro): string[] {
  if (typeof intro === "string") {
    const trimmed = intro.trim();
    return trimmed ? [trimmed] : [];
  }
  return intro.map((paragraph) => paragraph.trim()).filter(Boolean);
}

export function grammarIntroAsText(intro: GrammarIntro): string {
  return grammarIntroParagraphs(intro).join(" ");
}

export function hasGrammarIntro(intro: GrammarIntro): boolean {
  return grammarIntroParagraphs(intro).length > 0;
}
