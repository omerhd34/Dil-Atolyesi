const LETTER = /[a-zA-Z]/;

export function normalizeDefinitionAnswer(value: string): string {
  return value.trim().toLowerCase();
}

export function splitDefinitionAnswer(answer: string): string[] {
  return [...answer.normalize("NFC")];
}

export function isDefinitionLetterChar(char: string): boolean {
  return LETTER.test(char);
}

export function definitionAnswersMatch(
  typed: string,
  expected: string,
): boolean {
  return (
    normalizeDefinitionAnswer(typed) === normalizeDefinitionAnswer(expected)
  );
}

/** İlk `count` yazılabilir harfin indekslerini döndürür. */
export function starterRevealedIndices(
  answer: string,
  count: number,
): number[] {
  const chars = splitDefinitionAnswer(answer);
  const indices: number[] = [];
  for (let i = 0; i < chars.length && indices.length < count; i++) {
    if (isDefinitionLetterChar(chars[i]!)) {
      indices.push(i);
    }
  }
  return indices;
}

export function nextHiddenLetterIndex(
  answer: string,
  revealed: ReadonlySet<number>,
): number | null {
  const chars = splitDefinitionAnswer(answer);
  for (let i = 0; i < chars.length; i++) {
    if (isDefinitionLetterChar(chars[i]!) && !revealed.has(i)) {
      return i;
    }
  }
  return null;
}

export function buildLettersFromRevealed(
  answer: string,
  revealed: ReadonlySet<number>,
): string[] {
  const chars = splitDefinitionAnswer(answer);
  return chars.map((char, index) =>
    revealed.has(index) && isDefinitionLetterChar(char)
      ? char.toLocaleLowerCase("en-US")
      : "",
  );
}

export function normalizeDefinitionLetterInput(raw: string): string {
  const ch = raw.slice(-1);
  if (!ch) {
    return "";
  }
  const lower = ch.toLocaleLowerCase("en-US");
  return /[a-z]/.test(lower) ? lower : "";
}

export function displayDefinitionLetter(letter: string): string {
  if (!letter.trim()) {
    return "";
  }
  return letter.toLocaleUpperCase("en-US");
}

export function isDefinitionWordComplete(
  answer: string,
  letters: string[],
  revealed: ReadonlySet<number>,
): boolean {
  const chars = splitDefinitionAnswer(answer);
  return chars.every((char, index) => {
    if (!isDefinitionLetterChar(char)) {
      return true;
    }
    return Boolean(letters[index]?.trim()) || revealed.has(index);
  });
}

export function definitionTypedWord(
  answer: string,
  letters: string[],
  revealed: ReadonlySet<number>,
): string {
  const chars = splitDefinitionAnswer(answer);
  return chars
    .map((char, index) => {
      if (!isDefinitionLetterChar(char)) {
        return char;
      }
      const typed = letters[index]?.trim();
      if (typed) {
        return typed;
      }
      if (revealed.has(index)) {
        return char;
      }
      return "";
    })
    .join("");
}
