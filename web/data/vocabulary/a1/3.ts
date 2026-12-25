import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory3: VocabularyCategory = {
  id: "3",
  title: "Kip Fiilleri",
  wordClass: "verbs",
  words: [
    {
      id: "3-1",
      en: "can",
      tr: "-ebilmek (yetenek, olasılık), -ebilir miyim/misin? (rica, teklif), izinli olmak",
      verbType: "Modal Verb",
      pronunciation: "ken",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "-ebilmek (yetenek, olasılık)" },
        { partOfSpeech: "fiil", tr: "-ebilir miyim/misin? (rica, teklif)" },
        { partOfSpeech: "fiil", tr: "izinli olmak" },
      ],
      examples: [
        {
          en: "I can swim, but I cannot dive.",
          tr: "**Yüzebilirim** ama dalamam.",
        },
        {
          en: "Can I help you with your bags?",
          tr: "Çantalarınıza yardım edebilir miyim?",
        },
        {
          en: "Can't you hear the music?",
          tr: "Müziği **duyamıyor** musun?",
        },
        {
          en: "You can't park here after six o'clock.",
          tr: "Saat altıdan sonra buraya park **edemezsin**.",
        },
        {
          en: "It can be very cold here in winter.",
          tr: "Burası kışın çok soğuk **olabilir**.",
        },
        {
          en: "Nisa can speak three languages.",
          tr: "Nisa üç dil **konuşabilir**.",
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
          tr: "Yarın seni **arayacağım**.",
        },
        {
          en: "Will you help me carry this box?",
          tr: "Bu kutuyu taşımama yardım eder misin?",
        },
        {
          en: "Nisa won't tell me her secret.",
          tr: "Nisa sırrını bana **söylemiyor**.",
        },
        {
          en: "If it rains, we'll stay at home.",
          tr: "Yağmur yağarsa evde **kalırız**.",
        },
        {
          en: "The car won't start.",
          tr: "Araba **çalışmıyor**.",
        },
        {
          en: "Ömer will call you tomorrow.",
          tr: "Ömer seni yarın **arayacak**.",
        },
      ],
    },
    {
      id: "3-3",
      en: "have to",
      tr: "zorunda olmak, -mek gerekmek, (don't have to) gerek olmamak",
      verbType: "Modal Verb",
      pronunciation: "hev tu",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "zorunda olmak" },
        { partOfSpeech: "fiil", tr: "-mek gerekmek" },
        { partOfSpeech: "fiil", tr: "(don't have to) gerek olmamak" },
      ],
      examples: [
        {
          en: "I have to go now.",
          tr: "Şimdi gitmem gerekiyor.",
        },
        {
          en: "Nisa has to work on Saturday.",
          tr: "Nisa cumartesi çalışmak zorunda.",
        },
        {
          en: "Do we have to wear a uniform?",
          tr: "Üniforma giymek zorunda mıyız?",
        },
        {
          en: "You don't have to come.",
          tr: "Gelmek zorunda değilsin.",
        },
        {
          en: "Ömer has to get up early.",
          tr: "Ömer erken kalkmak zorunda.",
        },
        {
          en: "Nisa has to finish her homework.",
          tr: "Nisa ödevini bitirmek zorunda.",
        },
      ],
    },
  ],
};
