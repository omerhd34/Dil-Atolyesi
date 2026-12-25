import type { TopicContent } from "@/data/grammar/types";

export const topicContent141: TopicContent = {
  topicId: "141",
  level: "B2",
  title: "İsimleştirme",
  titleEng: "Nominalisation",
  titleEx: "-tion, -ment, -ness, Verb To Noun",
  intro:
    "İsimleştirme, bir eylemi ya da özelliği isme dönüştürür: **\\decide – decision\\**, **\\develop – development\\**, **\\kind – kindness\\**. **\\-tion\\** ve **\\-ment\\** genellikle fiillere, **\\-ness\\** sıfatlara eklenir. **\\They decided quickly\\** yerine **\\Their quick decision\\** denince dikkat kişiden kavrama kayar ve cümlede yeni bilgiye yer açılır. Akademik metinlerin yoğun ve nesnel tonu büyük ölçüde buradan gelir.",
  testIntro:
    "Bu test, **İsimleştirme** konusunda öğrendiklerini ölçer. Test şu bölümlerden oluşur: **Çoktan Seçmeli** (2). Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "141-1",
        title: "İsimleştirme",
        titleEn: "Nominalisation",
        paragraphs: [
          "**İsimleştirme** **\\-tion\\**, **\\-ment\\**, **\\-ness\\**, **\\Verb To Noun\\** fiil köklerini isim yaparak cümleyi yoğunlaştırır.",
          "**\\-tion\\**, **\\-ment\\**, **\\-ness\\** yaygın eklerdir. **\\Verb To Noun\\** akademik özetlerde fiil sayısını düşürür.",
          "**\\Nominalisation\\** ve **\\Abstract Nouns\\** metni daha nesnel gösterir; özne–yüklem dengesini izle.",
          "Bir fiil cümlesini **\\Verb To Noun\\** ile isim ağırlıklı cümleye dönüştür.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\decide\\ → \\decision\\",
            tr: "karar vermek → karar",
            note: "-tion ile isimleştirme",
          },
          {
            en: "\\develop\\ → \\development\\",
            tr: "geliştirmek → gelişim",
            note: "-ment",
          },
          {
            en: "\\happy\\ → \\happiness\\",
            tr: "mutlu → mutluluk",
            note: "-ness",
          },
          {
            en: "\\inform\\ → \\information\\",
            tr: "bilgilendirmek → bilgi",
            note: "fiilden isim",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "141-mc-1",
      subtopicId: "141-1",
      type: "multiple_choice",
      prompt: '"decide → decision" ifadesinin Türkçesi hangisidir?',
      options: [
        "mutlu → mutluluk",
        "bilgilendirmek → bilgi",
        "geliştirmek → gelişim",
        "karar vermek → karar",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **karar vermek → karar**",
      speakText: "decide → decision",
    },
    {
      id: "141-mc-2",
      subtopicId: "141-1",
      type: "multiple_choice",
      prompt: '"develop → development" ifadesinin Türkçesi hangisidir?',
      options: [
        "geliştirmek → gelişim",
        "karar vermek → karar",
        "mutlu → mutluluk",
        "bilgilendirmek → bilgi",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **geliştirmek → gelişim**",
      speakText: "develop → development",
    },
  ],
  exercisesFillBlank: [],
  exercisesTrueFalse: [],
  exercisesMatching: [
    {
      id: "141-match-1",
      subtopicId: "141-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "develop → development",
          right: "geliştirmek → gelişim",
        },
        {
          left: "happy → happiness",
          right: "mutlu → mutluluk",
        },
        {
          left: "decide → decision",
          right: "karar vermek → karar",
        },
        {
          left: "inform → information",
          right: "bilgilendirmek → bilgi",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [],
  test: [
    {
      id: "test-141-mc-1",
      subtopicId: "141-1",
      type: "multiple_choice",
      prompt: '"inform → information" ifadesinin Türkçesi hangisidir?',
      options: [
        "bilgilendirmek → bilgi",
        "karar vermek → karar",
        "geliştirmek → gelişim",
        "mutlu → mutluluk",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **bilgilendirmek → bilgi**",
      speakText: "inform → information",
    },
    {
      id: "test-141-mc-2",
      subtopicId: "141-1",
      type: "multiple_choice",
      prompt: '"happy → happiness" ifadesinin Türkçesi hangisidir?',
      options: [
        "geliştirmek → gelişim",
        "mutlu → mutluluk",
        "karar vermek → karar",
        "bilgilendirmek → bilgi",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **mutlu → mutluluk**",
      speakText: "happy → happiness",
    },
  ],
};
