import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SidebarToggleIconProps = {
  className?: string;
};

function SidebarToggleIconFrame({
  className,
  children,
}: SidebarToggleIconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-full shrink-0", className)}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function SidebarCollapseIcon({ className }: SidebarToggleIconProps) {
  return (
    <SidebarToggleIconFrame className={className}>
      <path d="M6 5v14" opacity="0.72" />
      <path d="M18 12H11.5" strokeWidth="2.25" />
      <path d="m15 8.25-3.25 3.75 3.25 3.75" strokeWidth="2.25" />
    </SidebarToggleIconFrame>
  );
}

export function SidebarExpandIcon({ className }: SidebarToggleIconProps) {
  return (
    <SidebarToggleIconFrame className={className}>
      <path d="M6 5v14" opacity="0.72" />
      <path d="M12 12h6" strokeWidth="2.25" />
      <path d="m15 8.25 3.25 3.75-3.25 3.75" strokeWidth="2.25" />
    </SidebarToggleIconFrame>
  );
}
