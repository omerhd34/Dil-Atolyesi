import type { ReactNode } from "react";
import { badgeVariants } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

type SectionPageHeadingProps = {
  id: string;
  title: string;
  titleEn: string;
  subtitle: ReactNode;
  subtitleClassName?: string;
};

export function EnglishTitleMark({ children }: { children: ReactNode }) {
  return (
    <span
      className={cn(
        badgeVariants({ variant: "secondary" }),
        "pointer-events-none px-2 py-0.5 text-[0.7rem] leading-none font-medium tracking-wide text-brand-600 dark:text-brand-300",
      )}
    >
      {children}
    </span>
  );
}

export function SectionPageHeading({
  id,
  title,
  titleEn,
  subtitle,
  subtitleClassName,
}: SectionPageHeadingProps) {
  return (
    <div>
      <h1
        id={id}
        className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1"
      >
        <span>{title}</span>
        <EnglishTitleMark>{titleEn}</EnglishTitleMark>
      </h1>
      <p className={cn("page-subtitle max-w-none", subtitleClassName)}>
        {subtitle}
      </p>
    </div>
  );
}
