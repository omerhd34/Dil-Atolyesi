import type { TopicContent } from "@/data/grammar/types";

export const topicContent103: TopicContent = {
  topicId: "103",
  level: "B2",
  title: "Gelecekte Tamamlanmış Eylemler",
  titleEng: "Future Perfect",
  titleEx: "Will Have + V3, By June, By Then",
  intro:
    "Bu bölümde **\\will have\\** + üçüncü hâl ile gelecekte belirli bir ana kadar tamamlanmış olacak eylemi (**\\Future Perfect\\**) öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "103-1",
        title: "Gelecekte Tamamlanmış Eylemler",
        titleEn: "Future Perfect",
        paragraphs: [
          "**\\Will have + V3\\** + **\\by\\** zaman: **\\By June, I will have finished university.\\**",
          "**\\By the time\\** + **\\Present\\**, ana cümle **\\will have\\**: **\\By the time you arrive, I will have left.\\**",
          "Planlama ve hedef takibinde sık kullanılır.",
          "Kariyer veya proje hedefini **\\by\\** ile **\\Future Perfect\\** cümlesi yaz.",
        ],
        examplesTitle: "Future Perfect",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\will have saved\\ enough \\by December\\.",
            tr: "Aralığa kadar yeterince biriktirmiş olacağım.",
            note: "by + ay",
          },
          {
            en: "\\By the time\\ we \\land\\, they \\will have closed\\.",
            tr: "İndiğimizde kapanmış olacaklar.",
            note: "by the time",
          },
          {
            en: "She \\will have worked\\ here \\for ten years\\ \\by next month\\.",
            tr: "Gelecek ay on yılı doldurmuş olacak.",
            note: "süre + by",
          },
          {
            en: "We \\won't have finished\\ \\by Friday\\.",
            tr: "Cumaya kadar bitirmiş olmayacağız.",
            note: "olumsuz",
          },
          {
            en: "\\By 2030\\, most people \\will have switched\\ to electric cars.",
            tr: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
            note: "tahmin",
          },
          {
            en: "He \\will have read\\ the book \\by tomorrow\\.",
            tr: "Yarına kadar kitabı okumuş olacak.",
            note: "tamamlanmış iş",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "103-ex-103-1-1",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"Gelecekte Tamamlanmış Eylemler" alt konusu hangi ana konuya aittir?',
      options: [
        "Gelecekte Tamamlanmış Eylemler",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Gelecekte Tamamlanmış Eylemler" başlığı altındadır.',
    },
    {
      id: "103-ex-103-1-2",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Gelecekte Tamamlanmış Eylemler" için doğru yaklaşım hangisidir?',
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
      id: "103-tf-103-1-1",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"Gelecekte Tamamlanmış Eylemler" başlığı "Gelecekte Tamamlanmış Eylemler" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Gelecekte Tamamlanmış Eylemler" konusu altında işlenir.',
    },
    {
      id: "103-fb-103-1-1",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        '"Gelecekte Tamamlanmış Eylemler" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "103-match-1",
      subtopicId: "103-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Future Perfect",
          right: "Gelecekte Tamamlanmış Eylemler",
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
      id: "103-cw-1",
      subtopicId: "103-1",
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
      id: "103-listen-01",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Will Have + V3",
      answer: "Will Have + V3",
      acceptedAnswers: ["Will Have + V3", "will have + v3"],
    },
  ],
  quiz: [
    {
      id: "quiz-103-103-1-1",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"Gelecekte Tamamlanmış Eylemler" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Gelecekte Tamamlanmış Eylemler",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Gelecekte Tamamlanmış Eylemler" başlığı altındadır.',
    },
    {
      id: "quiz-103-103-1-2",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Gelecekte Tamamlanmış Eylemler" için doğru yaklaşım hangisidir?',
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
      id: "quiz-103-103-1-3",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt: '"Gelecekte Tamamlanmış Eylemler" çalışırken hangisi doğrudur?',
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
      id: "quiz-103-level",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt: '"Gelecekte Tamamlanmış Eylemler" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "B2", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Gelecekte Tamamlanmış Eylemler konusunu pekiştiren quiz. Başarılar.",
};
