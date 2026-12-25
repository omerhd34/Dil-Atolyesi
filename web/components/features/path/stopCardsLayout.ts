import { cn } from "@/lib/utils";

const THREE_COLUMN_COUNTS: readonly number[] = [3, 5, 6, 9];

export function stopCardsGridClass(count: number): string {
  if (count <= 2) {
    return "grid gap-4 sm:grid-cols-2";
  }
  if (count === 3) {
    return "grid gap-4 sm:grid-cols-3";
  }
  return cn(
    "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
    !THREE_COLUMN_COUNTS.includes(count) && "xl:grid-cols-4",
  );
}
