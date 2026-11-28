import type { TopicContent } from "@/data/grammar/types";

export const topicContent19: TopicContent = {
  topicId: "19",
  level: "A1",
  title: "Nesne Zamirleri",
  titleEng: "Object Pronouns",
  titleEx: "Me, You, Him, Her, It, Us, Them",
  intro:
    "Bu bölümde **\\Me\\**, **\\You\\**, **\\Him\\**, **\\Her\\**, **\\It\\**, **\\Us\\**, **\\Them\\** nesne zamirlerini; fiilin veya edatın **nesnesi** olarak özne zamirlerinin yerine nasıl kullanıldıklarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "19-1",
        title: "Nesne Zamirleri",
        titleEn: "Object Pronouns",
        paragraphs: [
          "Nesne zamirleri fiilin veya edatın **nesnesi** olduğunda özne zamirinin yerini alır. Özne cümle başında (**\\I\\**, **\\he\\**…), nesne genelde fiilden sonra (**\\me\\**, **\\him\\**…) gelir: **\\She loves me.\\** — Beni seviyor.",
          "Özne–nesne çiftleri: **\\I → me\\**, **\\you → you\\**, **\\he → him\\**, **\\she → her\\**, **\\it → it\\**, **\\we → us\\**, **\\they → them\\**. **\\You\\** hem özne hem nesne biçimi aynıdır. **\\It\\** de her iki görevde aynı yazılır.",
          "Edatlardan sonra da nesne zamiri gelir: **\\with me\\**, **\\for them\\**, **\\to her\\**. Özne zamiri edat sonrası yazmak yaygın hata: **\\with she\\** yanlış, **\\with her\\** doğru.",
          "Cümle kurarken önce kime / neye yönelik olduğunu sor; nesne ise tablodaki karşılığı kullan. Özne zamirleri dersiyle bu tabloyu yan yana çalış.",
        ],
        examplesTitle: "Nesne zamirleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "Özne → Nesne",
          tr: "Örnek cümle",
        },
        examples: [
          {
            en: "I → \\me\\",
            tr: "Call \\me\\ tomorrow.",
            note: "Beni / bana",
          },
          {
            en: "you → \\you\\",
            tr: "I see \\you\\.",
            note: "Seni / sana",
          },
          {
            en: "he → \\him\\",
            tr: "She knows \\him\\.",
            note: "Onu (erkek)",
          },
          {
            en: "she → \\her\\",
            tr: "I met \\her\\ yesterday.",
            note: "Onu (kadın)",
          },
          {
            en: "it → \\it\\",
            tr: "Open \\it\\, please.",
            note: "Onu (nesne)",
          },
          {
            en: "we → \\us\\",
            tr: "They invited \\us\\.",
            note: "Bizi / bize",
          },
          {
            en: "they → \\them\\",
            tr: "Help \\them\\, please.",
            note: "Onları",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "19-ex-19-1-1",
      subtopicId: "19-1",
      type: "multiple_choice",
      prompt: '"Nesne Zamirleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Nesne Zamirleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Nesne Zamirleri" başlığı altındadır.',
    },
    {
      id: "19-ex-19-1-2",
      subtopicId: "19-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Nesne Zamirleri" için doğru yaklaşım hangisidir?',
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
      id: "19-tf-19-1-1",
      subtopicId: "19-1",
      type: "true_false",
      prompt:
        '"Nesne Zamirleri" başlığı "Nesne Zamirleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Nesne Zamirleri" konusu altında işlenir.',
    },
    {
      id: "19-fb-19-1-1",
      subtopicId: "19-1",
      type: "fill_blank",
      prompt: '"Nesne Zamirleri" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "19-match-1",
      subtopicId: "19-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Object Pronouns",
          right: "Nesne Zamirleri",
        },
        {
          left: "A1 level",
          right: "A1 seviyesi",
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
      id: "19-cw-1",
      subtopicId: "19-1",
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
      id: "19-listen-01",
      subtopicId: "19-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Me",
      answer: "Me",
      acceptedAnswers: ["Me", "me"],
    },
  ],
  quiz: [
    {
      id: "quiz-19-19-1-1",
      subtopicId: "19-1",
      type: "multiple_choice",
      prompt: '"Nesne Zamirleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Nesne Zamirleri",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Nesne Zamirleri" başlığı altındadır.',
    },
    {
      id: "quiz-19-19-1-2",
      subtopicId: "19-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Nesne Zamirleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-19-19-1-3",
      subtopicId: "19-1",
      type: "multiple_choice",
      prompt: '"Nesne Zamirleri" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-19-level",
      subtopicId: "19-1",
      type: "multiple_choice",
      prompt: '"Nesne Zamirleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "A1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Nesne Zamirleri konusunu pekiştiren quiz. Başarılar.",
};
