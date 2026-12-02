import { buildMcByLevel } from "@/data/games/content/shared";

export const writingBridgeByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "wb-a1-1",
      "**Dear Anna,**\n\nThank you for your email. ___\n\nBoşluğu tamamlayan doğru İngilizce cümle hangisi?",
      [
        "I can't wait to see you soon.",
        "The weather is sunny today.",
        "My brother is twelve.",
        "She works in a café.",
      ],
      0,
    ),
    mc(
      "wb-a1-2",
      "**My name is Leo. I am from Spain. ___**\n\nParagrafı tamamlayan doğru cümle hangisi?",
      [
        "I live in Madrid with my family.",
        "Yesterday we played football.",
        "Please close the window.",
        "The book is on the desk.",
      ],
      0,
    ),
  ],
  A2: (mc) => [
    mc(
      "wb-a2-1",
      "**We arrived at the hotel at midnight. The reception was closed, so ___**\n\nParagrafı tamamlayan doğru cümle hangisi?",
      [
        "we called the emergency number on the door.",
        "the sun was very hot.",
        "everyone speaks English here.",
        "I bought a new suitcase.",
      ],
      0,
    ),
  ],
  B1: (mc) => [
    mc(
      "wb-b1-1",
      "**Although the project faced several delays, the team stayed motivated because ___**\n\nParagrafı tamamlayan doğru cümle hangisi?",
      [
        "they trusted the final goal was worth the effort.",
        "the office is on the third floor.",
        "lunch starts at noon.",
        "phones must be silent.",
      ],
      0,
    ),
  ],
  B2: (mc) => [
    mc(
      "wb-b2-1",
      "**In your report, please summarize the main findings first; after that, ___**\n\nYönergeyi tamamlayan doğru ifade hangisi?",
      [
        "outline the limitations and suggest next steps.",
        "describe your favourite holiday.",
        "list every employee's birthday.",
        "repeat the introduction word for word.",
      ],
      0,
    ),
  ],
  C1: (mc) => [
    mc(
      "wb-c1-1",
      "**The policy revision aims to reduce ambiguity; consequently, departments should ___**\n\nCümleyi tamamlayan doğru ifade hangisi?",
      [
        "update their guidelines by the end of the quarter.",
        "ignore any previous communication.",
        "postpone all training indefinitely.",
        "delete archived documents.",
      ],
      0,
    ),
  ],
  C2: (mc) => [
    mc(
      "wb-c2-1",
      "**Rather than attributing the decline to a single factor, the analysis contends that ___**\n\nAkademik cümleyi tamamlayan doğru ifade hangisi?",
      [
        "several overlapping trends shaped the outcome.",
        "one manager made every decision alone.",
        "statistics are never useful.",
        "the data should not be published.",
      ],
      0,
    ),
  ],
});
