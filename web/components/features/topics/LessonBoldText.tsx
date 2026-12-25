import { BoldMessageText } from "@/components/i18n/BoldMessageText";

type LessonBoldTextProps = {
  text: string;
  speakEnglish?: boolean;
};

export function LessonBoldText({ text, speakEnglish }: LessonBoldTextProps) {
  return <BoldMessageText text={text} speakEnglish={speakEnglish} />;
}
