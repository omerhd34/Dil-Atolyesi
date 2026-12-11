"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { Bell, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NotificationsPanel } from "@/components/features/dashboard/NotificationsPanel";
import { useAppNotifications } from "@/hooks/useAppNotifications";
import { cn } from "@/lib/utils";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

const NOTIFICATIONS_POPOVER_WIDTH = 352;
const VIEWPORT_MARGIN = 16;

type NotificationsMenuProps = {
  triggerClassName?: string;
};

export function NotificationsMenu({
  triggerClassName,
}: NotificationsMenuProps) {
  const t = useTranslations("Dashboard");
  const tNav = useTranslations("Nav");
  const { notifications, unreadCount, open, toggleMenu, closeMenu } =
    useAppNotifications();
  const rootRef = useRef<HTMLDivElement>(null);
  const workshopPopoverRef = useRef<HTMLDivElement>(null);
  const [workshopPopoverStyle, setWorkshopPopoverStyle] =
    useState<CSSProperties>({});
  const isEmpty = notifications.length === 0;

  const updatePosition = useCallback(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const rect = root.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = Math.min(
      NOTIFICATIONS_POPOVER_WIDTH,
      vw - VIEWPORT_MARGIN * 2,
    );

    const top = rect.bottom + 8;
    setWorkshopPopoverStyle({
      top,
      right: Math.max(
        VIEWPORT_MARGIN,
        Math.min(vw - rect.right, vw - width - VIEWPORT_MARGIN),
      ),
      width,
      maxHeight: vh - top - VIEWPORT_MARGIN,
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      return;
    }

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (
        !rootRef.current?.contains(target) &&
        !workshopPopoverRef.current?.contains(target)
      ) {
        closeMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, closeMenu]);

  const closeButton = (
    <Button
      variant="unstyled"
      type="button"
      data-btn-motion="off"
      className={cn(
        "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
        isEmpty && "absolute top-2 right-2 z-10",
      )}
      aria-label={tNav("closeMenu")}
      onClick={closeMenu}
    >
      <X className="size-4" aria-hidden />
    </Button>
  );

  const workshopPopover = (
    <div
      ref={workshopPopoverRef}
      role="dialog"
      aria-label={t("notifications")}
      style={{
        ...workshopPopoverStyle,
        backgroundColor: "var(--background, #ffffff)",
        backgroundImage: "linear-gradient(var(--sidebar), var(--sidebar))",
      }}
      className="fixed z-1000 flex flex-col overflow-hidden rounded-2xl border border-border text-foreground shadow-2xl"
    >
      {isEmpty ? closeButton : null}
      <NotificationsPanel
        layout="popover"
        onItemOpen={closeMenu}
        headerAction={closeButton}
      />
    </div>
  );

  return (
    <div ref={rootRef} className="relative flex shrink-0">
      <span className="bar-badged">
        <Button
          variant="unstyled"
          type="button"
          className={cn(triggerClassName, open && "bg-sidebar-accent")}
          aria-label={t("notifications")}
          aria-expanded={open}
          aria-haspopup="dialog"
          title={t("notifications")}
          onClick={toggleMenu}
        >
          <Bell className="size-4.5" strokeWidth={1.75} aria-hidden />
        </Button>
        {unreadCount > 0 ? (
          <>
            <span
              className={cn("bar-badge", unreadCount > 9 && "is-wide")}
              aria-hidden="true"
            >
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
            <span className="sr-only">
              {
                <BoldMessageText
                  text={t("unreadNotifications", { count: unreadCount })}
                />
              }
            </span>
          </>
        ) : null}
      </span>

      {open && typeof document !== "undefined"
        ? createPortal(workshopPopover, document.body)
        : null}
    </div>
  );
}
