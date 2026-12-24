"use client";

import { Button } from "@/components/ui/Button";

import { useMemo, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { EnglishTitleMark } from "@/components/features/dashboard/SectionPageHeading";
import { Bell, CheckCheck, ChevronRight, Settings, Trash2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { NotificationItem } from "@/components/features/dashboard/NotificationItem";
import { useAppNotifications } from "@/hooks/useAppNotifications";
import { formatNotificationTime } from "@/lib/notificationsPanelUtils";
import type { AppNotification } from "@/lib/notificationsStorage";
import { WORKSHOP_NOTIFICATIONS_PATH } from "@/lib/workshopSectionRoutes";
import { cn } from "@/lib/utils";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const notificationWorkshopButtonClassName =
  "cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/50";

type NotificationsPanelProps = {
  layout: "popover" | "page";
  onItemOpen?: () => void;
  showPageLink?: boolean;
  headerAction?: ReactNode;
};

export function NotificationsPanel({
  layout,
  onItemOpen,
  showPageLink = layout === "popover",
  headerAction,
}: NotificationsPanelProps) {
  const t = useTranslations("Dashboard");
  const {
    notifications,
    unreadCount,
    markRead,
    markAllRead,
    dismiss,
    dismissAll,
  } = useAppNotifications();
  const isPage = layout === "page";

  const { today, earlier } = useMemo(() => {
    const now = new Date();
    const todayItems = notifications.filter((item) => {
      const created = new Date(item.createdAt);
      return (
        created.getFullYear() === now.getFullYear() &&
        created.getMonth() === now.getMonth() &&
        created.getDate() === now.getDate()
      );
    });
    const earlierItems = notifications.filter((item) => {
      const created = new Date(item.createdAt);
      return !(
        created.getFullYear() === now.getFullYear() &&
        created.getMonth() === now.getMonth() &&
        created.getDate() === now.getDate()
      );
    });
    return { today: todayItems, earlier: earlierItems };
  }, [notifications]);

  const isCompletelyEmpty = notifications.length === 0;
  const typeLabel = isPage ? t("notificationsTypeStudy") : undefined;

  function renderGroup(label: string, items: AppNotification[]): ReactNode {
    if (items.length === 0) {
      return null;
    }

    return (
      <div className="space-y-2">
        <p className="px-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
          {label}
        </p>
        <ul className="space-y-2">
          {items.map((item) => (
            <NotificationItem
              key={item.id}
              item={item}
              layout={layout}
              typeLabel={typeLabel}
              timeLabel={formatNotificationTime(item.createdAt)}
              dismissLabel={t("notificationsDismiss")}
              onOpen={() => {
                markRead(item.id);
                onItemOpen?.();
              }}
              onDismiss={() => dismiss(item.id)}
            />
          ))}
        </ul>
      </div>
    );
  }

  const actionButtons = (
    <div
      className={cn(
        "flex items-center gap-1.5",
        isPage ? "shrink-0" : "w-full",
      )}
    >
      {unreadCount > 0 ? (
        <Button
          variant={isPage ? "ghost" : "unstyled"}
          size={isPage ? "sm" : undefined}
          type="button"
          className={cn(
            notificationWorkshopButtonClassName,
            isPage
              ? "text-brand-700 dark:text-brand-200"
              : "inline-flex gap-1 px-1 py-0.5 text-xs font-medium text-brand-600 hover:text-sky-700 dark:text-brand-400 dark:hover:text-sky-300",
          )}
          onClick={markAllRead}
        >
          <CheckCheck className="size-3.5" aria-hidden />
          {<BoldMessageText text={t("notificationsMarkAllRead")} />}
        </Button>
      ) : null}
      <div className={cn("flex items-center gap-1.5", !isPage && "ml-auto")}>
        <Button
          variant={isPage ? "ghost" : "unstyled"}
          size={isPage ? "sm" : undefined}
          type="button"
          className={cn(
            notificationWorkshopButtonClassName,
            isPage
              ? "text-brand-700 hover:text-destructive dark:text-brand-200"
              : "inline-flex items-center gap-1 px-1 py-0.5 text-xs font-medium text-brand-600 hover:text-destructive dark:text-brand-400 dark:hover:text-red-300",
          )}
          onClick={dismissAll}
        >
          <Trash2 className="size-3.5" aria-hidden />
          {<BoldMessageText text={t("notificationsDismissAll")} />}
        </Button>
        {headerAction}
      </div>
    </div>
  );

  const listBody = (
    <div
      className={cn(
        "min-h-0 overflow-y-auto",
        isCompletelyEmpty ? "space-y-0" : "space-y-4",
        isPage ? "max-h-none flex-1" : "max-h-80 px-2 py-2",
      )}
    >
      {isCompletelyEmpty ? (
        <div
          className={cn(
            "flex flex-col items-center gap-3 py-8 text-center",
          )}
        >
          <span
            className="flex size-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
            aria-hidden
          >
            <Bell className="size-5" strokeWidth={1.75} />
          </span>
          <p className="max-w-xs text-sm text-brand-600 dark:text-brand-400">
            {<BoldMessageText text={t("notificationsEmpty")} />}
          </p>
        </div>
      ) : (
        <>
          {renderGroup(t("notificationsToday"), today)}
          {renderGroup(t("notificationsEarlier"), earlier)}
        </>
      )}
    </div>
  );

  const footer = (
    <div className={cn("shrink-0", !isPage && "border-t border-border")}>
      {showPageLink ? (
        <Link
          href={WORKSHOP_NOTIFICATIONS_PATH}
          data-btn-motion="off"
          onClick={onItemOpen}
          className={cn(
            notificationWorkshopButtonClassName,
            "notification-settings-link flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-brand-800 hover:bg-muted/70 dark:text-brand-100 dark:hover:bg-white/5",
          )}
        >
          {<BoldMessageText text={t("notificationsOpenPage")} />}
          <ChevronRight
            className="notification-settings-chevron size-4 opacity-60"
            aria-hidden
          />
        </Link>
      ) : null}
      <Link
        href="/settings#bildirimler"
        data-btn-motion="off"
        onClick={onItemOpen}
        className={cn(
          notificationWorkshopButtonClassName,
          "notification-settings-link flex items-center justify-between gap-2 text-sm font-medium text-brand-800 dark:text-brand-100",
          isPage
            ? "rounded-2xl border border-border/70 px-4 py-3 hover:bg-muted/55"
            : "px-4 py-3 hover:bg-muted/70 dark:hover:bg-white/5",
          !isPage && showPageLink && "border-t border-border",
        )}
      >
        <span className="inline-flex items-center gap-2">
          <Settings className="size-4 opacity-70" aria-hidden />
          {<BoldMessageText text={t("notificationsSettings")} />}
        </span>
        <ChevronRight
          className="notification-settings-chevron size-4 opacity-60"
          aria-hidden
        />
      </Link>
    </div>
  );

  if (isPage) {
    return (
      <section
        className="w-full space-y-4"
        aria-labelledby="notifications-heading"
      >
        <header className="flex items-start gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-200">
            <Bell className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <div className="min-w-0 space-y-1">
            <h1
              id="notifications-heading"
              className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>{<BoldMessageText text={t("notifications")} />}</span>
              {getDistinctSecondaryTitle(
                t("notifications"),
                t("notificationsEn"),
              ) ? (
                <EnglishTitleMark>
                  {<BoldMessageText text={t("notificationsEn")} />}
                </EnglishTitleMark>
              ) : null}
            </h1>
            {unreadCount > 0 ? (
              <p className="page-subtitle mt-0">
                {
                  <BoldMessageText
                    text={t("unreadNotifications", { count: unreadCount })}
                  />
                }
              </p>
            ) : null}
          </div>
        </header>

        <div className="workshop-card space-y-4 p-4 sm:p-5">
          {!isCompletelyEmpty ? (
            <div className="flex justify-end">{actionButtons}</div>
          ) : null}
          {listBody}
          {footer}
        </div>
      </section>
    );
  }

  return (
    <div className="flex min-h-0 flex-col overflow-hidden">
      {!isCompletelyEmpty ? (
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border py-2 pr-2 pl-3">
          {actionButtons}
        </div>
      ) : null}

      {listBody}
      {footer}
    </div>
  );
}
