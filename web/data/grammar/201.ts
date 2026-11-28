import type { TopicContent } from "@/data/grammar/types";

export const topicContent201: TopicContent = {
  topicId: "201",
  level: "C2",
  title: "İleri Dil Düzeyi ve Üslup",
  titleEng: "Advanced Register and Style",
  titleEx: "Register, Style, Formal, Informal",
  intro:
    "Bu bölümde **İleri Dil Düzeyi ve Üslup** konusunda **\\Register\\**, **\\Style\\**, **\\Formal\\** ve **\\Informal\\** yapılarını kullanarak bağlama göre anlam ve üslup seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "201-1",
        title: "İleri Dil Düzeyi ve Üslup",
        titleEn: "Advanced Register and Style",
        paragraphs: [
          "**İleri Dil Düzeyi ve Üslup** ****\\Register\\**, **\\Style\\**, **\\Formal\\**, **\\Informal\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Register\\**, birinde **\\Informal\\** farkını hissettir.",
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
            en: "Choose \\register\\ that matches your audience.",
            tr: "Kitlenle uyumlu register seç.",
            note: "Register",
          },
          {
            en: "Legal \\register\\ avoids casual idioms.",
            tr: "Hukuk register'ı gündelik deyimlerden kaçınır.",
            note: "Register",
          },
          {
            en: "\\Style\\ is choice, not accident.",
            tr: "Üslup kaza değil seçimdir.",
            note: "Style",
          },
          {
            en: "Match \\style\\ to genre and audience.",
            tr: "Üslubu tür ve kitleye uydur.",
            note: "Style",
          },
          {
            en: "\\Formal\\ emails avoid contractions.",
            tr: "Resmî e-postalar kısaltmalardan kaçınır.",
            note: "Formal",
          },
          {
            en: "\\Formal\\ style uses complete clauses.",
            tr: "Resmî üslup tam cümlecikler kullanır.",
            note: "Formal",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "201-ex-201-1-1",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt: '"İleri Dil Düzeyi ve Üslup" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Dil Düzeyi ve Üslup",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "İleri Dil Düzeyi ve Üslup" başlığı altındadır.',
    },
    {
      id: "201-ex-201-1-2",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Dil Düzeyi ve Üslup" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "201-tf-201-1-1",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"İleri Dil Düzeyi ve Üslup" başlığı "İleri Dil Düzeyi ve Üslup" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Dil Düzeyi ve Üslup" konusu altında işlenir.',
    },
    {
      id: "201-fb-201-1-1",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt: '"İleri Dil Düzeyi ve Üslup" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "201-match-1",
      subtopicId: "201-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Register and Style",
          right: "İleri Dil Düzeyi ve Üslup",
        },
        {
          left: "C2 level",
          right: "C2 seviyesi",
        },
        {
          left: "Practice",
          right: "Alıştırma",
        },
        {
          left: "Example",
          right: "Örnek",
        },
        {
          left: "Lesson",
          right: "Konu anlatımı",
        },
        {
          left: "Quiz",
          right: "Quiz",
        },
      ],
    },
    {
      id: "201-cw-1",
      subtopicId: "201-1",
      type: "crossword",
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: "3 sayısı İngilizcede",
          answer: "THREE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "down",
          text: "10 sayısı İngilizcede",
          answer: "TEN",
          row: 0,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: "9 sayısı İngilizcede",
          answer: "NINE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "201-listen-01",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Register",
      answer: "Register",
      acceptedAnswers: ["Register", "register"],
    },
  ],
  quiz: [
    {
      id: "quiz-201-201-1-1",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt: '"İleri Dil Düzeyi ve Üslup" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "İleri Dil Düzeyi ve Üslup",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "İleri Dil Düzeyi ve Üslup" başlığı altındadır.',
    },
    {
      id: "quiz-201-201-1-2",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Dil Düzeyi ve Üslup" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-201-201-1-3",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt: '"İleri Dil Düzeyi ve Üslup" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-201-level",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt: '"İleri Dil Düzeyi ve Üslup" konusu hangi seviyeye aittir?',
      options: ["C2", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Dil Düzeyi ve Üslup konusunu pekiştiren quiz. Başarılar.",
};
