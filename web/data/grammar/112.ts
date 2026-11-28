import type { TopicContent } from "@/data/grammar/types";

export const topicContent112: TopicContent = {
  topicId: "112",
  level: "B2",
  title: "Zamanı Geldi Yapısı",
  titleEng: "It's (High) Time",
  titleEx: "It's Time, It's High Time, Past Simple",
  intro:
    "Bu bölümde **\\It's time\\** ve **\\It's high time\\** ile yapılması gerekeni vurgulayan kalıpları öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "112-1",
        title: "Zamanı Geldi Yapısı",
        titleEn: "It's (High) Time",
        paragraphs: [
          "**\\It's time to\\** + fiil: **\\It's time to leave.\\**",
          "**\\It's time\\** + özne + **\\Past Simple\\**: **\\It's time we went.\\** (gitme zamanı geldi — henüz gitmedik)",
          "**\\It's high time\\** daha güçlü uyarı: **\\It's high time you studied.\\**",
          "Ertelediğin bir iş için **\\It's high time\\** cümlesi kur.",
        ],
        examplesTitle: "It's time",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\It's time\\ to \\go\\.",
            tr: "Gitme zamanı.",
            note: "to + V1",
          },
          {
            en: "\\It's time\\ we \\left\\.",
            tr: "Artık gitme zamanımız geldi.",
            note: "Past Simple",
          },
          {
            en: "\\It's high time\\ you \\found\\ a job.",
            tr: "İş bulmanın çoktan zamanı geldi.",
            note: "high time",
          },
          {
            en: "\\It's about time\\ they \\apologised\\.",
            tr: "Özür dilemelerinin zamanı geldi.",
            note: "about time",
          },
          {
            en: "\\Isn't it time\\ we \\tried\\ something new?",
            tr: "Yeni bir şey denemenin zamanı değil mi?",
            note: "soru",
          },
          {
            en: "\\It's time\\ for \\lunch\\.",
            tr: "Öğle yemeği zamanı.",
            note: "time for + noun",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "112-ex-112-1-1",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"Zamanı Geldi Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Zamanı Geldi Yapısı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Zamanı Geldi Yapısı" başlığı altındadır.',
    },
    {
      id: "112-ex-112-1-2",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Zamanı Geldi Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "112-tf-112-1-1",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"Zamanı Geldi Yapısı" başlığı "Zamanı Geldi Yapısı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Zamanı Geldi Yapısı" konusu altında işlenir.',
    },
    {
      id: "112-fb-112-1-1",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt: '"Zamanı Geldi Yapısı" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "112-match-1",
      subtopicId: "112-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "It's (High) Time",
          right: "Zamanı Geldi Yapısı",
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
      id: "112-cw-1",
      subtopicId: "112-1",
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
      id: "112-listen-01",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "It",
      answer: "It",
      acceptedAnswers: ["It", "it"],
    },
  ],
  quiz: [
    {
      id: "quiz-112-112-1-1",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"Zamanı Geldi Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Zamanı Geldi Yapısı",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "Zamanı Geldi Yapısı" başlığı altındadır.',
    },
    {
      id: "quiz-112-112-1-2",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Zamanı Geldi Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "quiz-112-112-1-3",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"Zamanı Geldi Yapısı" çalışırken hangisi doğrudur?',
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
      id: "quiz-112-level",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"Zamanı Geldi Yapısı" konusu hangi seviyeye aittir?',
      options: ["B2", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Zamanı Geldi Yapısı konusunu pekiştiren quiz. Başarılar.",
};
