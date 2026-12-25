import { lessonTextToSpeech } from "@/lib/lessonSpeakText";

const LETTER_NAME_READINGS: Readonly<Record<string, string>> = {
  bi: "B",
  ay: "I",
  dablyu: "W",
  zi: "zee",
};

const DIGRAPH = /^(?:SH|CH|TH|PH)$/;
const GRAMMAR_FORMULA = /\+|\bV[123]\b|\bV-ing\b/;
const AFFIX = /^[-‑'’]|[-‑]$/;
const PROPER_NAMES = /Ömer|İzmir/g;
const TURKISH_LETTER = /[çğışöüÇĞİŞÖÜ]/;

export function lessonInlineSpeech(marked: string): string | null {
  const source = marked.trim();
  const letterName = LETTER_NAME_READINGS[source];
  if (letterName) {
    return letterName;
  }
  if (DIGRAPH.test(source)) {
    return source.split("").join(" ");
  }
  if (
    GRAMMAR_FORMULA.test(source) ||
    AFFIX.test(source) ||
    /^\/[^/]+\/$/.test(source) ||
    TURKISH_LETTER.test(source.replace(PROPER_NAMES, ""))
  ) {
    return null;
  }

  const spoken = lessonTextToSpeech(source.replace(/\s*\/\s*/g, ", "))
    .replace(/\s*\([SVO]\)/g, "")
    .replace(/[()«»"]/g, "")
    .replace(/^[—–]\s*/, "")
    .replace(/([.!?])\s*[—–,]\s*/g, "$1 ")
    .replace(/\s*(?:→|…|\s[—–]\s)\s*/g, ", ")
    .replace(/^[,\s]+|[,\s]+$/g, "")
    .replace(/,\s*([.!?])/g, "$1");

  return /[a-z]/i.test(spoken) ? spoken : null;
}
