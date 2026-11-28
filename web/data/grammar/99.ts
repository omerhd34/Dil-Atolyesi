import type { TopicContent } from "@/data/grammar/types";

export const topicContent99: TopicContent = {
  topicId: "99",
  level: "B1",
  title: "Vurgulu Do / Does / Did",
  titleEng: "Emphatic Do",
  titleEx: "Do / Does / Did + Base Verb",
  intro:
    "Bu bölümde vurgu için **\\do\\** / **\\does\\** / **\\did\\** + yüklemin yalın hâlini kullanmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "99-1",
        title: "Vurgulu Do / Does / Did",
        titleEn: "Emphatic Do",
        paragraphs: [
          "Olumlu cümlede vurgu: **\\I do like your idea.\\** (= gerçekten beğeniyorum)",
          "Karşı çıkma: **\\He does know the answer.\\** (biliyor, sanılmasın)",
          "Geçmiş: **\\She did try to call.\\** **\\Do\\** sadece vurgu taşır; **\\did\\** geçmişte.",
          "Bir yanlış anlaşılmayı düzeltmek için **\\do\\** veya **\\did\\** ile vurgulu cümle yaz.",
        ],
        examplesTitle: "Vurgulu do",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\do\\ agree with you.",
            tr: "Sana gerçekten katılıyorum.",
            note: "do (vurgu)",
          },
          {
            en: "She \\does\\ work hard.",
            tr: "Gerçekten çok çalışıyor.",
            note: "does",
          },
          {
            en: "They \\did\\ enjoy the concert.",
            tr: "Konseri gerçekten beğendiler.",
            note: "did",
          },
          {
            en: "I \\do\\ want to help.",
            tr: "Yardım etmek gerçekten istiyorum.",
            note: "olumlu vurgu",
          },
          {
            en: "He \\does\\ speak three languages.",
            tr: "Üç dil gerçekten konuşuyor.",
            note: "yetkinlik vurgusu",
          },
          {
            en: "We \\did\\ warn you.",
            tr: "Seni gerçekten uyardık.",
            note: "did + geçmiş",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "99-ex-99-1-1",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"Vurgulu Do / Does / Did" alt konusu hangi ana konuya aittir?',
      options: [
        "Vurgulu Do / Does / Did",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Vurgulu Do / Does / Did" başlığı altındadır.',
    },
    {
      id: "99-ex-99-1-2",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Vurgulu Do / Does / Did" için doğru yaklaşım hangisidir?',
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
      id: "99-tf-99-1-1",
      subtopicId: "99-1",
      type: "true_false",
      prompt:
        '"Vurgulu Do / Does / Did" başlığı "Vurgulu Do / Does / Did" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Vurgulu Do / Does / Did" konusu altında işlenir.',
    },
    {
      id: "99-fb-99-1-1",
      subtopicId: "99-1",
      type: "fill_blank",
      prompt: '"Vurgulu Do / Does / Did" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "99-match-1",
      subtopicId: "99-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Emphatic Do",
          right: "Vurgulu Do / Does / Did",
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
      id: "99-cw-1",
      subtopicId: "99-1",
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
      id: "99-listen-01",
      subtopicId: "99-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Do / Does / Did + Base Verb",
      answer: "Do / Does / Did + Base Verb",
      acceptedAnswers: [
        "Do / Does / Did + Base Verb",
        "do / does / did + base verb",
      ],
    },
  ],
  quiz: [
    {
      id: "quiz-99-99-1-1",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"Vurgulu Do / Does / Did" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Vurgulu Do / Does / Did",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Vurgulu Do / Does / Did" başlığı altındadır.',
    },
    {
      id: "quiz-99-99-1-2",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Vurgulu Do / Does / Did" için doğru yaklaşım hangisidir?',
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
      id: "quiz-99-99-1-3",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"Vurgulu Do / Does / Did" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-99-level",
      subtopicId: "99-1",
      type: "multiple_choice",
      prompt: '"Vurgulu Do / Does / Did" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "B1", "Belirsiz"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Vurgulu Do / Does / Did konusunu pekiştiren quiz. Başarılar.",
};
