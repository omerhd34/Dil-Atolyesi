import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory1: VocabularyCategory = {
  id: "1",
  title: "Ünlemler ve Kalıp İfadeler",
  words: [
    {
      id: "1-1",
      en: "Ah",
      tr: "Ah, oh",
      partOfSpeech: ["ünlem"],
      meanings: [{ partOfSpeech: "ünlem", tr: "ah, aa, oh" }],
      examples: [
        {
          en: "Ah, there you are! I was looking for you.",
          tr: "Aa, buradasın! Seni arıyordum.",
        },
      ],
    },
    {
      id: "1-2",
      en: "Alright",
      tr: "İyi, tamam",
      partOfSpeech: ["sıfat", "zarf"],
      meanings: [
        {
          partOfSpeech: "sıfat",
          tr: "iyi, iyi durumda; fena değil, idare eder; uygun, kabul edilebilir",
        },
        { partOfSpeech: "zarf", tr: "peki, tamam; iyi, yolunda" },
      ],
      examples: [
        {
          en: "Are you alright? You look pale.",
          tr: "İyi misin? Solgun görünüyorsun.",
        },
      ],
    },
    {
      id: "1-3",
      en: "Hey",
      tr: "Hey",
      partOfSpeech: ["ünlem"],
      meanings: [{ partOfSpeech: "ünlem", tr: "hey, baksana; merhaba" }],
      examples: [
        {
          en: "Hey, did you see the results of the exam?",
          tr: "Hey, sınav sonuçlarını gördün mü?",
        },
      ],
    },
    {
      id: "1-4",
      en: "Ooh",
      tr: "Ooo",
      partOfSpeech: ["ünlem"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "ooo! (şaşkınlık, hayranlık); ah! (acı)" },
      ],
      examples: [
        {
          en: "Ooh, that cake looks absolutely delicious!",
          tr: "Ooo, o pasta çok lezzetli görünüyor!",
        },
      ],
    },
    {
      id: "1-5",
      en: "Come on",
      tr: "Haydi, hadi",
      partOfSpeech: ["öbek fiil"],
      meanings: [
        {
          partOfSpeech: "öbek fiil",
          tr: "Haydi!, Hadi! (ünlem); (ışık, makine) açılmak, yanmak; (hastalık) başlamak; ilerlemek, gelişmek",
        },
      ],
      examples: [
        {
          en: "Come on, we are late for school!",
          tr: "Hadi, okula geç kaldık!",
        },
      ],
    },
    {
      id: "1-6",
      en: "Sir",
      tr: "Efendim, beyefendi",
      partOfSpeech: ["isim"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "efendim, beyefendi; Sir (şövalye unvanı)",
        },
      ],
      examples: [
        {
          en: "Excuse me, sir, could you show me your ticket?",
          tr: "Affedersiniz efendim, biletinizi gösterebilir misiniz?",
        },
      ],
    },
    {
      id: "1-7",
      en: "Ms.",
      tr: "Bayan, Hanım",
      partOfSpeech: ["isim"],
      meanings: [
        {
          partOfSpeech: "isim",
          tr: "Bayan, Hanım (medeni hâli belirtmeyen unvan)",
        },
      ],
      examples: [
        {
          en: "Ms. Yılmaz is our new manager.",
          tr: "Bayan Yılmaz yeni müdürümüz.",
        },
      ],
    },
    {
      id: "1-8",
      en: "Excuse",
      tr: "Mazeret, affetmek",
      partOfSpeech: ["isim", "fiil", "kalıp"],
      meanings: [
        { partOfSpeech: "isim", tr: "bahane, mazeret; özür" },
        {
          partOfSpeech: "fiil",
          tr: "affetmek, mazur görmek; (excuse from) muaf tutmak; haklı göstermek",
        },
        { partOfSpeech: "kalıp", tr: "(excuse me) affedersiniz, pardon" },
      ],
      examples: [
        {
          en: "He always has an excuse for being late.",
          tr: "Geç kalmak için hep bir bahanesi var.",
        },
      ],
    },
    {
      id: "1-9",
      en: "Apologize",
      tr: "Özür dilemek",
      partOfSpeech: ["fiil"],
      meanings: [{ partOfSpeech: "fiil", tr: "özür dilemek, af dilemek" }],
      examples: [
        {
          en: "I want to apologize for being late.",
          tr: "Geç kaldığım için özür dilemek istiyorum.",
        },
      ],
    },
  ],
};
