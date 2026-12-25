"use client";

import { CircleCheck, Sparkles } from "lucide-react";
import { BoldMessageText } from "@/components/i18n/BoldMessageText";
import { XpRewardAside } from "@/components/features/points/XpRewardAside";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

type SkillLessonRewardBannerProps = {
  earned: boolean;
  title: string;
  body: string;
  doneTitle: string;
  doneBody: string;
  xpLabel: string;
};

export function SkillLessonRewardBanner({
  earned,
  title,
  body,
  doneTitle,
  doneBody,
  xpLabel,
}: SkillLessonRewardBannerProps) {
  if (earned) {
    return (
      <Alert className="border-emerald-500/30 bg-emerald-500/10">
        <CircleCheck aria-hidden />
        <AlertTitle>{<BoldMessageText text={doneTitle} />}</AlertTitle>
        <AlertDescription>
          {<BoldMessageText text={doneBody} />}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert variant="warning" className="pr-28">
      <Sparkles aria-hidden />
      <AlertTitle>{<BoldMessageText text={title} />}</AlertTitle>
      <AlertDescription>{<BoldMessageText text={body} />}</AlertDescription>
      <AlertAction className="top-1/2 right-4 -translate-y-1/2">
        <XpRewardAside xpLabel={xpLabel} />
      </AlertAction>
    </Alert>
  );
}
