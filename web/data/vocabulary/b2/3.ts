import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory3: VocabularyCategory = {
  id: "3",
  title: "Kip Fiilleri",
  wordClass: "verbs",
  words: [
    {
      id: "3-1",
      en: "shall",
      tr: "-eyim mi? / -elim mi? (teklif, öneri), -ecek/-acak (resmi dil, gelecek), -ecektir (kurallarda zorunluluk)",
      verbType: "Modal Verb",
      pronunciation: "şel",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "-eyim mi? / -elim mi? (teklif, öneri)" },
        { partOfSpeech: "fiil", tr: "-ecek/-acak (resmi dil, gelecek)" },
        { partOfSpeech: "fiil", tr: "-ecektir (kurallarda zorunluluk)" },
      ],
      examples: [
        {
          en: "Shall I open the window?",
          tr: "Pencereyi **açayım** mı?",
        },
        {
          en: "Shall we go for a walk after dinner?",
          tr: "Akşam yemeğinden sonra yürüyüşe **çıkalım** mı?",
        },
        {
          en: "What shall we do this weekend?",
          tr: "Bu hafta sonu ne **yapalım**?",
        },
        {
          en: "We shall never forget your kindness.",
          tr: "İyiliğinizi asla **unutmayacağız**.",
        },
        {
          en: "The tenant shall pay the rent on the first day of each month.",
          tr: "Kiracı kirayı her ayın ilk günü **ödeyecektir**.",
        },
        {
          en: "Shall we invite Nisa to dinner?",
          tr: "Nisa'yı yemeğe davet edelim mi?",
        },
      ],
    },
  ],
};
