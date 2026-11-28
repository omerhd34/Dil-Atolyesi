import type { TopicContent } from "@/data/grammar/types";

export const topicContent64: TopicContent = {
  topicId: "64",
  level: "B1",
  title: "Present Perfect vs Past Simple",
  titleEng: "Present Perfect vs Past Simple",
  titleEx: "Have / Has + V3, Past Simple, For, Since",
  intro:
    "Bu bölümde **\\Present Perfect\\** ile **\\Past Simple\\** arasındaki farkı; **\\for\\** / **\\since\\** ve belirli zaman ifadeleriyle doğru zaman seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "64-1",
        title: "Present Perfect vs Past Simple",
        titleEn: "Present Perfect vs Past Simple",
        paragraphs: [
          "**\\Past Simple\\** tamamlanmış, zamanı belli geçmişi anlatır: **\\I saw him yesterday.\\** **\\Present Perfect\\** sonucu veya deneyimi bugüne bağlar: **\\I have seen that film.\\**",
          "**\\Yesterday\\**, **\\last week\\**, **\\in 2020\\** gibi ifadeler genelde **\\Past Simple\\** ister. **\\For\\**, **\\since\\**, **\\so far\\**, **\\ever\\** çoğu zaman **\\Present Perfect\\** ile gider.",
          "Türkçede aynı kalıp kullanılsa bile İngilizcede zaman seçimi farklıdır: «Dün gittim» → **\\Past Simple\\**; «Bugüne kadar üç kez gittim» → **\\Present Perfect\\**.",
          "Aynı olayı iki cümleyle yaz: biri **\\Past Simple\\** (dün), biri **\\Present Perfect\\** (deneyim veya sonuç şimdi).",
        ],
        examplesTitle: "Present Perfect vs Past Simple",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\saw\\ her yesterday.",
            tr: "Onu dün gördüm.",
            note: "Past Simple + yesterday",
          },
          {
            en: "I \\have seen\\ her three times.",
            tr: "Onu üç kez gördüm.",
            note: "Present Perfect (sayı)",
          },
          {
            en: "She \\lived\\ in Rome in 2018.",
            tr: "2018'de Roma'da yaşadı.",
            note: "belirli yıl → Past",
          },
          {
            en: "She \\has lived\\ in Rome for two years.",
            tr: "İki yıldır Roma'da yaşıyor.",
            note: "for → Perfect",
          },
          {
            en: "Did you \\finish\\ the report?",
            tr: "Raporu bitirdin mi?",
            note: "geçmiş an",
          },
          {
            en: "Have you \\finished\\ the report \\yet\\?",
            tr: "Raporu henüz bitirdin mi?",
            note: "yet → Perfect",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "64-ex-64-1-1",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        '"Present Perfect ve Past Simple" alt konusu hangi ana konuya aittir?',
      options: [
        "Present Perfect vs Past Simple",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Present Perfect vs Past Simple" başlığı altındadır.',
    },
    {
      id: "64-ex-64-1-2",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Present Perfect vs Past Simple" için doğru yaklaşım hangisidir?',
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
      id: "64-tf-64-1-1",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"Present Perfect vs Past Simple" başlığı "Present Perfect vs Past Simple" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Present Perfect vs Past Simple" konusu altında işlenir.',
    },
    {
      id: "64-fb-64-1-1",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        '"Present Perfect vs Past Simple" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "64-match-1",
      subtopicId: "64-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Present Perfect vs Past Simple",
          right: "Present Perfect vs Past Simple",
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
      id: "64-cw-1",
      subtopicId: "64-1",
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
      id: "64-listen-01",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Have / Has + V3",
      answer: "Have / Has + V3",
      acceptedAnswers: ["Have / Has + V3", "have / has + v3"],
    },
  ],
  quiz: [
    {
      id: "quiz-64-64-1-1",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        '"Present Perfect vs Past Simple" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Present Perfect vs Past Simple",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "Present Perfect vs Past Simple" başlığı altındadır.',
    },
    {
      id: "quiz-64-64-1-2",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Present Perfect vs Past Simple" için doğru yaklaşım hangisidir?',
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
      id: "quiz-64-64-1-3",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"Present Perfect vs Past Simple" çalışırken hangisi doğrudur?',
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
      id: "quiz-64-level",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"Present Perfect vs Past Simple" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "B1", "Belirsiz"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Present Perfect vs Past Simple konusunu pekiştiren quiz. Başarılar.",
};
