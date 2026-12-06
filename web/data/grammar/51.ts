import type { TopicContent } from "@/data/grammar/types";

export const topicContent51: TopicContent = {
  topicId: "51",
  level: "A2",
  title: "Gerund ve Mastar – Verb + -  ing / To + Verb",
  titleEng: "Gerund and Infinitive – Verb + -  ing / To + Verb",
  titleEx: "Verb + -ing, Verb + To Infinitive, Like Doing, Want To",
  intro:
    "Bu bölümde **\\verb + -ing\\** (gerund) ve **\\verb + to\\** (mastar) kalıplarının temel anlam farkını ve yaygın fiilleri öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "51-1",
        title: "Gerund ve Mastar – Verb + -  ing / To + Verb",
        titleEn: "Gerund ve Infinitive – Verb + -  ing / To + Verb",
        paragraphs: [
          "**\\Like / love / hate\\** sonrası **\\-ing\\** veya **\\to\\** mümkün: **\\I like swimming.\\** / **\\I like to swim.\\** Anlam çoğu zaman yakındır.",
          "**\\Want\\**, **\\need\\**, **\\decide\\** genelde **\\to\\** alır: **\\I want to learn.\\**",
          "**\\Enjoy\\**, **\\finish\\** çoğunlukla yalnızca **\\-ing\\**: **\\She enjoys reading.\\**",
          "Beş fiil seç; hangisinin **-ing**, hangisinin **to** istediğini not et ve örnek cümle yaz.",
        ],
        examplesTitle: "Gerund & infinitive",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I enjoy \\reading\\.",
            tr: "Okumaktan hoşlanırım.",
            note: "enjoy + -ing",
          },
          {
            en: "She wants \\to travel\\.",
            tr: "Seyahat etmek istiyor.",
            note: "want + to",
          },
          {
            en: "He likes \\cooking\\.",
            tr: "Yemek yapmayı sever.",
            note: "like + -ing",
          },
          {
            en: "They decided \\to stay\\.",
            tr: "Kalmaya karar verdiler.",
            note: "decide + to",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "51-ex-51-1-1",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Gerund ve Mastar – Verb + -  ing / To + Verb" alt konusu hangi ana konuya aittir?',
      options: [
        "Gerund ve Mastar – Verb + -  ing / To + Verb",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Gerund ve Mastar – Verb + -  ing / To + Verb" başlığı altındadır.',
    },
    {
      id: "51-ex-51-1-2",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Gerund ve Mastar – Verb + -  ing / To + Verb" için doğru yaklaşım hangisidir?',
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
      id: "51-tf-51-1-1",
      subtopicId: "51-1",
      type: "true_false",
      prompt:
        '"Gerund ve Mastar – Verb + -  ing / To + Verb" başlığı "Gerund ve Mastar – Verb + -  ing / To + Verb" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Gerund ve Mastar – Verb + -  ing / To + Verb" konusu altında işlenir.',
    },
    {
      id: "51-fb-51-1-1",
      subtopicId: "51-1",
      type: "fill_blank",
      prompt:
        '"Gerund ve Mastar – Verb + -  ing / To + Verb" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "51-match-1",
      subtopicId: "51-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Gerund ve Infinitive – Verb + -  ing / To + Verb",
          right: "Gerund ve Mastar – Verb + -  ing / To + Verb",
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
      id: "51-cw-1",
      subtopicId: "51-1",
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
      id: "51-listen-01",
      subtopicId: "51-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Verb + -ing",
      answer: "Verb + -ing",
      acceptedAnswers: ["Verb + -ing", "verb + -ing"],
    },
  ],
  quiz: [
    {
      id: "quiz-51-51-1-1",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Gerund ve Mastar – Verb + -  ing / To + Verb" alt konusu hangi ana konuya aittir?',
      options: [
        "Gerund ve Mastar – Verb + -  ing / To + Verb",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Gerund ve Mastar – Verb + -  ing / To + Verb" başlığı altındadır.',
    },
    {
      id: "quiz-51-51-1-2",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Gerund ve Mastar – Verb + -  ing / To + Verb" için doğru yaklaşım hangisidir?',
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
      id: "quiz-51-51-1-3",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Gerund ve Mastar – Verb + -  ing / To + Verb" çalışırken hangisi doğrudur?',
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
      id: "quiz-51-level",
      subtopicId: "51-1",
      type: "multiple_choice",
      prompt:
        '"Gerund ve Mastar – Verb + -  ing / To + Verb" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "A2"],
      correctIndex: 3,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Gerund ve Mastar – Verb + -  ing / To + Verb konusunu pekiştiren quiz. Başarılar.",
};
