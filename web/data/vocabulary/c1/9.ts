import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory9: VocabularyCategory = {
  id: "9",
  title: "Bağlaçlar",
  wordClass: "conjunctions",
  words: [
    {
      id: "9-1",
      en: "whilst",
      tr: "iken, -dığı sırada, oysa, -e karşın",
      pronunciation: "waylst",
      partOfSpeech: ["yan cümle bağlacı"],
      meanings: [
        { partOfSpeech: "yan cümle bağlacı", tr: "iken, -dığı sırada" },
        { partOfSpeech: "yan cümle bağlacı", tr: "oysa, -e karşın" },
      ],
      examples: [
        {
          en: "She read a book whilst waiting for the bus.",
          tr: "Otobüsü **beklerken** kitap okudu.",
        },
        {
          en: "Whilst I understand your point, I disagree.",
          tr: "Ne demek istediğini **anlasam** da katılmıyorum.",
        },
        {
          en: "He cooked dinner whilst she cleaned.",
          tr: "Kadın temizlik **yaparken** adam akşam yemeğini pişirdi.",
        },
        {
          en: "Some people like summer, whilst others prefer winter.",
          tr: "Bazı insanlar yazı sever, oysa diğerleri kışı tercih eder.",
        },
        {
          en: "Don't use your phone whilst driving.",
          tr: "Araba **kullanırken** telefonunu kullanma.",
        },
        {
          en: "Ömer read the paper whilst Nisa made the tea.",
          tr: "Nisa çay yaparken Ömer gazete okudu.",
        },
      ],
    },
  ],
};
