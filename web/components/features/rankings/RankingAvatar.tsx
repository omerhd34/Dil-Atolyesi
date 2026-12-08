"use client";

import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

const AVATAR_PALETTES = [
  "bg-violet-500/25 text-violet-800 dark:text-violet-200",
  "bg-sky-500/25 text-sky-900 dark:text-sky-100",
  "bg-amber-500/30 text-amber-950 dark:text-amber-100",
  "bg-emerald-500/25 text-emerald-900 dark:text-emerald-100",
  "bg-rose-500/25 text-rose-900 dark:text-rose-100",
] as const;

function paletteClass(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return AVATAR_PALETTES[hash % AVATAR_PALETTES.length];
}

function initials(displayName: string): string {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }
  return displayName.slice(0, 2).toUpperCase();
}

type RankingAvatarProps = {
  userId: string;
  displayName: string;
  className?: string;
};

export function RankingAvatar({
  userId,
  displayName,
  className,
}: RankingAvatarProps) {
  return (
    <Avatar
      className={cn(
        "rounded-xl border border-(--glass-line) font-display text-sm font-bold",
        className,
      )}
    >
      <AvatarFallback
        className={cn("rounded-xl font-display", paletteClass(userId))}
      >
        {initials(displayName)}
      </AvatarFallback>
    </Avatar>
  );
}
