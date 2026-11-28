import type { TopicContent } from "@/data/grammar/types";

export const topicContent134: TopicContent = {
  topicId: "134",
  level: "B2",
  title: "İleri Artikel Kullanımı",
  titleEng: "Advanced Articles",
  titleEx: "Zero Article, The, Generic, Geographical Names",
  intro:
    "Bu bölümde **İleri Artikel Kullanımı** konusunda **\\Zero Article\\**, **\\The\\**, **\\Generic\\** ve **\\Geographical Names\\** yapılarını kullanarak belirlilik ve artikel seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "134-1",
        title: "İleri Artikel Kullanımı",
        titleEn: "Advanced Articles",
        paragraphs: [
          "**İleri Artikel Kullanımı** ****\\Zero Article\\**, **\\The\\**, **\\Generic\\**, **\\Geographical Names\\**** ile belirlilik, genellik ve özgüllük ayrımını yapar.",
          "**\\Zero Article\\** soyut ve genel kavramlarda sık görülür. **\\The\\** dinleyicinin bildiği nesneyi işaret eder. **\\Generic\\** tür anlatır.",
          "**\\Geographical Names\\** / **\\Unique Reference\\** kuralları istisna listesi ister; atlas örnekleriyle pekiştir.",
          "Beş isim seç: bazılarına **\\the\\**, bazılarına sıfır artikel uygula; **\\Zero Article\\** gerekçesini not et.",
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
            en: "\\Life\\ is unpredictable.",
            tr: "Hayat öngörülemezdir.",
            note: "soyut/genel → artikel yok",
          },
          {
            en: "\\The\\ sun rises in the east.",
            tr: "Güneş doğudan doğar.",
            note: "tekil/tekil tür → the",
          },
          {
            en: "\\A tiger\\ is a dangerous animal.",
            tr: "Kaplan tehlikeli bir hayvandır.",
            note: "türü temsil",
          },
          {
            en: "\\Mount Everest\\ is in Nepal.",
            tr: "Everest Dağı Nepal'dedir.",
            note: "dağ/lake → çoğu zaman artikel yok",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "134-ex-134-1-1",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"İleri Artikel Kullanımı" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Artikel Kullanımı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Artikel Kullanımı" başlığı altındadır.',
    },
    {
      id: "134-ex-134-1-2",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Artikel Kullanımı" için doğru yaklaşım hangisidir?',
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
      id: "134-tf-134-1-1",
      subtopicId: "134-1",
      type: "true_false",
      prompt:
        '"İleri Artikel Kullanımı" başlığı "İleri Artikel Kullanımı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Artikel Kullanımı" konusu altında işlenir.',
    },
    {
      id: "134-fb-134-1-1",
      subtopicId: "134-1",
      type: "fill_blank",
      prompt: '"İleri Artikel Kullanımı" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "134-match-1",
      subtopicId: "134-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Articles",
          right: "İleri Artikel Kullanımı",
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
      id: "134-cw-1",
      subtopicId: "134-1",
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
      id: "134-listen-01",
      subtopicId: "134-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Zero Article",
      answer: "Zero Article",
      acceptedAnswers: ["Zero Article", "zero article"],
    },
  ],
  quiz: [
    {
      id: "quiz-134-134-1-1",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"İleri Artikel Kullanımı" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "İleri Artikel Kullanımı",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İleri Artikel Kullanımı" başlığı altındadır.',
    },
    {
      id: "quiz-134-134-1-2",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Artikel Kullanımı" için doğru yaklaşım hangisidir?',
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
      id: "quiz-134-134-1-3",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"İleri Artikel Kullanımı" çalışırken hangisi doğrudur?',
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
      id: "quiz-134-level",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"İleri Artikel Kullanımı" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "B2", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Artikel Kullanımı konusunu pekiştiren quiz. Başarılar.",
};
