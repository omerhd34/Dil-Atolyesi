import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory2: VocabularyCategory = {
  id: "2",
  title: "Nezaket ve Kısa Cevaplar",
  words: [
    {
      id: "2-1",
      en: "Thank",
      tr: "Teşekkür etmek",
      partOfSpeech: ["fiil"],
      meanings: [
        {
          partOfSpeech: "fiil",
          tr: "teşekkür etmek; (thank for) ... için teşekkür etmek",
        },
      ],
      examples: [
        {
          en: "I want to thank you for your help.",
          tr: "Yardımın için sana teşekkür etmek istiyorum.",
        },
      ],
    },
    {
      id: "2-2",
      en: "Congratulations",
      tr: "Tebrikler",
      partOfSpeech: ["ünlem", "isim"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "tebrikler, kutlarım, tebrik ederim" },
        { partOfSpeech: "isim", tr: "tebrik, kutlama" },
      ],
      examples: [
        {
          en: "Congratulations on your new job!",
          tr: "Yeni işin için tebrikler!",
        },
      ],
    },
    {
      id: "2-3",
      en: "Yeah",
      tr: "Evet",
      partOfSpeech: ["ünlem"],
      meanings: [{ partOfSpeech: "ünlem", tr: "evet, he, tabii" }],
      examples: [
        {
          en: "'Are you coming to the party?' 'Yeah, I'll be there.'",
          tr: "'Partiye geliyor musun?' 'Evet, orada olacağım.'",
        },
      ],
    },
    {
      id: "2-4",
      en: "All-right",
      tr: "İyi, tamam",
      partOfSpeech: ["sıfat", "zarf"],
      meanings: [
        {
          partOfSpeech: "sıfat",
          tr: "iyi, yolunda; fena değil, idare eder; uygun, sakıncasız",
        },
        { partOfSpeech: "zarf", tr: "iyi, sorunsuz; peki, tamam" },
      ],
      examples: [
        {
          en: "Is everything all right at home?",
          tr: "Evde her şey yolunda mı?",
        },
      ],
    },
    {
      id: "2-5",
      en: "Oh",
      tr: "Ah, oh",
      partOfSpeech: ["ünlem"],
      meanings: [
        {
          partOfSpeech: "ünlem",
          tr: "ah!, of!, oh!; (şaşkınlık) ya!, öyle mi?; (anlama) ha, anladım",
        },
      ],
      examples: [
        {
          en: "Oh, what a beautiful dress!",
          tr: "Ah, ne güzel bir elbise!",
        },
      ],
    },
    {
      id: "2-6",
      en: "Wow",
      tr: "Vay, vay be",
      partOfSpeech: ["ünlem", "fiil"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "vay!, vay be!, harika!" },
        { partOfSpeech: "fiil", tr: "hayran bırakmak, büyülemek" },
      ],
      examples: [
        {
          en: "Wow, the view from the top of the tower is amazing!",
          tr: "Vay be, kulenin tepesinden manzara muhteşem!",
        },
      ],
    },
  ],
};
