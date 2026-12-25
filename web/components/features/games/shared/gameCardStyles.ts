import { cn } from "@/lib/utils";

export type GameCardState = "idle" | "selected" | "correct" | "wrong" | "muted";

const GAME_CARD_BASE_CLASS =
  "rounded-2xl border-0 font-medium outline-none focus-visible:ring-3 focus-visible:ring-sky-500/40 disabled:opacity-100";

const GAME_CARD_STATE_CLASS: Record<GameCardState, string> = {
  idle: "bg-(--glass-2) text-foreground shadow-(--glass-btn-shadow) dark:bg-(--glass-2) dark:text-foreground",
  selected:
    "bg-sky-100/65 text-sky-900 shadow-[inset_0_1px_0_var(--glass-edge-2),inset_0_0_0_1.5px_rgb(14_165_233/50%),var(--glass-btn-drop)] dark:bg-sky-400/15 dark:text-sky-100",
  correct:
    "bg-emerald-100/65 text-emerald-900 shadow-[inset_0_1px_0_var(--glass-edge-2),inset_0_0_0_1.5px_rgb(16_185_129/50%),var(--glass-btn-drop)] dark:bg-emerald-400/15 dark:text-emerald-100",
  wrong:
    "bg-rose-100/65 text-rose-900 shadow-[inset_0_1px_0_var(--glass-edge-2),inset_0_0_0_1.5px_rgb(244_63_94/45%),var(--glass-btn-drop)] dark:bg-rose-400/15 dark:text-rose-100",
  muted: "bg-(--glass) text-muted-foreground shadow-(--glass-inset)",
};

export const GAME_INPUT_CLASS =
  "caret-sky-500 transition-[background-color,box-shadow] duration-200 focus-visible:ring-0";

export const GAME_INPUT_FOCUS_CLASS =
  "focus:bg-(--glass-3) focus:shadow-[inset_0_1px_0_var(--glass-edge),0_0_0_1px_rgb(14_165_233/65%),0_8px_24px_-10px_rgb(14_165_233/45%)]";

export const GAME_INPUT_BOX_FOCUS_CLASS =
  "focus-within:bg-(--glass-3) focus-within:shadow-[inset_0_1px_0_var(--glass-edge),0_0_0_1px_rgb(14_165_233/65%),0_8px_24px_-10px_rgb(14_165_233/45%)]";

const GAME_CARD_HOVER_CLASS =
  "hover:bg-(--glass-3) hover:text-sky-700 dark:hover:bg-(--glass-3) dark:hover:text-sky-300";

export function gameCardClass(
  state: GameCardState,
  interactive = false,
): string {
  return cn(
    GAME_CARD_BASE_CLASS,
    GAME_CARD_STATE_CLASS[state],
    interactive && state === "idle" && GAME_CARD_HOVER_CLASS,
    interactive ? "cursor-pointer" : "cursor-default",
  );
}
