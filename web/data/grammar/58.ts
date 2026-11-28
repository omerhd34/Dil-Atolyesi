import type { TopicContent } from "@/data/grammar/types";

export const topicContent58: TopicContent = {
  topicId: "58",
  level: "A2",
  title: "Temel Edilgen Yapı",
  titleEng: "Basic Passive Voice",
  titleEx: "Be + V3, Present Passive, Past Passive, By",
  intro:
    "Bu bölümde **\\be + V3\\** ile kurulan **edilgen yapıyı** özneyi eylemi yapan değil, eyleme maruz kalan olarak ifade etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "58-1",
        title: "Temel Edilgen Yapı",
        titleEn: "Basic Passive Voice",
        paragraphs: [
          "Aktif: **\\They built the bridge.\\** Edilgen: **\\The bridge was built (by them).\\**",
          "Şimdiki edilgen **\\am/is/are + V3\\**; geçmiş **\\was/were + V3\\**. **\\By\\** faili belirtir.",
          "Edilgende nesne özne yerine geçer; fiil üçüncü halde kalır.",
          "Haber başlığı tarzında iki aktif cümleyi edilgene çevir.",
        ],
        examplesTitle: "Passive voice",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "English \\is spoken\\ here.",
            tr: "Burada İngilizce konuşulur.",
            note: "present passive",
          },
          {
            en: "The window \\was broken\\.",
            tr: "Pencere kırıldı.",
            note: "past passive",
          },
          {
            en: "The letter \\was sent\\ \\by email\\.",
            tr: "Mektup e-postayla gönderildi.",
            note: "by",
          },
          {
            en: "These cars \\are made\\ in Turkey.",
            tr: "Bu arabalar Türkiye'de üretiliyor.",
            note: "are + V3",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "58-ex-58-1-1",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"Temel Edilgen Yapı" alt konusu hangi ana konuya aittir?',
      options: [
        "Temel Edilgen Yapı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Temel Edilgen Yapı" başlığı altındadır.',
    },
    {
      id: "58-ex-58-1-2",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Temel Edilgen Yapı" için doğru yaklaşım hangisidir?',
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
      id: "58-tf-58-1-1",
      subtopicId: "58-1",
      type: "true_false",
      prompt:
        '"Temel Edilgen Yapı" başlığı "Temel Edilgen Yapı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Temel Edilgen Yapı" konusu altında işlenir.',
    },
    {
      id: "58-fb-58-1-1",
      subtopicId: "58-1",
      type: "fill_blank",
      prompt: '"Temel Edilgen Yapı" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "58-match-1",
      subtopicId: "58-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Basic Passive Voice",
          right: "Temel Edilgen Yapı",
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
      id: "58-cw-1",
      subtopicId: "58-1",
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
      id: "58-listen-01",
      subtopicId: "58-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Be + V3",
      answer: "Be + V3",
      acceptedAnswers: ["Be + V3", "be + v3"],
    },
  ],
  quiz: [
    {
      id: "quiz-58-58-1-1",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"Temel Edilgen Yapı" alt konusu hangi ana konuya aittir?',
      options: [
        "Temel Edilgen Yapı",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Temel Edilgen Yapı" başlığı altındadır.',
    },
    {
      id: "quiz-58-58-1-2",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Temel Edilgen Yapı" için doğru yaklaşım hangisidir?',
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
      id: "quiz-58-58-1-3",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"Temel Edilgen Yapı" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
        "Hiç örnek okumamak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-58-level",
      subtopicId: "58-1",
      type: "multiple_choice",
      prompt: '"Temel Edilgen Yapı" konusu hangi seviyeye aittir?',
      options: ["A2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Temel Edilgen Yapı konusunu pekiştiren quiz. Başarılar.",
};
