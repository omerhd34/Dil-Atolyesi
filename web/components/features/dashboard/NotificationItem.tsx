"use client";

import type { MouseEvent } from "react";
import {
  BookOpen,
  CalendarClock,
  Dumbbell,
  Flame,
  X,
  Zap,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  resolveNotificationHref,
  type AppNotification,
  type AppNotificationType,
} from "@/lib/notificationsStorage";
import { useNrgStore } from "@/store/nrgStore";

const NOTIFICATION_ICONS: Record<AppNotificationType, typeof BookOpen> = {
  learn_missed_day: BookOpen,
  streak_at_risk: Flame,
  study_break: CalendarClock,
  test_ready: Dumbbell,
  nrg_ready: Zap,
};

type NotificationItemProps = {
  item: AppNotification;
  typeLabel?: string;
  timeLabel: string;
  dismissLabel: string;
  layout: "popover" | "page";
  onOpen: () => void;
  onDismiss: () => void;
};

export function NotificationItem({
  item,
  typeLabel,
  timeLabel,
  dismissLabel,
  layout,
  onOpen,
  onDismiss,
}: NotificationItemProps) {
  const href = resolveNotificationHref(item.type, item.href);
  const Icon = NOTIFICATION_ICONS[item.type];
  const isPage = layout === "page";

  function handleOpen(event: MouseEvent<HTMLAnchorElement>) {
    if (item.type === "nrg_ready") {
      event.preventDefault();
      useNrgStore.getState().setDialogOpen(true);
    }
    onOpen();
  }

  return (
    <li className="group notification-list-item relative">
      <Link
        href={href}
        onClick={handleOpen}
        className={cn(
          "flex cursor-pointer items-start gap-3 rounded-2xl border pr-11",
          isPage ? "px-3.5 py-3.5" : "px-3 py-2.5",
          item.read
            ? "border-border/70 bg-background/35 hover:bg-muted/55"
            : "border-sky-500/25 bg-sky-500/8 hover:bg-sky-500/14",
        )}
      >
        <span
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center rounded-xl",
            isPage ? "size-11" : "size-9",
            "bg-amber-500/15 text-amber-700 dark:text-amber-300",
          )}
          aria-hidden
        >
          <Icon className={isPage ? "size-5" : "size-4"} strokeWidth={1.75} />
          {!item.read ? (
            <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-sky-500 ring-2 ring-background" />
          ) : null}
        </span>

        <span className="min-w-0 flex-1 pt-0.5">
          <span className="block text-sm font-semibold text-brand-950 dark:text-brand-100">
            {item.title}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-brand-600 dark:text-brand-400">
            {typeLabel ? (
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-2 py-0.5 font-medium",
                  "bg-amber-500/12 text-amber-800 dark:text-amber-200",
                )}
              >
                {typeLabel}
              </span>
            ) : null}
            <span className="whitespace-nowrap tabular-nums">{timeLabel}</span>
          </span>
        </span>
      </Link>

      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        data-btn-motion="off"
        className="absolute top-2.5 right-2.5 rounded-full border border-transparent text-brand-600 opacity-70 hover:border-destructive/40 hover:bg-transparent hover:text-destructive hover:opacity-100 focus-visible:border-destructive/40 focus-visible:opacity-100 focus-visible:text-destructive dark:text-brand-400 dark:hover:border-red-300/50 dark:hover:text-red-300 dark:focus-visible:border-red-300/50 dark:focus-visible:text-red-300"
        aria-label={dismissLabel}
        onClick={onDismiss}
      >
        <X aria-hidden />
      </Button>
    </li>
  );
}
