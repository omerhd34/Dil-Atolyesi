import { LessonParagraph } from "@/components/features/topics/LessonParagraph";

type LessonIntroBlockProps = {
  paragraphs: string[];
};

export function LessonIntroBlock({ paragraphs }: LessonIntroBlockProps) {
  if (paragraphs.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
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
