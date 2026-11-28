import type { TopicContent } from "@/data/grammar/types";

export const topicContent118: TopicContent = {
  topicId: "118",
  level: "B2",
  title: "İleri Ettirgen Yapılar",
  titleEng: "Advanced Causative Structures",
  titleEx: "Have / Get Something Done, Make / Let / Get",
  intro:
    "Bu bölümde **\\have\\** / **\\get\\** ettirgen yapıların ileri kullanımlarını ve **\\make\\** / **\\let\\** / **\\get\\** ayrımını pekiştirirsin.",
  lesson: {
    parts: [
      {
        id: "118-1",
        title: "İleri Ettirgen Yapılar",
        titleEn: "Advanced Causative Structures",
        paragraphs: [
          "**\\Get someone to do\\** ikna veya zorla: **\\I got him to admit the truth.\\**",
          "**\\Have someone do\\** (Amerikan) / **\\have something done\\** (hizmet).",
          "**\\Make\\** zorunluluk, **\\let\\** izin, **\\get\\** «ikna ederek yaptırma».",
          "Aynı olayı üç farklı fiille ifade etmeyi dene.",
        ],
        examplesTitle: "İleri ettirgen",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\got\\ him \\to confess\\.",
            tr: "İtiraf etmesini sağladım.",
            note: "get to do",
          },
          {
            en: "She \\had\\ her assistant \\type\\ the letter.",
            tr: "Asistanına mektubu yazdırdı.",
            note: "have + do (AE)",
          },
          {
            en: "We \\had the roof repaired\\.",
            tr: "Çatıyı tamir ettirdik.",
            note: "have + V3",
          },
          {
            en: "They \\made\\ him \\sign\\ the contract.",
            tr: "Sözleşmeyi imzalamaya zorladılar.",
            note: "make",
          },
          {
            en: "My parents \\let\\ me \\stay\\ out late.",
            tr: "Ailem geç saate kadar dışarıda kalmama izin verdi.",
            note: "let",
          },
          {
            en: "He \\got\\ his car \\washed\\.",
            tr: "Arabasını yıkattı.",
            note: "get + washed",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "118-ex-118-1-1",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Ettirgen Yapılar",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Ettirgen Yapılar" başlığı altındadır.',
    },
    {
      id: "118-ex-118-1-2",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Ettirgen Yapılar" için doğru yaklaşım hangisidir?',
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
      id: "118-tf-118-1-1",
      subtopicId: "118-1",
      type: "true_false",
      prompt:
        '"İleri Ettirgen Yapılar" başlığı "İleri Ettirgen Yapılar" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Ettirgen Yapılar" konusu altında işlenir.',
    },
    {
      id: "118-fb-118-1-1",
      subtopicId: "118-1",
      type: "fill_blank",
      prompt: '"İleri Ettirgen Yapılar" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "118-match-1",
      subtopicId: "118-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Causative Structures",
          right: "İleri Ettirgen Yapılar",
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
      id: "118-cw-1",
      subtopicId: "118-1",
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
      id: "118-listen-01",
      subtopicId: "118-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Have / Get Something Done",
      answer: "Have / Get Something Done",
      acceptedAnswers: [
        "Have / Get Something Done",
        "have / get something done",
      ],
    },
  ],
  quiz: [
    {
      id: "quiz-118-118-1-1",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Ettirgen Yapılar",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Ettirgen Yapılar" başlığı altındadır.',
    },
    {
      id: "quiz-118-118-1-2",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Ettirgen Yapılar" için doğru yaklaşım hangisidir?',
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
      id: "quiz-118-118-1-3",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" çalışırken hangisi doğrudur?',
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
      id: "quiz-118-level",
      subtopicId: "118-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "B2", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Ettirgen Yapılar konusunu pekiştiren quiz. Başarılar.",
};
