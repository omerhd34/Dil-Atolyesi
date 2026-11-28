"use client";

import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type HomeSkillContinueRowSize = "default" | "md" | "lg";

export function HomeSkillContinueRow({
  href,
  title,
  skillLabel,
  Icon,
  goLabel,
  started,
  size = "md",
}: {
  href: string;
  title: string;
  skillLabel: string;
  Icon: LucideIcon;
  goLabel: string;
  started: boolean;
  size?: HomeSkillContinueRowSize;
}) {
  return (
    <li className="notification-list-item flex min-h-9 min-w-0 items-center">
      <Link
        href={href}
        className={cn(
          "quick-continue-row-link group flex h-full min-h-9 w-full min-w-0 items-center rounded-xl hover:bg-(--glass-btn) focus-visible:bg-(--glass-btn) focus-visible:outline-none",
          size === "lg"
            ? "gap-3.5 px-1.5 py-2.5 sm:py-3"
            : size === "md"
              ? "gap-3 px-1 py-2"
              : "gap-3 px-1 py-1.5",
        )}
        aria-label={`${goLabel}: ${title} — ${skillLabel}`}
      >
        <span
          className={cn(
            "quick-continue-row-icon inline-flex shrink-0 items-center justify-center rounded-xl bg-(--glass-btn) text-brand-800 shadow-[inset_0_0_0_1px_var(--glass-line)] group-hover:bg-(--glass-btn-hover) group-hover:text-sky-700 dark:text-brand-100 dark:group-hover:text-sky-200",
            size === "lg"
              ? "size-12 sm:size-14"
              : size === "md"
                ? "size-11"
                : "size-10",
          )}
          aria-hidden
        >
          <Icon
            className={size === "lg" ? "size-5" : "size-4"}
            strokeWidth={1.75}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "quick-continue-row-title block truncate font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-300",
              started
                ? "text-brand-950 dark:text-brand-100"
                : "dashboard-text-dim italic",
              size === "lg" ? "text-base sm:text-[1.05rem]" : "text-sm",
            )}
          >
            {title}
          </span>
          <span className="dashboard-text-dim mt-0.5 block text-xs font-medium">
            {skillLabel}
          </span>
        </span>
        <ChevronRight
          className={cn(
            "quick-continue-chevron shrink-0 text-brand-400 opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-brand-800 group-focus-visible:opacity-100 dark:text-brand-400 dark:group-hover:text-brand-100",
            size === "lg" ? "size-5" : "size-4",
          )}
          aria-hidden
        />
      </Link>
    </li>
  );
}
