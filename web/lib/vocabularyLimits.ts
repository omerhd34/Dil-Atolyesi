export { BYPASS_LEARN_WORD_LOCK } from "@/lib/contentLocks";

export const LEARN_WORD_PERIOD_LIMIT = 100;

export const LEARN_WORD_LOCK_MS = 24 * 60 * 60 * 1000;

export const VOCABULARY_TEST_CYCLE_DAYS = 3;
export const VOCABULARY_TEST_DUE_MS = 30 * 1000;
export const VOCABULARY_TEST_CYCLE_WORD_TARGET =
  LEARN_WORD_PERIOD_LIMIT * VOCABULARY_TEST_CYCLE_DAYS;

/** Kelime defterindeki kelimeler süre beklemeden hemen alıştırmaya açılır. */
export const ALLOW_EARLY_VOCABULARY_TEST = true;

/** Alıştırmalarda bu kadar doğru cevaptan sonra kelime bilinenlere geçer. */
export const VOCABULARY_PRACTICE_KNOWN_THRESHOLD = 10;

/** Kelime defterinde en az bu kadar kelime olunca alıştırma açılır. */
export const VOCABULARY_PRACTICE_MIN_WORDS = 10;

export const DAILY_LEARN_WORD_LIMIT = LEARN_WORD_PERIOD_LIMIT;
