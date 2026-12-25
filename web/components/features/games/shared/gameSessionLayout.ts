export const GAME_SESSION_CARD_CLASS = "workshop-card space-y-5 p-5 sm:p-6";

export const GAME_ROUND_PILL_CLASS =
  "inline-flex h-9 shrink-0 items-center justify-center rounded-[12px] bg-(--glass-2) px-3 text-[15px] font-medium leading-none tabular-nums text-muted-foreground shadow-(--glass-inset)";

export const GAME_STEP_LABEL_CLASS =
  "min-w-0 flex-1 pt-1.5 text-pretty wrap-break-word text-[15px] font-medium leading-6 text-muted-foreground";

export const GAME_PROMPT_CLASS =
  "text-base font-semibold leading-relaxed text-foreground";

export const GAME_PROMPT_LARGE_CLASS =
  "text-balance wrap-break-word text-2xl font-semibold leading-snug tracking-tight text-brand-950 sm:text-[28px] dark:text-brand-50";

export const GAME_PROMPT_UNDERLINE_CLASS =
  "box-decoration-clone bg-[linear-gradient(90deg,transparent,currentColor_18%,currentColor_82%,transparent)] bg-[length:100%_2px] bg-bottom bg-no-repeat pb-[7px]";

const GAME_PROMPT_LARGE_MAX_LENGTH = 90;

export function isLargeGamePrompt(text: string): boolean {
  return text.trim().length <= GAME_PROMPT_LARGE_MAX_LENGTH;
}
