import type { TopicContent } from "@/data/grammar/types";

export const topicContent52: TopicContent = {
  topicId: "52",
  level: "A2",
  title: "Fiil Kalıpları",
  titleEng: "Verb Patterns",
  titleEx: "Enjoy Doing, Decide To, Stop -ing, Verb Patterns",
  intro:
    "Bu bölümde belirli fiillerin **sabit kalıplarını** (**\\enjoy doing\\**, **\\decide to\\**, **\\stop -ing\\**) doğru tamamlamayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "52-1",
        title: "Fiil Kalıpları",
        titleEn: "Verb Patterns",
        paragraphs: [
          "Fiil kalıbı ezberlenir; **\\enjoy\\** ardından **\\-ing\\** gelir, **\\decide\\** ardından **\\to\\**.",
          "**\\Stop + -ing\\** = bir şeyi yapmayı bırakma: **\\stop smoking\\**. **\\Stop + to\\** = bir şey yapmak için durmak: **\\stopped to rest\\**.",
          "**\\Remember / forget + -ing\\** geçmişteki eylemi; **\\+ to\\** gelecekteki görevi işaret eder (ileri seviyede ayrılır).",
          "Üç farklı kalıp fiille kısa diyalog yaz.",
        ],
        examplesTitle: "Verb patterns",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I enjoy \\playing\\ tennis.",
            tr: "Tenis oynamaktan hoşlanırım.",
            note: "enjoy + -ing",
          },
          {
            en: "We decided \\to leave\\ early.",
            tr: "Erken ayrılmaya karar verdik.",
            note: "decide + to",
          },
          {
            en: "She stopped \\talking\\.",
            tr: "Konuşmayı kesti.",
            note: "stop + -ing",
          },
          {
            en: "He stopped \\to buy\\ milk.",
            tr: "Süt almak için durdu.",
            note: "stop + to",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "52-ex-52-1-1",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"Fiil Kalıpları" alt konusu hangi ana konuya aittir?',
      options: [
        "Fiil Kalıpları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Fiil Kalıpları" başlığı altındadır.',
    },
    {
      id: "52-ex-52-1-2",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Fiil Kalıpları" için doğru yaklaşım hangisidir?',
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
      id: "52-tf-52-1-1",
      subtopicId: "52-1",
      type: "true_false",
      prompt:
        '"Fiil Kalıpları" başlığı "Fiil Kalıpları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Fiil Kalıpları" konusu altında işlenir.',
    },
    {
      id: "52-fb-52-1-1",
      subtopicId: "52-1",
      type: "fill_blank",
      prompt: '"Fiil Kalıpları" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "52-match-1",
      subtopicId: "52-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Verb Patterns",
          right: "Fiil Kalıpları",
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
      id: "52-cw-1",
      subtopicId: "52-1",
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
      id: "52-listen-01",
      subtopicId: "52-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Enjoy Doing",
      answer: "Enjoy Doing",
      acceptedAnswers: ["Enjoy Doing", "enjoy doing"],
    },
  ],
  quiz: [
    {
      id: "quiz-52-52-1-1",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"Fiil Kalıpları" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Fiil Kalıpları",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "Fiil Kalıpları" başlığı altındadır.',
    },
    {
      id: "quiz-52-52-1-2",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Fiil Kalıpları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-52-52-1-3",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"Fiil Kalıpları" çalışırken hangisi doğrudur?',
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
      id: "quiz-52-level",
      subtopicId: "52-1",
      type: "multiple_choice",
      prompt: '"Fiil Kalıpları" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "A2", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Fiil Kalıpları konusunu pekiştiren quiz. Başarılar.",
};
