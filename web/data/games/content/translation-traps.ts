import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { buildMcByLevel } from "@/data/games/content/shared";

export const translationTrapsByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "tt-a1-1",
      "aslında, gerçekten — doğru İngilizce?",
      ["actually", "currently", "eventually", "literally"],
      0,
      {
        explanation: "Actually ≠ şu anda; currently zaman için kullanılır.",
        speakText: "actually",
      },
    ),
    mc(
      "tt-a1-2",
      "şu anda — doğru İngilizce?",
      ["currently", "actually", "especially", "exactly"],
      0,
      { speakText: "currently" },
    ),
  ],
  A2: (mc) => [
    mc(
      "tt-a2-1",
      "mantıklı, akıllıca — doğru İngilizce?",
      ["sensible", "sensitive", "sensual", "sentimental"],
      0,
      { explanation: "Sensitive = hassas.", speakText: "sensible" },
    ),
    mc(
      "tt-a2-2",
      "özellikle — doğru İngilizce?",
      ["especially", "specially", "especial", "special"],
      0,
      { speakText: "especially" },
    ),
    mc(
      "tt-a2-3",
      "ilaç — doğru İngilizce?",
      ["medicine", "drug", "medication", "treatment"],
      0,
      {
        explanation: "Drug şüpheli anlamda da kullanılabilir; bağlama dikkat.",
        speakText: "medicine",
      },
    ),
  ],
  B1: (mc) => [
    mc(
      "tt-b1-1",
      "anlayışlı — doğru İngilizce?",
      ["sympathetic", "sympathetic-looking", "nice", "likeable"],
      0,
      { explanation: "Sympathetic ≠ sempatik.", speakText: "sympathetic" },
    ),
    mc(
      "tt-b1-2",
      "başvuru, müracaat — doğru İngilizce?",
      ["application", "appliance", "applicant", "appliance store"],
      0,
      { speakText: "application" },
    ),
  ],
  B2: (mc) => [
    mc(
      "tt-b2-1",
      "etkinlik, olay — doğru İngilizce?",
      ["event", "eventually", "ever", "every"],
      0,
      { speakText: "event" },
    ),
  ],
  C1: (mc) => [
    mc(
      "tt-c1-1",
      "bilgi — doğru İngilizce?",
      ["information", "informations", "intelligence only", "advice"],
      0,
      {
        explanation: "Information sayılamayan isimdir.",
        speakText: "information",
      },
    ),
  ],
  C2: (mc) => [
    mc(
      "tt-c2-1",
      "kullanmak (faydalanmak) — doğru fiil?",
      ["use", "utilize", "used to", "useful"],
      0,
      { speakText: "use" },
    ),
  ],
});
