import { ArrowDownLeft, type LucideIcon } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import type { FaqStepTone } from "@/components/features/faq/faqSteps";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type FaqStepCardProps = {
  index: number;
  title: string;
  body: string;
  cta: string;
  href: string;
  icon: LucideIcon;
  tone: FaqStepTone;
  className?: string;
};

export function FaqStepCard({
  index,
  title,
  body,
  cta,
  href,
  icon: Icon,
  tone,
  className,
}: FaqStepCardProps) {
  return (
    <li
      className={cn(
        "workshop-motion-card workshop-motion-card--icons-static group relative flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-background/40 p-5 shadow-sm",
        "hover:bg-(--glass-btn-hover) dark:border-border/40 dark:bg-background/20",
        className,
      )}
    >
      <span
        className={cn("absolute inset-x-0 top-0 h-1", tone.bar)}
        aria-hidden
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-full font-display text-sm font-semibold tabular-nums shadow-md",
            tone.badge,
          )}
          aria-hidden
        >
          {index}
        </span>
        <span
          className={cn(
            "workshop-motion-card-icon flex size-10 items-center justify-center rounded-xl",
            tone.icon,
          )}
          aria-hidden
        >
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
      </div>

      <h3 className="m-0 mt-4 font-display text-base font-semibold leading-snug tracking-tight text-brand-950 dark:text-brand-50">
        <BoldMessageText text={title} />
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-brand-700/90 dark:text-brand-300/90">
        <BoldMessageText text={body} />
      </p>

      <Link
        href={href}
        className={cn(
          "mt-4 inline-flex items-center gap-1.5 self-start rounded-md text-sm font-semibold transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40",
          tone.link,
        )}
      >
        <ArrowDownLeft
          className="size-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
          aria-hidden
        />
        {cta}
      </Link>
    </li>
  );
}
