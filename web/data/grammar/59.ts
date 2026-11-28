import type { TopicContent } from "@/data/grammar/types";

export const topicContent59: TopicContent = {
  topicId: "59",
  level: "A2",
  title: "Soru Eklentileri",
  titleEng: "Question Tags",
  titleEx: "Isn't He, Aren't You, You're Late Aren't You, Tags",
  intro:
    "Bu bölümde **soru eklentilerini** (tag questions) onay istemek ve **kısa diyalog** kurmak için kullanmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "59-1",
        title: "Soru Eklentileri",
        titleEn: "Question Tags",
        paragraphs: [
          "Olumlu cümle + **olumsuz eklenti**: **\\You're tired, aren't you?\\** Olumsuz cümle + **olumlu eklenti**: **\\She isn't here, is she?\\**",
          "Eklentide **özne zamirine** dönülür; **\\am\\** → **\\aren't I?\\** (çoğu lehçede).",
          "Şimdiki zamanda **\\be\\** kısaltılır; **\\will\\**, **\\can\\** modalden sonra gelir.",
          "Beş duygu veya durum cümlesine uygun tag ekle.",
        ],
        examplesTitle: "Question tags",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You're coming, \\aren't you\\?",
            tr: "Geliyorsun, değil mi?",
            note: "olumlu → aren't",
          },
          {
            en: "She doesn't like tea, \\does she\\?",
            tr: "Çay sevmez, değil mi?",
            note: "olumsuz → does",
          },
          {
            en: "We can start now, \\can't we\\?",
            tr: "Şimdi başlayabiliriz, değil mi?",
            note: "can → can't",
          },
          {
            en: "They weren't late, \\were they\\?",
            tr: "Geç kalmadılar, değil mi?",
            note: "were → weren't",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "59-ex-59-1-1",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt: '"Soru Eklentileri" alt konusu hangi ana konuya aittir?',
      options: [
        "Soru Eklentileri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Soru Eklentileri" başlığı altındadır.',
    },
    {
      id: "59-ex-59-1-2",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Soru Eklentileri" için doğru yaklaşım hangisidir?',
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
      id: "59-tf-59-1-1",
      subtopicId: "59-1",
      type: "true_false",
      prompt:
        '"Soru Eklentileri" başlığı "Soru Eklentileri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Soru Eklentileri" konusu altında işlenir.',
    },
    {
      id: "59-fb-59-1-1",
      subtopicId: "59-1",
      type: "fill_blank",
      prompt: '"Soru Eklentileri" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "59-match-1",
      subtopicId: "59-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Question Tags",
          right: "Soru Eklentileri",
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
      id: "59-cw-1",
      subtopicId: "59-1",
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
      id: "59-listen-01",
      subtopicId: "59-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Isn",
      answer: "Isn",
      acceptedAnswers: ["Isn", "isn"],
    },
  ],
  quiz: [
    {
      id: "quiz-59-59-1-1",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt: '"Soru Eklentileri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Soru Eklentileri",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "Soru Eklentileri" başlığı altındadır.',
    },
    {
      id: "quiz-59-59-1-2",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Soru Eklentileri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-59-59-1-3",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt: '"Soru Eklentileri" çalışırken hangisi doğrudur?',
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
      id: "quiz-59-level",
      subtopicId: "59-1",
      type: "multiple_choice",
      prompt: '"Soru Eklentileri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "A2"],
      correctIndex: 3,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Soru Eklentileri konusunu pekiştiren quiz. Başarılar.",
};
