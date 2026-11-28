import type { TopicContent } from "@/data/grammar/types";

export const topicContent81: TopicContent = {
  topicId: "81",
  level: "B1",
  title: "Etken ve Edilgen Yapı",
  titleEng: "Active vs Passive Voice",
  titleEx: "Active Voice, Passive Voice",
  intro:
    "Bu bölümde **etken** ve **edilgen** cümleleri aynı olayı farklı odakla anlatarak karşılaştırmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "81-1",
        title: "Etken ve Edilgen Yapı",
        titleEn: "Active vs Passive Voice",
        paragraphs: [
          "Etken cümlede **fail öznedir**: **\\The chef cooked the meal.\\** Edilgende **nesne özne olur**: **\\The meal was cooked by the chef.\\**",
          "Bilim ve resmi metinlerde edilgen yaygındır çünkü süreç önemlidir, fail değil. Haberlerde «polis tutukladı» yerine «tutuklandı» benzeri.",
          "Aynı cümleyi etken ve edilgene çevirirken zaman ve **\\be\\** biçimine dikkat et; fiil her zaman **\\V3\\** olur.",
          "Bir olayı etken yaz, ardından edilgen karşılığını ekle; **\\by\\** ile faili belirt veya at.",
        ],
        examplesTitle: "Etken ve edilgen",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Someone \\stole\\ my wallet.",
            tr: "Birisi cüzdanımı çaldı.",
            note: "etken",
          },
          {
            en: "My wallet \\was stolen\\.",
            tr: "Cüzdanım çalındı.",
            note: "edilgen",
          },
          {
            en: "They \\are building\\ a new hospital.",
            tr: "Yeni bir hastane inşa ediyorlar.",
            note: "continuous active",
          },
          {
            en: "A new hospital \\is being built\\.",
            tr: "Yeni bir hastane inşa ediliyor.",
            note: "continuous passive",
          },
          {
            en: "The company \\employs\\ 200 people.",
            tr: "Şirket 200 kişi istihdam ediyor.",
            note: "etken",
          },
          {
            en: "200 people \\are employed\\ by the company.",
            tr: "200 kişi şirket tarafından istihdam ediliyor.",
            note: "by",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "81-ex-81-1-1",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"Etken ve Edilgen Yapı" alt konusu hangi ana konuya aittir?',
      options: [
        "Etken ve Edilgen Yapı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Etken ve Edilgen Yapı" başlığı altındadır.',
    },
    {
      id: "81-ex-81-1-2",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Etken ve Edilgen Yapı" için doğru yaklaşım hangisidir?',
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
      id: "81-tf-81-1-1",
      subtopicId: "81-1",
      type: "true_false",
      prompt:
        '"Etken ve Edilgen Yapı" başlığı "Etken ve Edilgen Yapı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Etken ve Edilgen Yapı" konusu altında işlenir.',
    },
    {
      id: "81-fb-81-1-1",
      subtopicId: "81-1",
      type: "fill_blank",
      prompt: '"Etken ve Edilgen Yapı" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "81-match-1",
      subtopicId: "81-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Active vs Passive Voice",
          right: "Etken ve Edilgen Yapı",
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
      id: "81-cw-1",
      subtopicId: "81-1",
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
      id: "81-listen-01",
      subtopicId: "81-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Active Voice",
      answer: "Active Voice",
      acceptedAnswers: ["Active Voice", "active voice"],
    },
  ],
  quiz: [
    {
      id: "quiz-81-81-1-1",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"Etken ve Edilgen Yapı" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Etken ve Edilgen Yapı",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Etken ve Edilgen Yapı" başlığı altındadır.',
    },
    {
      id: "quiz-81-81-1-2",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Etken ve Edilgen Yapı" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-81-81-1-3",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"Etken ve Edilgen Yapı" çalışırken hangisi doğrudur?',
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
      id: "quiz-81-level",
      subtopicId: "81-1",
      type: "multiple_choice",
      prompt: '"Etken ve Edilgen Yapı" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "B1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Etken ve Edilgen Yapı konusunu pekiştiren quiz. Başarılar.",
};
