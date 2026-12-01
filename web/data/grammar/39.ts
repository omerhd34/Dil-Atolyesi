import type { TopicContent } from "@/data/grammar/types";

export const topicContent39: TopicContent = {
  topicId: "39",
  level: "A2",
  title: "Zorunda Olmama",
  titleEng: "Don't Have To / Doesn't Have To",
  titleEx: "Don't Have To / Doesn't Have To",
  intro:
    "Bu bölümde **\\don't have to\\** ve **\\doesn't have to\\** ile **zorunlu olmayan** durumları, **\\mustn't\\** yasağından ayırmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "39-1",
        title: "Zorunda Olmama",
        titleEn: "Don't Have To / Doesn't Have To",
        paragraphs: [
          "**\\Don't have to\\** = zorunlu değil, gerek yok: **\\You don't have to come.\\** (Gelmen şart değil.) **\\Mustn't\\** ise yasaktır; aynı cümlede karıştırma.",
          "Olumlu zorunluluk için **\\have to\\**; opsiyonellik için olumsuz **\\don't / doesn't have to\\** kullanılır.",
          "Soru: **\\Do we have to wait?\\** — **\\No, we don't have to.\\** Kısa cevapta **\\have to\\** tekrarlanır.",
          "Okul / iş kurallarını listele: hangileri **\\must\\**, hangileri **\\don't have to\\** ile doğru anlatılır?",
        ],
        examplesTitle: "Don't Have To / Doesn't Have To",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You \\don't have to\\ pay today.",
            tr: "Bugün ödemek zorunda değilsin.",
            note: "gerek yok",
          },
          {
            en: "She \\doesn't have to\\ work \\on Sundays\\.",
            tr: "Pazar günleri çalışmak zorunda değil.",
            note: "doesn't have to",
          },
          {
            en: "\\Do\\ we \\have to\\ finish now?",
            tr: "Şimdi bitirmek zorunda mıyız?",
            note: "soru",
          },
          {
            en: "You \\mustn't\\ run here.",
            tr: "Burada koşamazsın.",
            note: "mustn't — yasak",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "39-ex-39-1-1",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"Zorunda Olmama" alt konusu hangi ana konuya aittir?',
      options: [
        "Zorunda Olmama",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Zorunda Olmama" başlığı altındadır.',
    },
    {
      id: "39-ex-39-1-2",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Zorunda Olmama" için doğru yaklaşım hangisidir?',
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
      id: "39-tf-39-1-1",
      subtopicId: "39-1",
      type: "true_false",
      prompt:
        '"Zorunda Olmama" başlığı "Zorunda Olmama" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Zorunda Olmama" konusu altında işlenir.',
    },
    {
      id: "39-fb-39-1-1",
      subtopicId: "39-1",
      type: "fill_blank",
      prompt: '"Zorunda Olmama" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "39-match-1",
      subtopicId: "39-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Don't Have To",
          right: "Zorunda Olmama",
        },
        {
          left: "A2 level",
          right: "A2 seviyesi",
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
      id: "39-cw-1",
      subtopicId: "39-1",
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
      id: "39-listen-01",
      subtopicId: "39-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Don",
      answer: "Don",
      acceptedAnswers: ["Don", "don"],
    },
  ],
  quiz: [
    {
      id: "quiz-39-39-1-1",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"Zorunda Olmama" alt konusu hangi ana konuya aittir?',
      options: [
        "Zorunda Olmama",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Zorunda Olmama" başlığı altındadır.',
    },
    {
      id: "quiz-39-39-1-2",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Zorunda Olmama" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Örnekleri okuyup kısa pratik yapmak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-39-39-1-3",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"Zorunda Olmama" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-39-level",
      subtopicId: "39-1",
      type: "multiple_choice",
      prompt: '"Zorunda Olmama" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "A2", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Zorunda Olmama konusunu pekiştiren quiz. Başarılar.",
};
