import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory5: VocabularyCategory = {
  id: "5",
  title: "Sıra Sayıları",
  wordClass: "numbers",
  words: [
    {
      id: "5-1",
      en: "first",
      tr: "birinci, ilk (1.)",
      pronunciation: "först",
      partOfSpeech: ["sıra sayısı"],
      meanings: [
        { partOfSpeech: "sıra sayısı", tr: "birinci" },
        { partOfSpeech: "sıra sayısı", tr: "ilk" },
      ],
      examples: [
        {
          en: "She finished first in the race.",
          tr: "Yarışı birinci bitirdi.",
        },
        {
          en: "This is my first time in Istanbul.",
          tr: "İstanbul'a ilk kez geliyorum.",
        },
        {
          en: "We live on the first floor.",
          tr: "Birinci katta oturuyoruz.",
        },
        {
          en: "January is the first month of the year.",
          tr: "Ocak yılın ilk ayıdır.",
        },
        {
          en: "Who came first in the competition?",
          tr: "Yarışmada kim birinci oldu?",
        },
      ],
    },
    {
      id: "5-2",
      en: "second",
      tr: "ikinci (2.)",
      pronunciation: "sekınd",
      partOfSpeech: ["sıra sayısı"],
      meanings: [{ partOfSpeech: "sıra sayısı", tr: "ikinci" }],
      examples: [
        {
          en: "The meeting is on the second of June.",
          tr: "Toplantı haziranın ikinci günü.",
        },
        {
          en: "This is the second time I've watched this film.",
          tr: "Bu filmi ikinci kez izliyorum.",
        },
        {
          en: "The school celebrated its second anniversary.",
          tr: "Okul ikinci yıl dönümünü kutladı.",
        },
        {
          en: "He came second in the competition.",
          tr: "Yarışmada ikinci oldu.",
        },
        {
          en: "Today is my parents' second wedding anniversary.",
          tr: "Bugün annemle babamın ikinci evlilik yıl dönümü.",
        },
      ],
    },
    {
      id: "5-3",
      en: "third",
      tr: "üçüncü (3.)",
      pronunciation: "sörd",
      partOfSpeech: ["sıra sayısı"],
      meanings: [{ partOfSpeech: "sıra sayısı", tr: "üçüncü" }],
      examples: [
        {
          en: "This is the third time I've watched this film.",
          tr: "Bu filmi üçüncü kez izliyorum.",
        },
        {
          en: "The school celebrated its third anniversary.",
          tr: "Okul üçüncü yıl dönümünü kutladı.",
        },
        {
          en: "He came third in the competition.",
          tr: "Yarışmada üçüncü oldu.",
        },
        {
          en: "Today is my parents' third wedding anniversary.",
          tr: "Bugün annemle babamın üçüncü evlilik yıl dönümü.",
        },
        {
          en: "Our team is third in the league.",
          tr: "Takımımız ligde üçüncü sırada.",
        },
      ],
    },
  ],
};
