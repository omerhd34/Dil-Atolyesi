import { cn } from "@/lib/utils";

type WorkshopSectionShellProps = {
  children: React.ReactNode;
  showStatsBar?: boolean;
  flushTop?: boolean;
};

export function WorkshopSectionShell({
  children,
  showStatsBar = true,
  flushTop = false,
}: WorkshopSectionShellProps) {
  return (
    <div
      className={cn(
        "page-shell",
        (showStatsBar || flushTop) && "page-shell--stats-first",
      )}
    >
      {children}
    </div>
  );
}
