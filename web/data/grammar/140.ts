import type { TopicContent } from "@/data/grammar/types";

export const topicContent140: TopicContent = {
  topicId: "140",
  level: "B2",
  title: "İleri Bağlayıcı İfadeler",
  titleEng: "Advanced Linking Words",
  titleEx: "Nevertheless, Moreover, Conversely, Hence",
  intro:
    "Bu bölümde **İleri Bağlayıcı İfadeler** konusunda **\\Nevertheless\\**, **\\Moreover\\**, **\\Conversely\\** ve **\\Hence\\** yapılarını kullanarak paragraf ve konuşma akışında bağlayıcı ifadeleri öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "140-1",
        title: "İleri Bağlayıcı İfadeler",
        titleEn: "Advanced Linking Words",
        paragraphs: [
          "**İleri Bağlayıcı İfadeler** ****\\Nevertheless\\**, **\\Moreover\\**, **\\Conversely\\**, **\\Hence\\**** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Nevertheless\\**, sonuçta **\\Hence\\** kullan.",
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
            en: "It was expensive. \\Nevertheless\\, we bought it.",
            tr: "Pahalıydı. Buna rağmen satın aldık.",
            note: "zıtlık",
          },
          {
            en: "She is talented. \\Moreover\\, she works hard.",
            tr: "Yetenekli. Üstelik çok çalışıyor.",
            note: "ek argüman",
          },
          {
            en: "Urban life is noisy. \\Conversely\\, villages are quiet.",
            tr: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
            note: "karşıt yön",
          },
          {
            en: "Demand rose; \\hence\\ the price increase.",
            tr: "Talep arttı; bu yüzden fiyat yükseldi.",
            note: "resmî sonuç",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "140-ex-140-1-1",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"İleri Bağlayıcı İfadeler" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Bağlayıcı İfadeler",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Bağlayıcı İfadeler" başlığı altındadır.',
    },
    {
      id: "140-ex-140-1-2",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Bağlayıcı İfadeler" için doğru yaklaşım hangisidir?',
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
      id: "140-tf-140-1-1",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"İleri Bağlayıcı İfadeler" başlığı "İleri Bağlayıcı İfadeler" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Bağlayıcı İfadeler" konusu altında işlenir.',
    },
    {
      id: "140-fb-140-1-1",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt: '"İleri Bağlayıcı İfadeler" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "140-match-1",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Linking Words",
          right: "İleri Bağlayıcı İfadeler",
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
      id: "140-cw-1",
      subtopicId: "140-1",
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
      id: "140-listen-01",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Nevertheless",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless", "nevertheless"],
    },
  ],
  quiz: [
    {
      id: "quiz-140-140-1-1",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"İleri Bağlayıcı İfadeler" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Bağlayıcı İfadeler",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Bağlayıcı İfadeler" başlığı altındadır.',
    },
    {
      id: "quiz-140-140-1-2",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Bağlayıcı İfadeler" için doğru yaklaşım hangisidir?',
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
      id: "quiz-140-140-1-3",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"İleri Bağlayıcı İfadeler" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-140-level",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"İleri Bağlayıcı İfadeler" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "B2", "Seviye yok", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Bağlayıcı İfadeler konusunu pekiştiren quiz. Başarılar.",
};
