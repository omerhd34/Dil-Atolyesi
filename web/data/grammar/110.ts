import type { TopicContent } from "@/data/grammar/types";

export const topicContent110: TopicContent = {
  topicId: "110",
  level: "B2",
  title: "Keşke Yapısı",
  titleEng: "If Only",
  titleEx: "If Only, Wish, Regret",
  intro:
    "Bu bölümde **\\If only\\** ile güçlü dilek ve pişmanlık ifade etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "110-1",
        title: "Keşke Yapısı",
        titleEn: "If Only",
        paragraphs: [
          "**\\If only\\** = güçlü **\\wish\\**: **\\If only I had more time!\\**",
          "Geçmiş: **\\If only I had listened!\\** Ünlem tonu yaygındır.",
          "Olumsuz geçmiş pişmanlık: **\\If only I hadn't spent so much.\\**",
          "İki **\\If only\\** cümlesi: biri şimdiki, biri geçmiş.",
        ],
        examplesTitle: "If only",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If only\\ I \\had\\ more money!",
            tr: "Keşke daha fazla param olsa!",
            note: "şimdi",
          },
          {
            en: "\\If only\\ she \\were\\ here!",
            tr: "Keşke burada olsa!",
            note: "were",
          },
          {
            en: "\\If only\\ I \\had studied\\ harder!",
            tr: "Keşke daha çok çalışsaydım!",
            note: "geçmiş",
          },
          {
            en: "\\If only\\ we \\hadn't missed\\ the flight!",
            tr: "Keşke uçağı kaçırmasaydık!",
            note: "olumsuz geçmiş",
          },
          {
            en: "\\If only\\ it \\would\\ get warmer!",
            tr: "Keşke hava biraz ısınsa!",
            note: "if only + would",
          },
          {
            en: "\\If only\\ you \\had told\\ me!",
            tr: "Keşke bana söyleseydin!",
            note: "şikâyet",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "110-ex-110-1-1",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"Keşke Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Keşke Yapısı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Keşke Yapısı" başlığı altındadır.',
    },
    {
      id: "110-ex-110-1-2",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: 'B2 seviyesindeki "Keşke Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "110-tf-110-1-1",
      subtopicId: "110-1",
      type: "true_false",
      prompt: '"Keşke Yapısı" başlığı "Keşke Yapısı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Keşke Yapısı" konusu altında işlenir.',
    },
    {
      id: "110-fb-110-1-1",
      subtopicId: "110-1",
      type: "fill_blank",
      prompt: '"Keşke Yapısı" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "110-match-1",
      subtopicId: "110-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "If Only",
          right: "Keşke Yapısı",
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
      id: "110-cw-1",
      subtopicId: "110-1",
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
      id: "110-listen-01",
      subtopicId: "110-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "If Only",
      answer: "If Only",
      acceptedAnswers: ["If Only", "if only"],
    },
  ],
  quiz: [
    {
      id: "quiz-110-110-1-1",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"Keşke Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Keşke Yapısı",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Keşke Yapısı" başlığı altındadır.',
    },
    {
      id: "quiz-110-110-1-2",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: 'B2 seviyesindeki "Keşke Yapısı" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-110-110-1-3",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"Keşke Yapısı" çalışırken hangisi doğrudur?',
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
      id: "quiz-110-level",
      subtopicId: "110-1",
      type: "multiple_choice",
      prompt: '"Keşke Yapısı" konusu hangi seviyeye aittir?',
      options: ["B2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Keşke Yapısı konusunu pekiştiren quiz. Başarılar.",
};
