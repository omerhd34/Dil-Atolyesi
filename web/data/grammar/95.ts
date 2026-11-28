import type { TopicContent } from "@/data/grammar/types";

export const topicContent95: TopicContent = {
  topicId: "95",
  level: "B1",
  title: "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
  titleEng: "Separable and Inseparable Phrasal Verbs",
  titleEx: "Separable, Inseparable, Put On, Look Up",
  intro:
    "Bu bölümde **ayrılabilen** ve **ayrılamayan phrasal verb** farkını nesne konumuna göre öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "95-1",
        title: "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
        titleEn: "Separable and Inseparable Phrasal Verbs",
        paragraphs: [
          "Ayrılabilen: nesne edat ile fiilin arasına girebilir: **\\Turn the TV off\\** / **\\Turn off the TV\\**. Zamir nesne ortaya gelir: **\\Turn it off\\** (\\*Turn off it).",
          "Ayrılamayan: nesne sonda: **\\look after the baby\\** (\\*look the baby after).",
          "Sözlükte **\\separable\\** / **\\inseparable\\** notuna bak.",
          "Bir ayrılabilen ve bir ayrılamayan fiille zamirli örnek yaz.",
        ],
        examplesTitle: "Separable / inseparable",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Pick up\\ your books. / \\Pick\\ them \\up\\.",
            tr: "Kitaplarını al. / Onları al.",
            note: "separable",
          },
          {
            en: "\\Turn on\\ the radio. / \\Turn\\ it \\on\\.",
            tr: "Radyoyu aç. / Onu aç.",
            note: "zamir ortada",
          },
          {
            en: "I \\look after\\ my niece.",
            tr: "Yeğenime bakıyorum.",
            note: "inseparable",
          },
          {
            en: "She \\looks forward to\\ the holiday.",
            tr: "Tatile dört gözle bakıyor.",
            note: "inseparable",
          },
          {
            en: "He \\wrote\\ the number \\down\\.",
            tr: "Numarayı yazdı (not etti).",
            note: "write down",
          },
          {
            en: "We \\ran out of\\ milk.",
            tr: "Sütümüz bitti.",
            note: "inseparable",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "95-ex-95-1-1",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"Ayrılabilen ve Ayrılamayan Phrasal Verbs" alt konusu hangi ana konuya aittir?',
      options: [
        "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Ayrılabilen ve Ayrılamayan Phrasal Verbs" başlığı altındadır.',
    },
    {
      id: "95-ex-95-1-2",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Ayrılabilen ve Ayrılamayan Phrasal Verbs" için doğru yaklaşım hangisidir?',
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
      id: "95-tf-95-1-1",
      subtopicId: "95-1",
      type: "true_false",
      prompt:
        '"Ayrılabilen ve Ayrılamayan Phrasal Verbs" başlığı "Ayrılabilen ve Ayrılamayan Phrasal Verbs" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Ayrılabilen ve Ayrılamayan Phrasal Verbs" konusu altında işlenir.',
    },
    {
      id: "95-fb-95-1-1",
      subtopicId: "95-1",
      type: "fill_blank",
      prompt:
        '"Ayrılabilen ve Ayrılamayan Phrasal Verbs" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "95-match-1",
      subtopicId: "95-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Separable and Inseparable Phrasal Verbs",
          right: "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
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
      id: "95-cw-1",
      subtopicId: "95-1",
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
      id: "95-listen-01",
      subtopicId: "95-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Separable",
      answer: "Separable",
      acceptedAnswers: ["Separable", "separable"],
    },
  ],
  quiz: [
    {
      id: "quiz-95-95-1-1",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"Ayrılabilen ve Ayrılamayan Phrasal Verbs" alt konusu hangi ana konuya aittir?',
      options: [
        "Ayrılabilen ve Ayrılamayan Phrasal Verbs",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Ayrılabilen ve Ayrılamayan Phrasal Verbs" başlığı altındadır.',
    },
    {
      id: "quiz-95-95-1-2",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Ayrılabilen ve Ayrılamayan Phrasal Verbs" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-95-95-1-3",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"Ayrılabilen ve Ayrılamayan Phrasal Verbs" çalışırken hangisi doğrudur?',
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
      id: "quiz-95-level",
      subtopicId: "95-1",
      type: "multiple_choice",
      prompt:
        '"Ayrılabilen ve Ayrılamayan Phrasal Verbs" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "B1", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Ayrılabilen ve Ayrılamayan Phrasal Verbs konusunu pekiştiren quiz. Başarılar.",
};
