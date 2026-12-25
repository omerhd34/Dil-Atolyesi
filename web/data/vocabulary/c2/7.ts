import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory7: VocabularyCategory = {
  id: "7",
  title: "Edatlar",
  wordClass: "prepositions",
  words: [
    {
      id: "7-1",
      en: "vis-a-vis",
      tr: "-e göre, ile ilgili olarak, karşısında, kıyasla",
      pronunciation: "viiz aa vii",
      partOfSpeech: ["edat"],
      meanings: [
        { partOfSpeech: "edat", tr: "-e göre, ile ilgili olarak" },
        { partOfSpeech: "edat", tr: "karşısında, kıyasla" },
      ],
      examples: [
        {
          en: "What is our position vis-a-vis the new law?",
          tr: "Yeni yasa karşısındaki tutumumuz ne?",
        },
        {
          en: "The dollar fell vis-a-vis the euro.",
          tr: "Dolar avroya **karşı** düştü.",
        },
        {
          en: "Nisa discussed the plan vis-a-vis the budget.",
          tr: "Nisa planı bütçe **açısından** tartıştı.",
        },
        {
          en: "Women's pay is low vis-a-vis men's.",
          tr: "Kadınların maaşı erkeklerinkine kıyasla düşük.",
        },
        {
          en: "He was asked about his views vis-a-vis Europe.",
          tr: "Avrupa'ya **ilişkin** görüşleri soruldu.",
        },
        {
          en: "Nisa wrote a report on wages in Turkey vis-a-vis those in Germany.",
          tr: "Nisa, Almanya'dakilerle kıyasla Türkiye'deki ücretler üzerine bir rapor yazdı.",
        },
      ],
    },
  ],
};
