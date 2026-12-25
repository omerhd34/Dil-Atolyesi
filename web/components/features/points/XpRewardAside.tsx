import { Sparkles } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type XpRewardAsideProps = {
  xpLabel: string;
};

export function XpRewardAside({ xpLabel }: XpRewardAsideProps) {
  return (
    <span className="grid grid-cols-[auto_auto] items-center gap-x-1 gap-y-1 text-xs font-semibold text-amber-950 tabular-nums dark:text-amber-50">
      <Sparkles className="size-3.5" aria-hidden />
      <span>
        <BoldMessageText text={xpLabel} />
      </span>
    </span>
  );
}
