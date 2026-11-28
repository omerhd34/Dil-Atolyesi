"use client";

import { useTranslations } from "next-intl";
import { LessonParagraph } from "@/components/features/topics/LessonParagraph";
import { LessonParagraphListen } from "@/components/features/topics/LessonParagraphListen";

type LessonIntroBlockProps = {
  paragraphs: string[];
};

export function LessonIntroBlock({ paragraphs }: LessonIntroBlockProps) {
  const t = useTranslations("Topic");
  if (paragraphs.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <LessonParagraphListen
        paragraphs={paragraphs}
        ariaLabel={t("listenIntro")}
      />
      {paragraphs.map((paragraph) => (
        <LessonParagraph
          key={paragraph}
          text={paragraph}
          className="text-base"
        />
      ))}
    </div>
  );
}
