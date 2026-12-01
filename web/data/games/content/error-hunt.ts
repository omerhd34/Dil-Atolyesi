import type { GameErrorHuntRound } from "@/data/games/types";
import { fillGameLevels } from "@/data/games/content/shared";

export const errorHuntByLevel = fillGameLevels<GameErrorHuntRound>({
  A1: [
    {
      id: "eh-a1-1",
      tokens: ["She", "go", "to", "school", "every", "day"],
      errorTokenIndex: 1,
      correction: "goes",
      hint: "Üçüncü tekil öznede fiile -s eklenir.",
    },
    {
      id: "eh-a1-2",
      tokens: ["They", "is", "happy"],
      errorTokenIndex: 1,
      correction: "are",
      hint: "They ile are kullanılır.",
    },
    {
      id: "eh-a1-3",
      tokens: ["He", "don't", "like", "tea"],
      errorTokenIndex: 1,
      correction: "doesn't",
      hint: "He/she/it ile doesn't.",
    },
  ],
  A2: [
    {
      id: "eh-a2-1",
      tokens: ["I", "have", "went", "to", "London"],
      errorTokenIndex: 2,
      correction: "gone",
      hint: "Have + past participle.",
    },
    {
      id: "eh-a2-2",
      tokens: ["She", "was", "cook", "dinner", "at", "8"],
      errorTokenIndex: 2,
      correction: "cooking",
      hint: "Was/were + -ing.",
    },
  ],
  B1: [
    {
      id: "eh-b1-1",
      tokens: ["If", "I", "will", "have", "time", "I", "will", "come"],
      errorTokenIndex: 2,
      correction: "have",
      hint: "If cümleciğinde will genelde kullanılmaz.",
    },
  ],
  B2: [
    {
      id: "eh-b2-1",
      tokens: ["Not", "only", "he", "arrived", "late"],
      errorTokenIndex: 2,
      correction: "did",
      hint: "Not only ile devrik yapı: did he arrive.",
    },
  ],
  C1: [
    {
      id: "eh-c1-1",
      tokens: ["The", "number", "of", "students", "have", "increased"],
      errorTokenIndex: 4,
      correction: "has",
      hint: "The number of + tekil fiil.",
    },
  ],
  C2: [
    {
      id: "eh-c2-1",
      tokens: [
        "Neither",
        "the",
        "manager",
        "nor",
        "the",
        "employees",
        "was",
        "informed",
      ],
      errorTokenIndex: 6,
      correction: "were",
      hint: "Neither...nor → en yakın özneye uyum (employees → were).",
    },
  ],
});
