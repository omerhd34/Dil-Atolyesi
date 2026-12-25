import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory3: VocabularyCategory = {
  id: "3",
  title: "Kip Fiilleri",
  wordClass: "verbs",
  words: [
    {
      id: "3-1",
      en: "ought to",
      tr: "-meli/-malı (doğru olan), -mesi gerekir (beklenti)",
      verbType: "Modal Verb",
      pronunciation: "ootu",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "-meli/-malı (doğru olan)" },
        { partOfSpeech: "fiil", tr: "-mesi gerekir (beklenti)" },
      ],
      examples: [
        {
          en: "You ought to call your mother more often.",
          tr: "Annenizi daha sık **aramalısınız**.",
        },
        {
          en: "We ought to leave now or we'll be late.",
          tr: "Şimdi **çıkmalıyız**, yoksa geç kalacağız.",
        },
        {
          en: "He ought to apologize for what he said.",
          tr: "Söylediği şey için özür **dilemeli**.",
        },
        {
          en: "The train ought to arrive soon.",
          tr: "Trenin birazdan gelmesi gerekir.",
        },
        {
          en: "This medicine ought to help with the pain.",
          tr: "Bu ilacın ağrıya iyi gelmesi gerekir.",
        },
        {
          en: "Ömer ought to see a doctor about his back.",
          tr: "Ömer sırtı için bir doktora **görünmeli**.",
        },
      ],
    },
    {
      id: "3-2",
      en: "would",
      tr: "-erdi (koşul), -eceğini (aktarılan söz), -er misiniz? (rica, istek), -erdi (geçmişteki alışkanlık)",
      verbType: "Modal Verb",
      pronunciation: "wud",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "-erdi (koşul)" },
        { partOfSpeech: "fiil", tr: "-eceğini (aktarılan söz)" },
        { partOfSpeech: "fiil", tr: "-er misiniz? (rica, istek)" },
        { partOfSpeech: "fiil", tr: "-erdi (geçmişteki alışkanlık)" },
      ],
      examples: [
        {
          en: "If I had more time, I would learn Spanish.",
          tr: "Daha çok zamanım olsaydı İspanyolca **öğrenirdim**.",
        },
        {
          en: "Ömer said he would come at eight.",
          tr: "Ömer saat sekizde **geleceğini** söyledi.",
        },
        {
          en: "Would you like a cup of tea?",
          tr: "Bir fincan çay ister misiniz?",
        },
        {
          en: "Imagine you won the lottery — what would you do?",
          tr: "Piyangoyu kazandığını düşün, ne **yapardın**?",
        },
        {
          en: "When I was a child, we would visit my grandparents every summer.",
          tr: "Çocukken her yaz büyükannemleri **ziyaret ederdik**.",
        },
        {
          en: "Nisa said she would be here at six.",
          tr: "Nisa altıda burada **olacağını** söyledi.",
        },
      ],
    },
    {
      id: "3-3",
      en: "used to",
      tr: "eskiden ... -erdi, -mişti (geçmiş alışkanlık), (be used to) alışkın olmak",
      verbType: "Modal Verb",
      pronunciation: "yuust tu",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "eskiden ... -erdi, -mişti (geçmiş alışkanlık)" },
        { partOfSpeech: "fiil", tr: "(be used to) alışkın olmak" },
      ],
      examples: [
        {
          en: "I used to live in Ankara.",
          tr: "Eskiden Ankara'da yaşardım.",
        },
        {
          en: "Nisa used to play the piano.",
          tr: "Nisa eskiden piyano çalardı.",
        },
        {
          en: "Did you use to have long hair?",
          tr: "Eskiden uzun saçın var mıydı?",
        },
        {
          en: "We didn't use to watch TV.",
          tr: "Eskiden televizyon izlemezdik.",
        },
        {
          en: "I'm used to getting up early.",
          tr: "Erken kalkmaya alışkınım.",
        },
        {
          en: "Ömer used to live in this street.",
          tr: "Ömer eskiden bu sokakta otururdu.",
        },
      ],
    },
  ],
};
