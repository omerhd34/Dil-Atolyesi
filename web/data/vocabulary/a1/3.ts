import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory3: VocabularyCategory = {
  id: "3",
  title: "Kip Fiilleri",
  wordClass: "verbs",
  words: [
    {
      id: "3-1",
      en: "can",
      tr: "-ebilmek (yetenek), -ebilir miyim/misin? (rica, teklif), -ebilmek (olasılık), izinli olmak, cannot / can't: -amamak",
      verbType: "Modal Verb",
      pronunciation: "ken",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "-ebilmek (yetenek)" },
        { partOfSpeech: "fiil", tr: "-ebilir miyim/misin? (rica, teklif)" },
        { partOfSpeech: "fiil", tr: "-ebilmek (olasılık)" },
        { partOfSpeech: "fiil", tr: "izinli olmak" },
        { partOfSpeech: "fiil", tr: "cannot / can't: -amamak" },
      ],
      examples: [
        {
          en: "I can swim, but I can't dive.",
          tr: "Yüzebiliyorum ama dalamıyorum.",
        },
        {
          en: "Can I help you with your bags?",
          tr: "Çantalarınıza yardım edebilir miyim?",
        },
        {
          en: "Can you close the window, please?",
          tr: "Pencereyi kapatabilir misin lütfen?",
        },
        {
          en: "You can park here after six o'clock.",
          tr: "Saat altıdan sonra buraya park edebilirsiniz.",
        },
        {
          en: "It can be very cold here in winter.",
          tr: "Burası kışın çok soğuk olabilir.",
        },
      ],
    },
    {
      id: "3-2",
      en: "will",
      tr: "-ecek/-acak (gelecek), -er misin? (rica), yapmaya razı olmak / yapabilmek",
      verbType: "Modal Verb",
      pronunciation: "wil",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "-ecek/-acak (gelecek)" },
        { partOfSpeech: "fiil", tr: "-er misin? (rica)" },
        { partOfSpeech: "fiil", tr: "yapmaya razı olmak / yapabilmek" },
      ],
      examples: [
        {
          en: "I will call you tomorrow.",
          tr: "Yarın seni arayacağım.",
        },
        {
          en: "Will you help me carry this box?",
          tr: "Bu kutuyu taşımama yardım eder misin?",
        },
        {
          en: "She won't tell me her secret.",
          tr: "Sırrını bana söylemiyor.",
        },
        {
          en: "If it rains, we'll stay at home.",
          tr: "Yağmur yağarsa evde kalırız.",
        },
        {
          en: "The car won't start.",
          tr: "Araba çalışmıyor.",
        },
      ],
    },
  ],
};
