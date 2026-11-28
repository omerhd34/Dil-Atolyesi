import type { TopicContent } from "@/data/grammar/types";

export const topicContent94: TopicContent = {
  topicId: "94",
  level: "B1",
  title: "Deyimsel Fiiller",
  titleEng: "Phrasal Verbs",
  titleEx: "Look After, Give Up, Turn On, Phrasal Verbs",
  intro:
    "Bu bölümde günlük dilde sık kullanılan **deyimsel phrasal verb** kalıplarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "94-1",
        title: "Deyimsel Fiiller",
        titleEn: "Phrasal Verbs",
        paragraphs: [
          "Phrasal verb fiil + edat/zarf; anlamı çoğu zaman tek kelimelik karşılığından farklıdır: **\\look after\\** = bakmak, **\\give up\\** = bırakmak.",
          "Bağlam cümle anlamını belirler; aynı fiil farklı edatlarla farklı anlamlar taşır.",
          "Yeni öğrendiğin her phrasal verbi tam cümle içinde kullan.",
          "Günlük rutininden üç phrasal verb seç ve cümle kur.",
        ],
        examplesTitle: "Deyimsel phrasal verb",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Can you \\look after\\ my cat?",
            tr: "Kedime bakabilir misin?",
            note: "look after",
          },
          {
            en: "He \\gave up\\ sweets for a month.",
            tr: "Bir ay tatlıyı bıraktı.",
            note: "give up",
          },
          {
            en: "Please \\turn off\\ the lights.",
            tr: "Lütfen ışıkları kapat.",
            note: "turn off",
          },
          {
            en: "I \\ran into\\ an old friend.",
            tr: "Eski bir arkadaşa rastladım.",
            note: "run into",
          },
          {
            en: "She \\took up\\ yoga last year.",
            tr: "Geçen yıl yogaya başladı.",
            note: "take up",
          },
          {
            en: "They \\put off\\ the meeting.",
            tr: "Toplantıyı ertelediler.",
            note: "put off",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "94-ex-94-1-1",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"Deyimsel Fiiller" alt konusu hangi ana konuya aittir?',
      options: [
        "Deyimsel Fiiller",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Deyimsel Fiiller" başlığı altındadır.',
    },
    {
      id: "94-ex-94-1-2",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Deyimsel Fiiller" için doğru yaklaşım hangisidir?',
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
      id: "94-tf-94-1-1",
      subtopicId: "94-1",
      type: "true_false",
      prompt:
        '"Deyimsel Fiiller" başlığı "Deyimsel Fiiller" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Deyimsel Fiiller" konusu altında işlenir.',
    },
    {
      id: "94-fb-94-1-1",
      subtopicId: "94-1",
      type: "fill_blank",
      prompt: '"Deyimsel Fiiller" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "94-match-1",
      subtopicId: "94-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Phrasal Verbs",
          right: "Deyimsel Fiiller",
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
      id: "94-cw-1",
      subtopicId: "94-1",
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
      id: "94-listen-01",
      subtopicId: "94-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Look After",
      answer: "Look After",
      acceptedAnswers: ["Look After", "look after"],
    },
  ],
  quiz: [
    {
      id: "quiz-94-94-1-1",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"Deyimsel Fiiller" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Deyimsel Fiiller",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "Deyimsel Fiiller" başlığı altındadır.',
    },
    {
      id: "quiz-94-94-1-2",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Deyimsel Fiiller" için doğru yaklaşım hangisidir?',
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
      id: "quiz-94-94-1-3",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"Deyimsel Fiiller" çalışırken hangisi doğrudur?',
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
      id: "quiz-94-level",
      subtopicId: "94-1",
      type: "multiple_choice",
      prompt: '"Deyimsel Fiiller" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "B1", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Deyimsel Fiiller konusunu pekiştiren quiz. Başarılar.",
};
