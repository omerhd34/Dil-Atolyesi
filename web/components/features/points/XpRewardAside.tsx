import { Clock, Sparkles } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type XpRewardAsideProps = {
  remainingTime?: string;
  remainingLabel?: string;
  xpLabel: string;
};

export function XpRewardAside({
  remainingTime,
  remainingLabel,
  xpLabel,
}: XpRewardAsideProps) {
  return (
    <span className="grid grid-cols-[auto_auto] items-center gap-x-1 gap-y-1 text-xs font-semibold text-amber-950 tabular-nums dark:text-amber-50">
      {remainingTime ? (
        <>
          <Clock className="size-3.5" aria-hidden />
          <span aria-label={remainingLabel}>{remainingTime}</span>
        </>
      ) : null}
      <Sparkles className="size-3.5" aria-hidden />
      <span>
        <BoldMessageText text={xpLabel} />
      </span>
    </span>
  );
}
