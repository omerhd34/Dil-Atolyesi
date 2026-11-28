import type { TopicContent } from "@/data/grammar/types";

export const topicContent44: TopicContent = {
  topicId: "44",
  level: "A2",
  title: "Eşitlik Karşılaştırmaları",
  titleEng: "Comparisons of Equality",
  titleEx: "As ... As / Not As ... As",
  intro:
    "Bu bölümde **\\as … as\\** ve **\\not as … as\\** ile **eşitlik ve eşitsizlik** karşılaştırmalarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "44-1",
        title: "Eşitlik Karşılaştırmaları",
        titleEn: "Comparisons of Equality",
        paragraphs: [
          "**\\As + sıfat + as\\** eşitlik: **\\She is as tall as her brother.\\** İkinci **\\as\\**dan sonra isim veya özne gelir.",
          "Olumsuz **\\not as … as\\** (veya **\\not so … as\\**): **\\He is not as fast as me.\\** = Benden kadar hızlı değil.",
          "Karşılaştırma sıfatı **\\than\\** almaz; yapı **simetrik** iki **\\as\\** ile kurulur.",
          "İki nesneyi eşit, iki nesneyi **not as … as** ile kıyaslayan cümleler yaz.",
        ],
        examplesTitle: "As … as",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "This bag is \\as heavy as\\ that one.",
            tr: "Bu çanta o kadar ağır.",
            note: "as … as",
          },
          {
            en: "He isn't \\as tall as\\ his dad.",
            tr: "Babası kadar uzun değil.",
            note: "not as … as",
          },
          {
            en: "Your room is \\as clean as\\ mine.",
            tr: "Odan benimki kadar temiz.",
            note: "eşitlik",
          },
          {
            en: "Today isn't \\as cold as\\ yesterday.",
            tr: "Bugün dün kadar soğuk değil.",
            note: "eşitsizlik",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "44-ex-44-1-1",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt: '"Eşitlik Karşılaştırmaları" alt konusu hangi ana konuya aittir?',
      options: [
        "Eşitlik Karşılaştırmaları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Eşitlik Karşılaştırmaları" başlığı altındadır.',
    },
    {
      id: "44-ex-44-1-2",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Eşitlik Karşılaştırmaları" için doğru yaklaşım hangisidir?',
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
      id: "44-tf-44-1-1",
      subtopicId: "44-1",
      type: "true_false",
      prompt:
        '"Eşitlik Karşılaştırmaları" başlığı "Eşitlik Karşılaştırmaları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Eşitlik Karşılaştırmaları" konusu altında işlenir.',
    },
    {
      id: "44-fb-44-1-1",
      subtopicId: "44-1",
      type: "fill_blank",
      prompt: '"Eşitlik Karşılaştırmaları" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "44-match-1",
      subtopicId: "44-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Comparisons of Equality",
          right: "Eşitlik Karşılaştırmaları",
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
      id: "44-cw-1",
      subtopicId: "44-1",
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
      id: "44-listen-01",
      subtopicId: "44-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "As ..",
      answer: "As ..",
      acceptedAnswers: ["As ..", "as .."],
    },
  ],
  quiz: [
    {
      id: "quiz-44-44-1-1",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt: '"Eşitlik Karşılaştırmaları" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Eşitlik Karşılaştırmaları",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Eşitlik Karşılaştırmaları" başlığı altındadır.',
    },
    {
      id: "quiz-44-44-1-2",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Eşitlik Karşılaştırmaları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-44-44-1-3",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt: '"Eşitlik Karşılaştırmaları" çalışırken hangisi doğrudur?',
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
      id: "quiz-44-level",
      subtopicId: "44-1",
      type: "multiple_choice",
      prompt: '"Eşitlik Karşılaştırmaları" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "A2", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Eşitlik Karşılaştırmaları konusunu pekiştiren quiz. Başarılar.",
};
