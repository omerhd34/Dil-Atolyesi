import type { TopicContent } from "@/data/grammar/types";

export const topicContent163: TopicContent = {
  topicId: "163",
  level: "C1",
  title: "İleri Fiil Tamamlama Yapıları",
  titleEng: "Advanced Verb Complementation",
  titleEx: "Verb Complementation, Patterns",
  intro:
    "Her fiil, cümlenin geri kalanını biçimlendiren bir kalıp taşır. **\\Prevent\\** **\\from\\** + **\\-ing\\**, **\\enable\\** kişi + **\\to\\**, **\\insist\\** **\\on\\** ya da **\\that\\** ister: **\\The noise prevented me from sleeping.\\** Anlamı yakın fiiller bile farklı davranır: **\\suggest doing\\** denir, **\\propose\\** ise hem **\\doing\\** hem **\\to do\\** alabilir. Doğru tamamlama, kelimeyi bilmek kadar onun çevresini de bilmeyi gerektirir.",
  testIntro:
    "Bu test, **İleri Fiil Tamamlama Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "163-1",
        title: "İleri Fiil Tamamlama Yapıları",
        titleEn: "Advanced Verb Complementation",
        paragraphs: [
          "**İleri Fiil Tamamlama Yapıları** **\\Verb Complementation\\**, **\\Patterns\\** fiilden sonra hangi tamamlayıcının geleceğini belirler.",
          "**\\For Her To Leave\\** / **\\Infinitive Clause\\** özne farkı olan infinitive öbekleri kurar.",
          "**\\Having Done\\** / **\\To Have Done\\** perfect gerund ve infinitive geçmişi öne çeker.",
          "**\\Verb Complementation\\** sözlük notlarıyla öğrenilir; **\\Patterns\\** listene her fiili kaydet.",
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
            en: "\\Verb complementation\\ depends on meaning, not translation.",
            tr: "Fiil tamamlaması çeviriden değil anlamdan belirlenir.",
            note: "Verb Complementation",
          },
          {
            en: "Some verbs allow only gerund complementation.",
            tr: "Bazı fiiller yalnızca gerund tamamlaması kabul eder.",
            note: "Verb Complementation",
          },
          {
            en: "This verb pattern takes a gerund, not an infinitive.",
            tr: "Bu fiil kalıbı infinitive değil gerund alır.",
            note: "Patterns",
          },
          {
            en: "Memorise common \\patterns\\ to avoid careless mistakes.",
            tr: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
            note: "Patterns",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "163-mc-1",
      subtopicId: "163-1",
      type: "multiple_choice",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiil tamamlaması çeviriden değil anlamdan belirlenir.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Bazı fiiller yalnızca gerund tamamlaması kabul eder.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.**",
      speakText: "Memorise common patterns to avoid careless mistakes.",
    },
    {
      id: "163-mc-2",
      subtopicId: "163-1",
      type: "multiple_choice",
      prompt:
        '"This verb pattern takes a gerund, not an infinitive." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Fiil tamamlaması çeviriden değil anlamdan belirlenir.",
        "Bazı fiiller yalnızca gerund tamamlaması kabul eder.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bu fiil kalıbı infinitive değil gerund alır.**",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "163-mc-3",
      subtopicId: "163-1",
      type: "multiple_choice",
      prompt:
        '"Verb complementation depends on meaning, not translation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Bazı fiiller yalnızca gerund tamamlaması kabul eder.",
        "Fiil tamamlaması çeviriden değil anlamdan belirlenir.",
        "Bu fiil kalıbı infinitive değil gerund alır.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Fiil tamamlaması çeviriden değil anlamdan belirlenir.**",
      speakText: "Verb complementation depends on meaning, not translation.",
    },
    {
      id: "163-mc-4",
      subtopicId: "163-1",
      type: "multiple_choice",
      prompt:
        '"Some verbs allow only gerund complementation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu fiil kalıbı infinitive değil gerund alır.",
        "Bazı fiiller yalnızca gerund tamamlaması kabul eder.",
        "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        "Fiil tamamlaması çeviriden değil anlamdan belirlenir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Bazı fiiller yalnızca gerund tamamlaması kabul eder.**",
      speakText: "Some verbs allow only gerund complementation.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "163-fb-1",
      subtopicId: "163-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ depends on meaning, not translation.** ("Fiil tamamlaması çeviriden değil anlamdan belirlenir.")',
      answer: "Verb complementation",
      acceptedAnswers: ["Verb complementation"],
      explanation:
        "Doğru cevap **Verb complementation**: Verb complementation depends on meaning, not translation. (Verb Complementation)",
      speakText: "Verb complementation depends on meaning, not translation.",
    },
    {
      id: "163-fb-2",
      subtopicId: "163-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Memorise common _____ to avoid careless mistakes.** ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.")',
      answer: "patterns",
      acceptedAnswers: ["patterns"],
      explanation:
        "Doğru cevap **patterns**: Memorise common patterns to avoid careless mistakes. (Patterns)",
      speakText: "Memorise common patterns to avoid careless mistakes.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "163-tf-1",
      subtopicId: "163-1",
      type: "true_false",
      prompt:
        '"Memorise common patterns to avoid careless mistakes." cümlesi ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Memorise common patterns to avoid careless mistakes.** (Patterns)",
      speakText: "Memorise common patterns to avoid careless mistakes.",
    },
    {
      id: "163-tf-2",
      subtopicId: "163-1",
      type: "true_false",
      prompt:
        '"Verb complementation depends on meaning, not translation." cümlesi ("Fiil tamamlaması çeviriden değil anlamdan belirlenir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Verb complementation depends on meaning, not translation.** (Verb Complementation)",
      speakText: "Verb complementation depends on meaning, not translation.",
    },
    {
      id: "163-tf-3",
      subtopicId: "163-1",
      type: "true_false",
      prompt:
        '"This verb pattern take a gerund, not an infinitive." cümlesi ("Bu fiil kalıbı infinitive değil gerund alır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **take** yerine **takes** gelmeli: This verb pattern takes a gerund, not an infinitive.",
    },
  ],
  exercisesMatching: [
    {
      id: "163-match-1",
      subtopicId: "163-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This verb pattern takes a gerund, not an infinitive.",
          right: "Bu fiil kalıbı infinitive değil gerund alır.",
        },
        {
          left: "Some verbs allow only gerund complementation.",
          right: "Bazı fiiller yalnızca gerund tamamlaması kabul eder.",
        },
        {
          left: "Verb complementation depends on meaning, not translation.",
          right: "Fiil tamamlaması çeviriden değil anlamdan belirlenir.",
        },
        {
          left: "Memorise common patterns to avoid careless mistakes.",
          right: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "163-cw-1",
      subtopicId: "163-1",
      type: "crossword",
      rows: 3,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Some verbs _____ only gerund complementation. ("Bazı fiiller yalnızca gerund tamamlaması kabul eder.")',
          answer: "ALLOW",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Memorise common _____ to avoid careless mistakes. ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.")',
          answer: "PATTERNS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'This verb pattern _____ (take) a gerund, not an infinitive. ("Bu fiil kalıbı infinitive değil gerund alır.")',
          answer: "TAKES",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "163-listen-1",
      subtopicId: "163-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
      answer: "This verb pattern takes a gerund, not an infinitive.",
      acceptedAnswers: [
        "This verb pattern takes a gerund, not an infinitive.",
        "This verb pattern takes a gerund not an infinitive.",
        "This verb pattern takes a gerund, not an infinitive",
      ],
      explanation:
        'Duyulan cümle: **This verb pattern takes a gerund, not an infinitive.** ("Bu fiil kalıbı infinitive değil gerund alır.")',
    },
    {
      id: "163-listen-2",
      subtopicId: "163-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Some verbs allow only gerund complementation.",
      answer: "Some verbs allow only gerund complementation.",
      acceptedAnswers: [
        "Some verbs allow only gerund complementation.",
        "Some verbs allow only gerund complementation",
      ],
      explanation:
        'Duyulan cümle: **Some verbs allow only gerund complementation.** ("Bazı fiiller yalnızca gerund tamamlaması kabul eder.")',
    },
  ],
  test: [
    {
      id: "test-163-mc-1",
      subtopicId: "163-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **This verb pattern _____ a gerund, not an infinitive.** ("Bu fiil kalıbı infinitive değil gerund alır.")',
      options: ["is take", "take", "taking", "takes"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **takes**: This verb pattern takes a gerund, not an infinitive. (Patterns)",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "test-163-mc-2",
      subtopicId: "163-1",
      type: "multiple_choice",
      prompt:
        '"Bu fiil kalıbı infinitive değil gerund alır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This verb pattern taking a gerund, not an infinitive.",
        "This verb pattern take a gerund, not an infinitive.",
        "This verb pattern takes a gerund, not an infinitive.",
        "Some verbs allow only gerund complementation.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **This verb pattern takes a gerund, not an infinitive.** (Patterns)",
    },
    {
      id: "test-163-fb-1",
      subtopicId: "163-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Some verbs _____ only gerund complementation.** ("Bazı fiiller yalnızca gerund tamamlaması kabul eder.")',
      answer: "allow",
      acceptedAnswers: ["allow"],
      explanation:
        "Doğru cevap **allow**: Some verbs allow only gerund complementation. (Verb Complementation)",
      speakText: "Some verbs allow only gerund complementation.",
    },
    {
      id: "test-163-fb-2",
      subtopicId: "163-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **This verb pattern _____ (take) a gerund, not an infinitive.** ("Bu fiil kalıbı infinitive değil gerund alır.")',
      answer: "takes",
      acceptedAnswers: ["takes"],
      explanation:
        "Doğru cevap **takes**: This verb pattern takes a gerund, not an infinitive. (Patterns)",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "test-163-tf-1",
      subtopicId: "163-1",
      type: "true_false",
      prompt:
        '"Some verbs allow only gerund complementation." cümlesi ("Bazı fiiller yalnızca gerund tamamlaması kabul eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Some verbs allow only gerund complementation.** (Verb Complementation)",
      speakText: "Some verbs allow only gerund complementation.",
    },
    {
      id: "test-163-tf-2",
      subtopicId: "163-1",
      type: "true_false",
      prompt:
        '"This verb pattern takes a gerund, not an infinitive." cümlesi ("Bu fiil kalıbı infinitive değil gerund alır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **This verb pattern takes a gerund, not an infinitive.** (Patterns)",
      speakText: "This verb pattern takes a gerund, not an infinitive.",
    },
    {
      id: "test-163-listen-1",
      subtopicId: "163-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Verb complementation depends on meaning, not translation.",
      answer: "Verb complementation depends on meaning, not translation.",
      acceptedAnswers: [
        "Verb complementation depends on meaning, not translation.",
        "Verb complementation depends on meaning not translation.",
        "Verb complementation depends on meaning, not translation",
      ],
      explanation:
        'Duyulan cümle: **Verb complementation depends on meaning, not translation.** ("Fiil tamamlaması çeviriden değil anlamdan belirlenir.")',
    },
    {
      id: "test-163-listen-2",
      subtopicId: "163-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Memorise common patterns to avoid careless mistakes.",
      answer: "Memorise common patterns to avoid careless mistakes.",
      acceptedAnswers: [
        "Memorise common patterns to avoid careless mistakes.",
        "Memorise common patterns to avoid careless mistakes",
      ],
      explanation:
        'Duyulan cümle: **Memorise common patterns to avoid careless mistakes.** ("Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.")',
    },
  ],
};
