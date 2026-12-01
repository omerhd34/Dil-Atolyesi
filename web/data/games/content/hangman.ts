import type { GameHangmanRound } from "@/data/games/types";
import { fillGameLevels } from "@/data/games/content/shared";

export const hangmanByLevel = fillGameLevels<GameHangmanRound>({
  A1: [
    {
      id: "hm-a1-1",
      answer: "apple",
      hint: "Kırmızı veya yeşil bir meyve.",
    },
    {
      id: "hm-a1-2",
      answer: "family",
      hint: "Anne, baba, kardeşler...",
    },
    {
      id: "hm-a1-3",
      answer: "school",
      hint: "Çocukların ders gördüğü yer.",
    },
    {
      id: "hm-a1-4",
      answer: "weather",
      hint: "Güneşli, yağmurlu, karlı...",
    },
  ],
  A2: [
    { id: "hm-a2-1", answer: "holiday", hint: "Tatil." },
    {
      id: "hm-a2-2",
      answer: "journey",
      hint: "Seyahat, yolculuk.",
    },
    { id: "hm-a2-3", answer: "disease", hint: "Hastalık." },
  ],
  B1: [
    {
      id: "hm-b1-1",
      answer: "achievement",
      hint: "Başarı, kazanım.",
    },
    { id: "hm-b1-2", answer: "competition", hint: "Yarışma." },
  ],
  B2: [
    {
      id: "hm-b2-1",
      answer: "phenomenon",
      hint: "Olgu, fenomen.",
    },
    {
      id: "hm-b2-2",
      answer: "hypothesis",
      hint: "Hipotez, varsayım.",
    },
  ],
  C1: [
    {
      id: "hm-c1-1",
      answer: "ambiguity",
      hint: "Belirsizlik, çok anlamlılık.",
    },
  ],
  C2: [
    {
      id: "hm-c2-1",
      answer: "idiosyncrasy",
      hint: "Kendine özgü alışkanlık veya özellik.",
    },
  ],
});
