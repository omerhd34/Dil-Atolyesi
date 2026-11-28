import type { TopicContent } from "@/data/grammar/types";

export const topicContent50: TopicContent = {
  topicId: "50",
  level: "A2",
  title: "Hareket Edatları",
  titleEng: "Prepositions of Movement",
  titleEx: "To, Into, Out Of, Across, Through, Along, Over",
  intro:
    "Bu bölümde **hareket edatlarını** (**\\to\\**, **\\into\\**, **\\out of\\**, **\\across\\**, **\\through\\** vb.) bir yerden bir yere gidişi betimlemek için kullanmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "50-1",
        title: "Hareket Edatları",
        titleEn: "Prepositions of Movement",
        paragraphs: [
          "**\\To\\** genel yön: **\\go to school\\**. **\\Into\\** içeri girme; **\\out of\\** dışarı çıkma.",
          "**\\Across\\** karşıdan karşıya; **\\through\\** bir şeyin içinden geçme; **\\along\\** boyunca; **\\over\\** üzerinden.",
          "Edat + isim; hareket fiili (**\\go\\**, **\\walk\\**, **\\run\\**) ile birlikte kullanılır.",
          "Evden okula gidişini tek paragrafta en az dört farklı hareket edatıyla anlat.",
        ],
        examplesTitle: "Movement prepositions",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She walked \\into\\ the room.",
            tr: "Odaya girdi.",
            note: "into",
          },
          {
            en: "He ran \\out of\\ the house.",
            tr: "Evden koşarak çıktı.",
            note: "out of",
          },
          {
            en: "We swam \\across\\ the river.",
            tr: "Nehrin karşısına yüzdük.",
            note: "across",
          },
          {
            en: "They drove \\through\\ the tunnel.",
            tr: "Tünelden geçtiler.",
            note: "through",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "50-ex-50-1-1",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Hareket Edatları" alt konusu hangi ana konuya aittir?',
      options: [
        "Hareket Edatları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Hareket Edatları" başlığı altındadır.',
    },
    {
      id: "50-ex-50-1-2",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Hareket Edatları" için doğru yaklaşım hangisidir?',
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
      id: "50-tf-50-1-1",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"Hareket Edatları" başlığı "Hareket Edatları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Hareket Edatları" konusu altında işlenir.',
    },
    {
      id: "50-fb-50-1-1",
      subtopicId: "50-1",
      type: "fill_blank",
      prompt: '"Hareket Edatları" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "50-match-1",
      subtopicId: "50-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Prepositions of Movement",
          right: "Hareket Edatları",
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
      id: "50-cw-1",
      subtopicId: "50-1",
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
      id: "50-listen-01",
      subtopicId: "50-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "To",
      answer: "To",
      acceptedAnswers: ["To", "to"],
    },
  ],
  quiz: [
    {
      id: "quiz-50-50-1-1",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Hareket Edatları" alt konusu hangi ana konuya aittir?',
      options: [
        "Hareket Edatları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Hareket Edatları" başlığı altındadır.',
    },
    {
      id: "quiz-50-50-1-2",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Hareket Edatları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-50-50-1-3",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Hareket Edatları" çalışırken hangisi doğrudur?',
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
      id: "quiz-50-level",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Hareket Edatları" konusu hangi seviyeye aittir?',
      options: ["A2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Hareket Edatları konusunu pekiştiren quiz. Başarılar.",
};
