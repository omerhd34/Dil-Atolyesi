import type { TopicContent } from "@/data/grammar/types";

export const topicContent188: TopicContent = {
  topicId: "188",
  level: "C2",
  title: "Öne Taşıma ve Odaklama",
  titleEng: "Advanced Fronting and Focus",
  titleEx: "Focus, End-Focus, Prominence",
  intro:
    "Bu bölümde **Öne Taşıma ve Odaklama** konusunda **\\Focus\\**, **\\End-Focus\\**, **\\Prominence\\** kullanarak verilen–yeni bilgi ve odak düzenini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "188-1",
        title: "Öne Taşıma ve Odaklama",
        titleEn: "Advanced Fronting and Focus",
        paragraphs: [
          "**Öne Taşıma ve Odaklama** ****\\Focus\\**, **\\End-Focus\\**, **\\Prominence\\**** dinleyicinin bildiği ve yeni bilgiyi ayırır.",
          "**\\Given\\** ve **\\New\\** bilgi sırası cümle sonunda yeni bilgiyle biter ( **\\End-Focus\\** ). **\\Focus\\** ve **\\Prominence\\** vurgu araçlarıyla birleşir.",
          "**\\Theme\\** cümle başında konuyu sabitler; Türkçe SOV akışıyla karşılaştır.",
          "Aynı olayı iki cümleyle ver: birinde **\\Focus\\** önce, diğerinde **\\new\\** bilgi sonda.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The \\focus\\ of the meeting was safety.",
            tr: "Toplantının odağı güvenlikti.",
            note: "Focus",
          },
          {
            en: "Place \\focus\\ on verbs, not only nouns.",
            tr: "Yalnızca isimlere değil fiillere odaklan.",
            note: "Focus",
          },
          {
            en: "\\End-focus\\ places new information at the sentence end.",
            tr: "Son odak yeni bilgiyi cümle sonuna koyar.",
            note: "End-Focus",
          },
          {
            en: "\\End-focus\\ explains why passive is common in reports.",
            tr: "Son odak raporlarda pasifi yaygınlaştırır.",
            note: "End-Focus",
          },
          {
            en: "\\Prominence\\ can be achieved through cleft sentences.",
            tr: "Öne çıkarma cleft cümlelerle sağlanabilir.",
            note: "Prominence",
          },
          {
            en: "Give \\prominence\\ to the result, not every detail.",
            tr: "Her ayrıntıya değil sonuca öne çıkarma ver.",
            note: "Prominence",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "188-ex-188-1-1",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Öne Taşıma ve Odaklama" alt konusu hangi ana konuya aittir?',
      options: [
        "Öne Taşıma ve Odaklama",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Öne Taşıma ve Odaklama" başlığı altındadır.',
    },
    {
      id: "188-ex-188-1-2",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "Öne Taşıma ve Odaklama" için doğru yaklaşım hangisidir?',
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
      id: "188-tf-188-1-1",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Öne Taşıma ve Odaklama" başlığı "Öne Taşıma ve Odaklama" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Öne Taşıma ve Odaklama" konusu altında işlenir.',
    },
    {
      id: "188-fb-188-1-1",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt: '"Öne Taşıma ve Odaklama" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "188-match-1",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Fronting and Focus",
          right: "Öne Taşıma ve Odaklama",
        },
        {
          left: "C2 level",
          right: "C2 seviyesi",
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
      id: "188-cw-1",
      subtopicId: "188-1",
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
      id: "188-listen-01",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Focus",
      answer: "Focus",
      acceptedAnswers: ["Focus", "focus"],
    },
  ],
  quiz: [
    {
      id: "quiz-188-188-1-1",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Öne Taşıma ve Odaklama" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Öne Taşıma ve Odaklama",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Öne Taşıma ve Odaklama" başlığı altındadır.',
    },
    {
      id: "quiz-188-188-1-2",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "Öne Taşıma ve Odaklama" için doğru yaklaşım hangisidir?',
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
      id: "quiz-188-188-1-3",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Öne Taşıma ve Odaklama" çalışırken hangisi doğrudur?',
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
      id: "quiz-188-level",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Öne Taşıma ve Odaklama" konusu hangi seviyeye aittir?',
      options: ["C2", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Öne Taşıma ve Odaklama konusunu pekiştiren quiz. Başarılar.",
};
