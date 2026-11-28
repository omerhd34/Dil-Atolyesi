import type { TopicContent } from "@/data/grammar/types";

export const topicContent76: TopicContent = {
  topicId: "76",
  level: "B1",
  title: "Koşul Bağlaçları",
  titleEng: "Conditional Conjunctions",
  titleEx: "Unless, As Long As, Provided That",
  intro:
    "Bu bölümde **\\unless\\**, **\\as long as\\**, **\\provided that\\** gibi **koşul bağlaçlarını** öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "76-1",
        title: "Koşul Bağlaçları",
        titleEn: "Conditional Conjunctions",
        paragraphs: [
          "**\\Unless\\** = **\\if not\\**: **\\Unless you study, you won't pass.\\** = **\\If you don't study…\\**",
          "**\\As long as\\** / **\\so long as\\** «şu koşulla»: **\\You can stay as long as you are quiet.\\**",
          "**\\Provided (that)\\** / **\\providing (that)\\** «şartıyla, tabii ki»: **\\I'll help, provided that you try first.\\**",
          "Aynı koşulu **\\if\\** ve **\\unless\\** ile iki farklı cümlede ifade et.",
        ],
        examplesTitle: "Koşul bağlaçları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Unless\\ it \\rains\\, we'll go hiking.",
            tr: "Yağmur yağmazsa yürüyüşe gideceğiz.",
            note: "unless",
          },
          {
            en: "You \\can borrow\\ my book \\as long as\\ you \\return\\ it.",
            tr: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
            note: "as long as",
          },
          {
            en: "I'll come \\provided that\\ I \\finish\\ work early.",
            tr: "İşi erken bitirirsem gelirim.",
            note: "provided that",
          },
          {
            en: "\\As long as\\ you \\try\\, I'll support you.",
            tr: "Denediğin sürece seni desteklerim.",
            note: "destek",
          },
          {
            en: "She won't leave \\unless\\ you \\apologise\\.",
            tr: "Özür dilemezsen gitmeyecek.",
            note: "unless + olumsuz",
          },
          {
            en: "We can stay here \\so long as\\ the weather \\is\\ fine.",
            tr: "Hava güzel olduğu sürece burada kalabiliriz.",
            note: "so long as",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "76-ex-76-1-1",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt: '"Koşul Bağlaçları" alt konusu hangi ana konuya aittir?',
      options: [
        "Koşul Bağlaçları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Koşul Bağlaçları" başlığı altındadır.',
    },
    {
      id: "76-ex-76-1-2",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Koşul Bağlaçları" için doğru yaklaşım hangisidir?',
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
      id: "76-tf-76-1-1",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"Koşul Bağlaçları" başlığı "Koşul Bağlaçları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Koşul Bağlaçları" konusu altında işlenir.',
    },
    {
      id: "76-fb-76-1-1",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt: '"Koşul Bağlaçları" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "76-match-1",
      subtopicId: "76-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Conditional Conjunctions",
          right: "Koşul Bağlaçları",
        },
        {
          left: "B1 level",
          right: "B1 seviyesi",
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
      id: "76-cw-1",
      subtopicId: "76-1",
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
      id: "76-listen-01",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Unless",
      answer: "Unless",
      acceptedAnswers: ["Unless", "unless"],
    },
  ],
  quiz: [
    {
      id: "quiz-76-76-1-1",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt: '"Koşul Bağlaçları" alt konusu hangi ana konuya aittir?',
      options: [
        "Koşul Bağlaçları",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Koşul Bağlaçları" başlığı altındadır.',
    },
    {
      id: "quiz-76-76-1-2",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Koşul Bağlaçları" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Hiç alıştırma çözmemek",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-76-76-1-3",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt: '"Koşul Bağlaçları" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-76-level",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt: '"Koşul Bağlaçları" konusu hangi seviyeye aittir?',
      options: ["B1", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Koşul Bağlaçları konusunu pekiştiren quiz. Başarılar.",
};
