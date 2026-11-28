import type { TopicContent } from "@/data/grammar/types";

export const topicContent36: TopicContent = {
  topicId: "36",
  level: "A2",
  title: "Gelecek Zaman Yapılarının Karşılaştırılması",
  titleEng: "Future Forms",
  titleEx: "Will, Be Going To, Present Continuous For Future",
  intro:
    "Bu bölümde **\\will\\**, **\\be going to\\** ve gelecek için **\\present continuous\\** yapılarını **aynı durumda** hangisinin daha doğal olduğu üzerinden karşılaştırmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "36-1",
        title: "Gelecek Zaman Yapılarının Karşılaştırılması",
        titleEn: "Future Forms",
        paragraphs: [
          "**\\Will\\** genelde konuşma anı **karar / söz** veya net olmayan **tahmin** için gelir: **\\I'll open the window.\\**",
          "**\\Be going to\\** önceden düşünülmüş **plan / niyet** veya gözle görülür **kanıta dayalı tahmin** taşır: **\\We're going to move house.\\**",
          "Yakın gelecekte **sabitlenmiş randevu** için **\\present continuous\\** sık kullanılır: **\\I'm meeting Tom at six.\\** (planlanmış buluşma).",
          "Aynı olayı üç yapıyla kurmayı dene; hangi cümlenin en doğal hissettirdiğine karar ver.",
        ],
        examplesTitle: "Gelecek yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\I'll\\ answer the phone.",
            tr: "Telefona bakarım.",
            note: "will — anlık",
          },
          {
            en: "She \\is going to\\ start university.",
            tr: "Üniversiteye başlayacak.",
            note: "going to — plan",
          },
          {
            en: "They \\are flying\\ to Rome \\on Friday\\.",
            tr: "Cuma Roma'ya uçuyorlar.",
            note: "present cont. — program",
          },
          {
            en: "It \\will\\ probably be cold.",
            tr: "Muhtemelen soğuk olur.",
            note: "will — tahmin",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "36-ex-36-1-1",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek Zaman Yapılarının Karşılaştırılması" alt konusu hangi ana konuya aittir?',
      options: [
        "Gelecek Zaman Yapılarının Karşılaştırılması",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Gelecek Zaman Yapılarının Karşılaştırılması" başlığı altındadır.',
    },
    {
      id: "36-ex-36-1-2",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Gelecek Zaman Yapılarının Karşılaştırılması" için doğru yaklaşım hangisidir?',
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
      id: "36-tf-36-1-1",
      subtopicId: "36-1",
      type: "true_false",
      prompt:
        '"Gelecek Zaman Yapılarının Karşılaştırılması" başlığı "Gelecek Zaman Yapılarının Karşılaştırılması" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Gelecek Zaman Yapılarının Karşılaştırılması" konusu altında işlenir.',
    },
    {
      id: "36-fb-36-1-1",
      subtopicId: "36-1",
      type: "fill_blank",
      prompt:
        '"Gelecek Zaman Yapılarının Karşılaştırılması" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "36-match-1",
      subtopicId: "36-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Future Forms",
          right: "Gelecek Zaman Yapılarının Karşılaştırılması",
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
      id: "36-cw-1",
      subtopicId: "36-1",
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
      id: "36-listen-01",
      subtopicId: "36-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Will",
      answer: "Will",
      acceptedAnswers: ["Will", "will"],
    },
  ],
  quiz: [
    {
      id: "quiz-36-36-1-1",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek Zaman Yapılarının Karşılaştırılması" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Gelecek Zaman Yapılarının Karşılaştırılması",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "Gelecek Zaman Yapılarının Karşılaştırılması" başlığı altındadır.',
    },
    {
      id: "quiz-36-36-1-2",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Gelecek Zaman Yapılarının Karşılaştırılması" için doğru yaklaşım hangisidir?',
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
      id: "quiz-36-36-1-3",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek Zaman Yapılarının Karşılaştırılması" çalışırken hangisi doğrudur?',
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
      id: "quiz-36-level",
      subtopicId: "36-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek Zaman Yapılarının Karşılaştırılması" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "A2", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Gelecek Zaman Yapılarının Karşılaştırılması konusunu pekiştiren quiz. Başarılar.",
};
