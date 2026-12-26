import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { getDistinctSecondaryTitle } from "@/lib/bilingualTitle";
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
  titleEn?: string;
  icon?: LucideIcon;
  iconClassName?: string;
  action?: ReactNode;
  description?: string;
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
  icon: Icon,
  iconClassName,
  action,
  description,
}: SectionPageHeadingProps) {
  const secondaryTitle = getDistinctSecondaryTitle(title, titleEn);
  const heading = (
    <div
      className={cn(
        "min-w-0 flex-1",
        action && "flex items-center justify-between gap-3",
      )}
    >
      <div className="min-w-0">
        <h1
          id={id}
          className="page-title flex flex-wrap items-center gap-x-2.5 gap-y-1 leading-tight"
        >
          <span>{renderHeadingText(title)}</span>
          {secondaryTitle ? (
            <EnglishTitleMark>
              {renderHeadingText(secondaryTitle)}
            </EnglishTitleMark>
          ) : null}
        </h1>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );

  if (!Icon) {
    return heading;
  }

  return (
    <header className="space-y-2">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl border",
            iconClassName,
          )}
        >
          <Icon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        {heading}
      </div>
      {description ? (
        <p className="page-subtitle mt-0 max-w-3xl text-pretty">
          <BoldMessageText text={description} />
        </p>
      ) : null}
    </header>
  );
}
