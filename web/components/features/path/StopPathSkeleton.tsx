import type { CSSProperties } from "react";
import { stopCardsGridClass } from "@/components/features/path/stopCardsLayout";
import { Skeleton } from "@/components/ui/skeleton";

const STOP_OFFSETS = [0, 1, 0, -1] as const;
const ROW_HEIGHT = 136;

export function StopPathSkeleton({
  count = 5,
  cards = false,
}: {
  count?: number;
  cards?: boolean;
}) {
  if (cards) {
    return (
      <div className="space-y-4" aria-hidden>
        <Skeleton className="h-60 w-full rounded-3xl sm:h-56" />
        <div className={stopCardsGridClass(count)}>
          {Array.from({ length: count }, (_, index) => (
            <Skeleton
              key={index}
              className="h-32 w-full rounded-[20px] sm:h-60"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="learning-path space-y-4" aria-hidden>
      <Skeleton className="h-60 w-full rounded-3xl sm:h-56" />
      <div
        className="@container relative"
        style={{ height: count * ROW_HEIGHT }}
      >
        {Array.from({ length: count }, (_, index) => {
          const x = STOP_OFFSETS[index % STOP_OFFSETS.length] ?? 0;
          return (
            <div
              key={index}
              className="path-stop path-stop--level"
              data-side={x > 0 ? "left" : "right"}
              style={
                {
                  "--stop-x": x,
                  "--stop-y": `${64 + index * ROW_HEIGHT}px`,
                } as CSSProperties
              }
            >
              <Skeleton className="size-full rounded-full" />
              <div className="path-node__label">
                <Skeleton className="inline-block h-6 w-28 rounded-md" />
                <br />
                <Skeleton className="mt-2 inline-block h-4 w-36 rounded-md" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
