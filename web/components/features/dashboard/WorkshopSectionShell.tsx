import { DashboardStatsBar } from "@/components/features/dashboard/DashboardStatsBar";
import { cn } from "@/lib/utils";

type WorkshopSectionShellProps = {
  children: React.ReactNode;
  showStatsBar?: boolean;
};

export function WorkshopSectionShell({
  children,
  showStatsBar = true,
}: WorkshopSectionShellProps) {
  return (
    <div
      className={cn("page-shell", showStatsBar && "page-shell--stats-first")}
    >
      {showStatsBar ? <DashboardStatsBar /> : null}
      {children}
    </div>
  );
}
