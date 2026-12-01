import type { TopicContent } from "@/data/grammar/types";

export const topicContent77: TopicContent = {
  topicId: "77",
  level: "B1",
  title: "Çıkarım Bildiren Modallar",
  titleEng: "Modals Expressing Deduction",
  titleEx: "Must, Can't, May, Might, Could",
  intro:
    "Bu bölümde **\\must\\**, **\\can't\\**, **\\may\\**, **\\might\\**, **\\could\\** ile **çıkarım ve tahmin** bildiren modal kullanımlarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "77-1",
        title: "Çıkarım Bildiren Modallar",
        titleEn: "Modals Expressing Deduction",
        paragraphs: [
          "Kanıta dayalı güçlü çıkarım: **\\must\\** (kesinlikle): **\\He must be tired.\\** Olumsuz güçlü red: **\\can't\\** / **\\cannot\\**: **\\She can't be at home; the lights are off.\\**",
          "Zayıf olasılık: **\\may\\**, **\\might\\**, **\\could\\**: **\\It might rain later.\\** Hepsi şimdiki tahmin için kullanılır.",
          "Anlam kayması: **\\must\\** zorunluluk değil, **kanıt → sonuç** bağı kurar. Bağlamdan hangi anlamın geçerli olduğunu seç.",
          "Kapıdaki ayakkabılara bakıp üç tahmin cümlesi yaz: biri **\\must\\**, biri **\\can't\\**, biri **\\might\\**.",
        ],
        examplesTitle: "Çıkarım modalları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\must be\\ the manager — everyone listens to him.",
            tr: "Kesin müdür — herkes onu dinliyor.",
            note: "must (çıkarım)",
          },
          {
            en: "She \\can't be\\ asleep; I hear her typing.",
            tr: "Uyuyor olamaz; yazı yazdığını duyuyorum.",
            note: "can't",
          },
          {
            en: "They \\might be\\ stuck in traffic.",
            tr: "Trafikte sıkışmış olabilirler.",
            note: "might",
          },
          {
            en: "It \\could rain\\ this evening.",
            tr: "Bu akşam yağmur yağabilir.",
            note: "could",
          },
          {
            en: "He \\may know\\ the answer.",
            tr: "Cevabı biliyor olabilir.",
            note: "may",
          },
          {
            en: "You \\must be\\ joking!",
            tr: "Şaka yapıyor olmalısın!",
            note: "must + şaşkınlık",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "77-ex-77-1-1",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"Çıkarım Bildiren Modallar" alt konusu hangi ana konuya aittir?',
      options: [
        "Çıkarım Bildiren Modallar",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Çıkarım Bildiren Modallar" başlığı altındadır.',
    },
    {
      id: "77-ex-77-1-2",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Çıkarım Bildiren Modallar" için doğru yaklaşım hangisidir?',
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
      id: "77-tf-77-1-1",
      subtopicId: "77-1",
      type: "true_false",
      prompt:
        '"Çıkarım Bildiren Modallar" başlığı "Çıkarım Bildiren Modallar" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Çıkarım Bildiren Modallar" konusu altında işlenir.',
    },
    {
      id: "77-fb-77-1-1",
      subtopicId: "77-1",
      type: "fill_blank",
      prompt: '"Çıkarım Bildiren Modallar" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "77-match-1",
      subtopicId: "77-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Modals Expressing Deduction",
          right: "Çıkarım Bildiren Modallar",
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
      id: "77-cw-1",
      subtopicId: "77-1",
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
      id: "77-listen-01",
      subtopicId: "77-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Must",
      answer: "Must",
      acceptedAnswers: ["Must", "must"],
    },
  ],
  quiz: [
    {
      id: "quiz-77-77-1-1",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"Çıkarım Bildiren Modallar" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Çıkarım Bildiren Modallar",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "Çıkarım Bildiren Modallar" başlığı altındadır.',
    },
    {
      id: "quiz-77-77-1-2",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Çıkarım Bildiren Modallar" için doğru yaklaşım hangisidir?',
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
      id: "quiz-77-77-1-3",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"Çıkarım Bildiren Modallar" çalışırken hangisi doğrudur?',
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
      id: "quiz-77-level",
      subtopicId: "77-1",
      type: "multiple_choice",
      prompt: '"Çıkarım Bildiren Modallar" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "B1", "Belirsiz"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Çıkarım Bildiren Modallar konusunu pekiştiren quiz. Başarılar.",
};
