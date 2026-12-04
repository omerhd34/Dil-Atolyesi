"use client";

import {
  SidebarCollapseIcon,
  SidebarExpandIcon,
} from "@/components/layout/app/SidebarToggleIcons";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { useSidebar } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type SidebarEdgeToggleProps = {
  className?: string;
};

const headerToggleIconClassName =
  "text-sidebar-foreground/90 transition-[color,opacity,transform] duration-200 ease-out group-hover/sidebar-toggle:text-sky-700 dark:group-hover/sidebar-toggle:text-sky-300 motion-reduce:transition-none";

export function SidebarEdgeToggle({ className }: SidebarEdgeToggleProps) {
  const t = useTranslations("AppNav");
  const { toggleSidebar, state } = useSidebar();
  const collapsed = state === "collapsed";
  const label = collapsed ? t("expandSidebar") : t("collapseSidebar");

  return (
    <Button
      type="button"
      data-sidebar="toggle"
      data-btn-motion="off"
      variant="unstyled"
      className={cn(
        "group/sidebar-toggle relative flex size-9 shrink-0 items-center justify-center rounded-[12px] text-sidebar-foreground transition-transform duration-200 ease-out hover:scale-105 focus-visible:scale-105 focus-visible:ring-2 focus-visible:ring-sky-500/45 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100",
        className,
      )}
      aria-label={label}
      title={label}
      onClick={toggleSidebar}
    >
      <span className="relative block size-5 shrink-0" aria-hidden>
        <SidebarCollapseIcon
          className={cn(
            headerToggleIconClassName,
            "absolute inset-0",
            collapsed
              ? "pointer-events-none scale-90 opacity-0"
              : "scale-100 opacity-100",
          )}
        />
        <SidebarExpandIcon
          className={cn(
            headerToggleIconClassName,
            "absolute inset-0",
            collapsed
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-90 opacity-0",
          )}
        />
      </span>
    </Button>
  );
}
