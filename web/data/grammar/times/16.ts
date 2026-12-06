import type { TopicContent } from "@/data/grammar/types";

export const topicContent16: TopicContent = {
  topicId: "16",
  level: "A1",
  title: "Geniş Zaman",
  titleEng: "Present Simple",
  titleEx: "Do, Does, V1, Always, Usually",
  intro:
    "Bu bölümde **geniş zaman (Present Simple)** yapısını; alışkanlık, genel gerçek ve düzenli tekrarlar için **\\do\\**, **\\does\\**, fiilin **V1** biçimi ve **\\always\\**, **\\usually\\** gibi sıklık zarflarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "16-1",
        title: "Geniş Zaman",
        titleEn: "Present Simple",
        paragraphs: [
          "Geniş zaman (**Present Simple**) alışkanlıkları, genel doğruları ve zamanlaması düzenli tekrarları anlatır. Olumlu cümlede çoğu özne ile fiil **V1** (mastar) kalır: **\\I work.\\** **\\They live in Ankara.\\**",
          "**\\He\\**, **\\she\\**, **\\it\\** ile olumluda fiile **\\-s\\** veya **\\-es\\** eklenir: **\\She works\\**, **\\He watches TV.\\** Olumsuz ve soruda **\\do\\** / **\\does\\** yardımcı fiil devreye girer; asıl fiil yine V1 kalır: **\\I don't work.\\** **\\Does she work?\\** — **\\Yes, she does.\\**",
          "Sıklık zarfları (**\\always\\**, **\\usually\\**, **\\often\\**…) geniş zamanla sık eşleşir; çoğu **\\be\\** dışındaki fiillerde **özne ile fiil arasına** veya fiilden **hemen önce** gelir: **\\I usually get up early.\\** (Ayrıntılı sıra 17. konuda pekiştirilir.)",
          "Şu an olan bir eylem için geniş zaman değil **şimdiki zaman** gerekir; «her gün», «genelde», «hep» gibi ipuçlarında geniş zamanı seç. Günlük rutinini beş cümleyle İngilizce yazmayı dene.",
        ],
        examplesTitle: "Geniş zaman",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\work\\ in a hospital.",
            tr: "Bir hastanede çalışırım.",
            note: "I/You/We/They → V1",
          },
          {
            en: "She \\works\\ from home.",
            tr: "Evden çalışır.",
            note: "He/She/It → V1+s",
          },
          {
            en: "We \\don't\\ eat meat.",
            tr: "Et yemeyiz.",
            note: "don't + V1",
          },
          {
            en: "\\Does\\ he \\play\\ football?",
            tr: "Futbol oynar mı?",
            note: "Does … V1?",
          },
          {
            en: "They \\usually\\ walk to school.",
            tr: "Genelde okula yürüyerek giderler.",
            note: "usually",
          },
          {
            en: "The sun \\rises\\ in the east.",
            tr: "Güneş doğudan doğar.",
            note: "genel gerçek",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "16-ex-16-1-1",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Geniş Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Geniş Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Geniş Zaman" başlığı altındadır.',
    },
    {
      id: "16-tf-16-1-1",
      subtopicId: "16-1",
      type: "true_false",
      prompt: '"Geniş Zaman" başlığı "Geniş Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Geniş Zaman" konusu altında işlenir.',
    },
    {
      id: "16-fb-16-1-1",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt: '"Geniş Zaman" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "16-match-1",
      subtopicId: "16-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Present Simple",
          right: "Geniş Zaman",
        },
        {
          left: "A1 level",
          right: "A1 seviyesi",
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
      id: "16-cw-1",
      subtopicId: "16-1",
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
      id: "16-listen-01",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Present Simple",
      answer: "Present Simple",
      acceptedAnswers: ["Present Simple", "present simple"],
    },
  ],
  quiz: [
    {
      id: "quiz-16-16-1-1",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Geniş Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Geniş Zaman",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Geniş Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-16-16-1-2",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: 'A1 seviyesindeki "Geniş Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-16-16-1-3",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Geniş Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-16-level",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Geniş Zaman" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "A1", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Geniş Zaman konusunu pekiştiren quiz. Başarılar.",
};
