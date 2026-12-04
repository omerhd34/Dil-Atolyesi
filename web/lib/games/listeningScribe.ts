import type { GameListeningScribeRound } from "@/data/games/types";
import {
  LISTENING_DICTATION_MAX_ATTEMPTS,
  normalizeListeningWriteAnswer,
} from "@/lib/listeningDictation";

export { LISTENING_DICTATION_MAX_ATTEMPTS as LISTENING_SCRIBE_MAX_ATTEMPTS };

export function scribeAnswerFromRound(round: GameListeningScribeRound): string {
  return round.answer?.trim() || round.speakText.trim();
}

function scribeAnswer(round: GameListeningScribeRound): string {
  return scribeAnswerFromRound(round);
}

export function listeningScribeAccepted(
  round: GameListeningScribeRound,
): string[] {
  const extras = round.acceptedAnswers ?? [];
  return [
    ...new Set(
      [scribeAnswer(round), ...extras].map((item) =>
        normalizeListeningWriteAnswer(item),
      ),
    ),
  ];
}

export function isListeningScribeCorrect(
  round: GameListeningScribeRound,
  value: string,
): boolean {
  const normalized = normalizeListeningWriteAnswer(value);
  if (!normalized) {
    return false;
  }
  return listeningScribeAccepted(round).includes(normalized);
}

export function isListeningScribeInputLocked(
  attempts: number,
  checked: boolean,
  correct: boolean,
  maxAttempts: number,
): boolean {
  return (checked && correct) || attempts >= maxAttempts;
}

export function canListeningScribeRetryEdit(
  attempts: number,
  checked: boolean,
  correct: boolean,
  maxAttempts: number,
): boolean {
  return checked && !correct && attempts < maxAttempts;
}

export function canListeningScribeSubmitCheck(
  attempts: number,
  checked: boolean,
  correct: boolean,
  maxAttempts: number,
): boolean {
  return attempts < maxAttempts && !(checked && correct);
}
