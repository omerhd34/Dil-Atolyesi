export const HANGMAN_MAX_MISTAKES = 6;

export const HANGMAN_KEYBOARD_ROWS = [
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
] as const;

const SKIP_REVEAL = new Set([" ", "-", "'", "."]);

export function normalizeHangmanAnswer(answer: string): string {
  return answer.toLowerCase().trim();
}

export function isHangmanVisibleChar(char: string): boolean {
  return !SKIP_REVEAL.has(char);
}

export function isHangmanAnswerComplete(
  answer: string,
  guessed: Set<string>,
): boolean {
  const normalized = normalizeHangmanAnswer(answer);
  return [...normalized].every((char) => {
    if (!isHangmanVisibleChar(char)) {
      return true;
    }
    return guessed.has(char);
  });
}

export function isHangmanCorrectLetter(
  answer: string,
  letter: string,
): boolean {
  return normalizeHangmanAnswer(answer).includes(letter);
}

export function hangmanDisplayChars(answer: string): string[] {
  return [...answer];
}

export function displayHangmanLetter(letter: string): string {
  return letter.toLocaleUpperCase("en-US");
}
