import type { TopicContent } from "@/data/grammar/types";

export const topicContent28: TopicContent = {
  topicId: "28",
  level: "A2",
  title: "Geniş Zaman & Şimdiki Zaman",
  titleEng: "Present Simple vs. Present Continuous",
  titleEx: "Present Simple, Present Continuous, Always, Now",
  intro:
    "Bu bölümde **geniş zaman** ile **şimdiki zaman** arasındaki farkı; alışkanlık ve genel gerçek için **Present Simple**, «şu an» ve geçici durum için **Present Continuous** seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "28-1",
        title: "Geniş Zaman & Şimdiki Zaman",
        titleEn: "Present Simple vs. Present Continuous",
        paragraphs: [
          "**Present Simple** düzenli tekrar, alışkanlık ve genel doğrular: **\\I drink tea every morning.\\** **Present Continuous** konuşma anındaki eylem: **\\I'm drinking tea now.\\**",
          "**\\Always\\** çoğu zaman geniş zamanla gelir; şimdiki zamanla birleşince «sürekli oluyor, can sıkıcı» nuansı verebilir (**\\He's always complaining.\\** — ileri nüans). A1–A2’de önce temel ayrımı öğren.",
          "Zaman ipuçları: **\\every day\\**, **\\usually\\** → geniş zaman; **\\now\\**, **\\at the moment\\** → şimdiki zaman. «Bugün» bağlama göre her iki zaman da olabilir; cümledeki diğer kelimelere bak.",
          "Aynı fiille iki cümle yaz: biri alışkanlık, biri şu an. Sesli okuyup farkı hisset.",
        ],
        examplesTitle: "Karşılaştırma",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\work\\ in a bank. (habit)",
            tr: "Bir bankada çalışırım.",
            note: "Present Simple",
          },
          {
            en: "I \\am working\\ on a report \\now\\.",
            tr: "Şu an bir rapor üzerinde çalışıyorum.",
            note: "Present Continuous",
          },
          {
            en: "She \\usually\\ \\walks\\ to school.",
            tr: "Genelde okula yürüyerek gider.",
            note: "always / usually + Simple",
          },
          {
            en: "Look! It \\is raining\\.",
            tr: "Bak! Yağmur yağıyor.",
            note: "şu an + Continuous",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "28-ex-28-1-1",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        '"Geniş Zaman ve Şimdiki Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Geniş Zaman ve Şimdiki Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geniş Zaman ve Şimdiki Zaman" başlığı altındadır.',
    },
    {
      id: "28-ex-28-1-2",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Geniş Zaman ve Şimdiki Zaman" için doğru yaklaşım hangisidir?',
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
      id: "28-tf-28-1-1",
      subtopicId: "28-1",
      type: "true_false",
      prompt:
        '"Geniş Zaman ve Şimdiki Zaman" başlığı "Geniş Zaman ve Şimdiki Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geniş Zaman ve Şimdiki Zaman" konusu altında işlenir.',
    },
    {
      id: "28-fb-28-1-1",
      subtopicId: "28-1",
      type: "fill_blank",
      prompt:
        '"Geniş Zaman ve Şimdiki Zaman" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "28-match-1",
      subtopicId: "28-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Present Simple vs. Present Continuous",
          right: "Geniş Zaman ve Şimdiki Zaman",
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
      id: "28-cw-1",
      subtopicId: "28-1",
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
      id: "28-listen-01",
      subtopicId: "28-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Present Simple",
      answer: "Present Simple",
      acceptedAnswers: ["Present Simple", "present simple"],
    },
  ],
  quiz: [
    {
      id: "quiz-28-28-1-1",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        '"Geniş Zaman ve Şimdiki Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Geniş Zaman ve Şimdiki Zaman",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Geniş Zaman ve Şimdiki Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-28-28-1-2",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Geniş Zaman ve Şimdiki Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-28-28-1-3",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"Geniş Zaman ve Şimdiki Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-28-level",
      subtopicId: "28-1",
      type: "multiple_choice",
      prompt: '"Geniş Zaman ve Şimdiki Zaman" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "A2"],
      correctIndex: 3,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Geniş Zaman ve Şimdiki Zaman konusunu pekiştiren quiz. Başarılar.",
};
