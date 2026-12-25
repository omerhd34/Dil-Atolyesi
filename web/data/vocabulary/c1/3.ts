import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory3: VocabularyCategory = {
  id: "3",
  title: "Zamirler",
  wordClass: "pronouns",
  words: [
    {
      id: "3-1",
      en: "oneself",
      tr: "kişinin kendisi, kendi",
      pronunciation: "wanself",
      partOfSpeech: ["dönüşlü zamir"],
      meanings: [
        { partOfSpeech: "dönüşlü zamir", tr: "kişinin kendisi, kendi" },
      ],
      examples: [
        {
          en: "It's important to look after oneself.",
          tr: "İnsanın kendine bakması önemlidir.",
        },
        {
          en: "One should be honest with oneself.",
          tr: "İnsan kendine karşı dürüst olmalı.",
        },
        {
          en: "Living by oneself can be lonely.",
          tr: "**Tek başına** yaşamak yalnızlık verebilir.",
        },
        {
          en: "It's hard to laugh at oneself.",
          tr: "İnsanın kendine gülmesi zordur.",
        },
        {
          en: "Teaching oneself a language takes time.",
          tr: "Bir dili kendi kendine öğrenmek zaman alır.",
        },
        {
          en: "It is important to be honest with oneself.",
          tr: "İnsanın kendine karşı dürüst olması önemlidir.",
        },
      ],
    },
    {
      id: "3-2",
      en: "such",
      tr: "öyle biri/bir şey",
      pronunciation: "saç",
      partOfSpeech: ["belgisiz zamir"],
      meanings: [{ partOfSpeech: "belgisiz zamir", tr: "öyle biri/bir şey" }],
      examples: [
        {
          en: "Ömer's a child, and should be treated as such.",
          tr: "Ömer bir çocuk ve öyle davranılmalı.",
        },
        {
          en: "Such is life.",
          tr: "Hayat **böyle**.",
        },
        {
          en: "She's a great teacher, and is respected as such.",
          tr: "Harika bir öğretmen ve **bu şekilde** saygı görüyor.",
        },
        {
          en: "The rules are such that nobody can change them.",
          tr: "Kurallar öyle ki kimse değiştiremez.",
        },
        {
          en: "Ömer's not a real doctor as such.",
          tr: "Ömer **tam anlamıyla** gerçek bir doktor değil.",
        },
        {
          en: "If such is the case, Nisa will wait.",
          tr: "Durum öyleyse Nisa bekleyecek.",
        },
      ],
    },
  ],
};
