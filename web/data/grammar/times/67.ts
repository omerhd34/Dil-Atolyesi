import type { TopicContent } from "@/data/grammar/types";

export const topicContent67: TopicContent = {
  topicId: "67",
  level: "B1",
  title: "Geçmişte Devam Eden Zaman",
  titleEng: "Past Continuous",
  titleEx: "Was / Were + V-ing, While, When",
  intro:
    "Bu bölümde **\\was\\** / **\\were\\** + **\\-ing\\** ile geçmişte **belirli bir anda devam eden** eylemi anlatan **\\Past Continuous\\** yapısını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "67-1",
        title: "Geçmişte Devam Eden Zaman",
        titleEn: "Past Continuous",
        paragraphs: [
          "**\\Past Continuous\\**: **\\was/were + V-ing\\**. Geçmişte bir an veya süre içinde «o sırada oluyordu»: **\\I was cooking at seven.\\**",
          "**\\When\\** ile kesişen olaylarda uzun eylem **\\Continuous\\**, kısa kesen eylem **\\Past Simple\\**: **\\I was sleeping when the phone rang.\\**",
          "**\\While\\** genelde iki paralel **\\Continuous\\** eylemi bağlar: **\\While I was walking, it started to rain.\\**",
          "Dün akşamını anlat: bir **\\Past Continuous\\** arka plan, bir **\\Past Simple\\** kesen olay kullan.",
        ],
        examplesTitle: "Past Continuous örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\was watching\\ TV at nine.",
            tr: "Saat dokuzda televizyon izliyordum.",
            note: "belirli an",
          },
          {
            en: "They \\were playing\\ in the garden.",
            tr: "Bahçede oynuyorlardı.",
            note: "were + V-ing",
          },
          {
            en: "She \\was studying\\ while he \\was cooking\\.",
            tr: "O yemek yaparken o ders çalışıyordu.",
            note: "while",
          },
          {
            en: "I \\was sleeping\\ when you \\called\\.",
            tr: "Aradığında uyuyordum.",
            note: "when + Past Simple",
          },
          {
            en: "It \\was raining\\ all morning.",
            tr: "Bütün sabah yağmur yağıyordu.",
            note: "süre",
          },
          {
            en: "What \\were you doing\\ at midnight?",
            tr: "Gece yarısı ne yapıyordun?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "67-ex-67-1-1",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Devam Eden Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmişte Devam Eden Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geçmişte Devam Eden Zaman" başlığı altındadır.',
    },
    {
      id: "67-ex-67-1-2",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Geçmişte Devam Eden Zaman" için doğru yaklaşım hangisidir?',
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
      id: "67-tf-67-1-1",
      subtopicId: "67-1",
      type: "true_false",
      prompt:
        '"Geçmişte Devam Eden Zaman" başlığı "Geçmişte Devam Eden Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geçmişte Devam Eden Zaman" konusu altında işlenir.',
    },
    {
      id: "67-fb-67-1-1",
      subtopicId: "67-1",
      type: "fill_blank",
      prompt: '"Geçmişte Devam Eden Zaman" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "67-match-1",
      subtopicId: "67-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Continuous",
          right: "Geçmişte Devam Eden Zaman",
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
      id: "67-cw-1",
      subtopicId: "67-1",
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
      id: "67-listen-01",
      subtopicId: "67-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Was / Were + V-ing",
      answer: "Was / Were + V-ing",
      acceptedAnswers: ["Was / Were + V-ing", "was / were + v-ing"],
    },
  ],
  quiz: [
    {
      id: "quiz-67-67-1-1",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Devam Eden Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Geçmişte Devam Eden Zaman",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "Geçmişte Devam Eden Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-67-67-1-2",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Geçmişte Devam Eden Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-67-67-1-3",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Devam Eden Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-67-level",
      subtopicId: "67-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Devam Eden Zaman" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "B1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Geçmişte Devam Eden Zaman konusunu pekiştiren quiz. Başarılar.",
};
