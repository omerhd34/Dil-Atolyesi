import type { TopicContent } from "@/data/grammar/types";

export const topicContent73: TopicContent = {
  topicId: "73",
  level: "B1",
  title: "İkinci Koşul",
  titleEng: "Second Conditional",
  titleEx: "If + Past Simple, Would + Verb",
  intro:
    "Bu bölümde **\\if\\** + **\\Past Simple\\**, **\\would\\** + fiil ile kurulan **ikinci koşul** (gerçek dışı şimdi/gelecek) cümlelerini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "73-1",
        title: "İkinci Koşul",
        titleEn: "Second Conditional",
        paragraphs: [
          "**\\Second conditional\\** hayali veya düşük olasılıklı durumlar: **\\If I had money, I would buy a car.\\** (şu an parası yok). **\\If\\** kısmı **\\Past Simple\\**, sonuç **\\would + V1\\**.",
          "**\\Were\\** tüm özneler için resmi yazımda tercih edilebilir: **\\If I were you, I would rest.\\**",
          "Asıl cümle **\\If\\** ile başlayabilir; virgül kullanımına dikkat et. Ters çevrilmiş düzen de yaygındır: **\\I would travel more if I had time.\\**",
          "İki gerçek dışı durum hayal et; biri tavsiye (**\\If I were you\\**), biri istek biçiminde yaz.",
        ],
        examplesTitle: "Second conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I won\\ the lottery, I \\would travel\\ the world.",
            tr: "Piyangoyu kazansam dünyayı gezerdim.",
            note: "hayal",
          },
          {
            en: "\\If she \\were\\ here, she \\would help\\ us.",
            tr: "Burada olsaydı bize yardım ederdi.",
            note: "were",
          },
          {
            en: "I \\would buy\\ a house \\if I had\\ enough savings.",
            tr: "Yeterli birikimim olsa ev alırdım.",
            note: "ters düzen",
          },
          {
            en: "\\If it didn't rain\\, we \\could\\ have a picnic.",
            tr: "Yağmur yağmasa piknik yapabilirdik.",
            note: "could",
          },
          {
            en: "What \\would you do\\ \\if you lost\\ your job?",
            tr: "İşini kaybetsen ne yapardın?",
            note: "soru",
          },
          {
            en: "\\If I were you\\, I \\wouldn't worry\\.",
            tr: "Senin yerinde olsam endişelenmezdim.",
            note: "tavsiye",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "73-ex-73-1-1",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt: '"İkinci Koşul" alt konusu hangi ana konuya aittir?',
      options: [
        "İkinci Koşul",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İkinci Koşul" başlığı altındadır.',
    },
    {
      id: "73-ex-73-1-2",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt: 'B1 seviyesindeki "İkinci Koşul" için doğru yaklaşım hangisidir?',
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
      id: "73-tf-73-1-1",
      subtopicId: "73-1",
      type: "true_false",
      prompt: '"İkinci Koşul" başlığı "İkinci Koşul" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İkinci Koşul" konusu altında işlenir.',
    },
    {
      id: "73-fb-73-1-1",
      subtopicId: "73-1",
      type: "fill_blank",
      prompt: '"İkinci Koşul" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "73-match-1",
      subtopicId: "73-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Second Conditional",
          right: "İkinci Koşul",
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
      id: "73-cw-1",
      subtopicId: "73-1",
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
      id: "73-listen-01",
      subtopicId: "73-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "If + Past Simple",
      answer: "If + Past Simple",
      acceptedAnswers: ["If + Past Simple", "if + past simple"],
    },
  ],
  quiz: [
    {
      id: "quiz-73-73-1-1",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt: '"İkinci Koşul" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "İkinci Koşul",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İkinci Koşul" başlığı altındadır.',
    },
    {
      id: "quiz-73-73-1-2",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt: 'B1 seviyesindeki "İkinci Koşul" için doğru yaklaşım hangisidir?',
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
      id: "quiz-73-73-1-3",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt: '"İkinci Koşul" çalışırken hangisi doğrudur?',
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
      id: "quiz-73-level",
      subtopicId: "73-1",
      type: "multiple_choice",
      prompt: '"İkinci Koşul" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "B1", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İkinci Koşul konusunu pekiştiren quiz. Başarılar.",
};
