import type { TopicContent } from "@/data/grammar/types";

export const topicContent92: TopicContent = {
  topicId: "92",
  level: "B1",
  title: "Wish Yapıları",
  titleEng: "Wish Structures",
  titleEx: "Wish + Past Simple, Wish + Past Perfect",
  intro:
    "Bu bölümde **\\wish\\** + **\\Past Simple\\** ve **\\wish\\** + **\\Past Perfect\\** ile dilek ve pişmanlık ifade etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "92-1",
        title: "Wish Yapıları",
        titleEn: "Wish Structures",
        paragraphs: [
          "Şimdiki / gelecek dilek: **\\I wish I had more time.\\** (**\\wish\\** + **\\Past Simple\\** = gerçek dışı şimdi)",
          "Geçmiş pişmanlık: **\\I wish I had studied harder.\\** (**\\wish\\** + **\\Past Perfect\\**)",
          "**\\I wish\\** ile **\\hope\\** karıştırma: **\\wish\\** gerçekleşmemiş veya zor durumlar içindir.",
          "İki **\\wish\\** cümlesi yaz: biri şimdiki, biri geçmiş pişmanlık.",
        ],
        examplesTitle: "Wish yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\wish\\ I \\had\\ a bigger flat.",
            tr: "Keşke daha büyük bir dairem olsa.",
            note: "wish + Past",
          },
          {
            en: "She \\wishes\\ she \\spoke\\ French.",
            tr: "Keşke Fransızca konuşsa.",
            note: "dilek",
          },
          {
            en: "I \\wish\\ I \\hadn't eaten\\ so much.",
            tr: "Keşke bu kadar yemeseydim.",
            note: "wish + Past Perfect",
          },
          {
            en: "He \\wishes\\ he \\had gone\\ to the party.",
            tr: "Keşke partiye gitseydi.",
            note: "geçmiş",
          },
          {
            en: "We \\wish\\ it \\weren't\\ so expensive.",
            tr: "Keşke bu kadar pahalı olmasa.",
            note: "were",
          },
          {
            en: "I \\wish\\ you \\would\\ stop smoking.",
            tr: "Keşke sigarayı bıraksan.",
            note: "wish + would",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "92-ex-92-1-1",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt: '"Wish Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Wish Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Wish Yapıları" başlığı altındadır.',
    },
    {
      id: "92-ex-92-1-2",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Wish Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "92-tf-92-1-1",
      subtopicId: "92-1",
      type: "true_false",
      prompt:
        '"Wish Yapıları" başlığı "Wish Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Wish Yapıları" konusu altında işlenir.',
    },
    {
      id: "92-fb-92-1-1",
      subtopicId: "92-1",
      type: "fill_blank",
      prompt: '"Wish Yapıları" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "92-match-1",
      subtopicId: "92-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Wish Structures",
          right: "Wish Yapıları",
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
      id: "92-cw-1",
      subtopicId: "92-1",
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
      id: "92-listen-01",
      subtopicId: "92-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Wish + Past Simple",
      answer: "Wish + Past Simple",
      acceptedAnswers: ["Wish + Past Simple", "wish + past simple"],
    },
  ],
  quiz: [
    {
      id: "quiz-92-92-1-1",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt: '"Wish Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Wish Yapıları",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Wish Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-92-92-1-2",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Wish Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-92-92-1-3",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt: '"Wish Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-92-level",
      subtopicId: "92-1",
      type: "multiple_choice",
      prompt: '"Wish Yapıları" konusu hangi seviyeye aittir?',
      options: ["B1", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Wish Yapıları konusunu pekiştiren quiz. Başarılar.",
};
