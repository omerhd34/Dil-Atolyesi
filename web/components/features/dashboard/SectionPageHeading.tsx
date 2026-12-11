import type { ReactNode } from "react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { badgeVariants } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

function renderHeadingText(value: ReactNode) {
  if (typeof value === "string") {
    return <BoldMessageText text={value} />;
  }
  return value;
}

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
        <span>{renderHeadingText(title)}</span>
        <EnglishTitleMark>{renderHeadingText(titleEn)}</EnglishTitleMark>
      </h1>
      <p className={cn("page-subtitle max-w-none", subtitleClassName)}>
        {renderHeadingText(subtitle)}
      </p>
    </div>
  );
}
