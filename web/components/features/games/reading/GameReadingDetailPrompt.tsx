import { LessonBoldText } from "@/components/features/topics/LessonBoldText";

const PROMPT_SPLIT = /\n\n+/;

function splitPassageAndQuestion(prompt: string): {
  passage: string;
  question: string | null;
} {
  const parts = prompt.split(PROMPT_SPLIT).map((part) => part.trim());
  const passage = parts[0] ?? prompt.trim();
  const questionRaw = parts[1];
  const question =
    questionRaw != null && questionRaw !== ""
      ? questionRaw.replace(/\*\*/g, "").trim()
      : null;
  return { passage, question };
}

type GameReadingDetailPromptProps = {
  text: string;
};

export function GameReadingDetailPrompt({
  text,
}: GameReadingDetailPromptProps) {
  const { passage, question } = splitPassageAndQuestion(text);

  return (
    <div className="space-y-2">
      <div className="text-base font-semibold leading-snug text-foreground">
        <LessonBoldText text={passage} />
      </div>
      {question ? (
        <p className="text-[15px] font-normal leading-snug text-muted-foreground">
          {question}
        </p>
      ) : null}
    </div>
  );
}
