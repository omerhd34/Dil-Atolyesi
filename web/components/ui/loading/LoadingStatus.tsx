import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type LoadingStatusProps = {
  label: string;
  className?: string;
  children: ReactNode;
};

export function LoadingStatus({
  label,
  className,
  children,
}: LoadingStatusProps) {
  return (
    <div
      className={cn("loading-status", className)}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <p className="sr-only">{label}</p>
      {children}
    </div>
  );
}
