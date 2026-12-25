import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
import { cn } from "@/lib/utils";

type LessonSectionHeaderProps = {
  id: string;
  title: string;
  titleEn?: string;
  as?: "h2" | "h3";
};

export function LessonSectionHeader({
  id,
  title,
  titleEn,
  as: Heading = "h3",
}: LessonSectionHeaderProps) {
  const secondaryTitle = getDistinctSecondaryTitle(title, titleEn);

  return (
    <div className="space-y-0">
      <Heading
        id={`heading-${id}`}
        className={cn(
          secondaryTitle &&
            (Heading === "h2" ? "leading-none" : "leading-tight"),
          Heading === "h2"
            ? "section-title"
            : "font-display text-lg font-semibold text-brand-950 dark:text-brand-100",
        )}
      >
        {title}
      </Heading>
      {secondaryTitle ? (
        <p
          className={cn(
            "font-medium tracking-wide text-brand-500 italic dark:text-brand-400",
            Heading === "h2"
              ? "mt-2 text-lg leading-none"
              : "mt-1 text-sm leading-snug",
          )}
        >
          {secondaryTitle}
        </p>
      ) : null}
    </div>
  );
}
