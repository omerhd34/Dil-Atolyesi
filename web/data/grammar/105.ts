import type { TopicContent } from "@/data/grammar/types";

export const topicContent105: TopicContent = {
  topicId: "105",
  level: "B2",
  title: "Geçmişten Bakılan Gelecek",
  titleEng: "Future in the Past",
  titleEx: "Was / Were To, Was Going To, Would, Was About To",
  intro:
    "Bu bölümde geçmişte geleceğe yönelik planları anlatan **geçmişten bakılan gelecek** (**\\was going to\\**, **\\would\\**, **\\was to\\**) yapılarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "105-1",
        title: "Geçmişten Bakılan Gelecek",
        titleEn: "Future in the Past",
        paragraphs: [
          "Geçmişteki gelecek plan: **\\I was going to call you.\\** (aramayı planlamıştım)",
          "Dolaylı anlatımda **\\will\\** → **\\would\\**: **\\He said he would help.\\**",
          "**\\Was/were to\\** resmi plan: **\\The president was to visit next week.\\**",
          "Bir iptal olmuş planı **\\was going to\\** ile anlat.",
        ],
        examplesTitle: "Gelecek geçmişte",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\was going to\\ buy milk, but the shop \\was closed\\.",
            tr: "Süt alacaktım ama dükkan kapalıydı.",
            note: "was going to",
          },
          {
            en: "She \\said\\ she \\would\\ arrive at six.",
            tr: "Saat altıda varacağını söyledi.",
            note: "would",
          },
          {
            en: "The meeting \\was to\\ start at nine.",
            tr: "Toplantı dokuzda başlayacaktı (plan).",
            note: "was to",
          },
          {
            en: "They \\were about to\\ leave when it \\rained\\.",
            tr: "Tam ayrılacaklardı ki yağmur yağdı.",
            note: "was about to",
          },
          {
            en: "He \\was going to\\ tell the truth.",
            tr: "Gerçeği söyleyecekti.",
            note: "niyet",
          },
          {
            en: "We knew the price \\would\\ rise.",
            tr: "Fiyatın artacağını biliyorduk.",
            note: "would (tahmin)",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "105-ex-105-1-1",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt: '"Geçmişten Bakılan Gelecek" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmişten Bakılan Gelecek",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geçmişten Bakılan Gelecek" başlığı altındadır.',
    },
    {
      id: "105-ex-105-1-2",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Geçmişten Bakılan Gelecek" için doğru yaklaşım hangisidir?',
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
      id: "105-tf-105-1-1",
      subtopicId: "105-1",
      type: "true_false",
      prompt:
        '"Geçmişten Bakılan Gelecek" başlığı "Geçmişten Bakılan Gelecek" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geçmişten Bakılan Gelecek" konusu altında işlenir.',
    },
    {
      id: "105-fb-105-1-1",
      subtopicId: "105-1",
      type: "fill_blank",
      prompt: '"Geçmişten Bakılan Gelecek" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "105-match-1",
      subtopicId: "105-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Future in the Past",
          right: "Geçmişten Bakılan Gelecek",
        },
        {
          left: "B2 level",
          right: "B2 seviyesi",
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
      id: "105-cw-1",
      subtopicId: "105-1",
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
      id: "105-listen-01",
      subtopicId: "105-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Was / Were To",
      answer: "Was / Were To",
      acceptedAnswers: ["Was / Were To", "was / were to"],
    },
  ],
  quiz: [
    {
      id: "quiz-105-105-1-1",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt: '"Geçmişten Bakılan Gelecek" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Geçmişten Bakılan Gelecek",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "Geçmişten Bakılan Gelecek" başlığı altındadır.',
    },
    {
      id: "quiz-105-105-1-2",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Geçmişten Bakılan Gelecek" için doğru yaklaşım hangisidir?',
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
      id: "quiz-105-105-1-3",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt: '"Geçmişten Bakılan Gelecek" çalışırken hangisi doğrudur?',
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
      id: "quiz-105-level",
      subtopicId: "105-1",
      type: "multiple_choice",
      prompt: '"Geçmişten Bakılan Gelecek" konusu hangi seviyeye aittir?',
      options: ["B2", "Belirsiz", "Seviye yok", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Geçmişten Bakılan Gelecek konusunu pekiştiren quiz. Başarılar.",
};
