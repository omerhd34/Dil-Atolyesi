import type { TopicContent } from "@/data/grammar/types";

export const topicContent205: TopicContent = {
  topicId: "205",
  level: "C2",
  title: "İleri Eşdizim Kalıpları",
  titleEng: "Advanced Collocational Patterns",
  titleEx: "Collocations, Strong, Weak",
  intro:
    "Bu bölümde **İleri Eşdizim Kalıpları** konusunda **\\Collocations\\**, **\\Strong\\**, **\\Weak\\** kullanarak bağlama göre anlam ve üslup seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "205-1",
        title: "İleri Eşdizim Kalıpları",
        titleEn: "Advanced Collocational Patterns",
        paragraphs: [
          "**İleri Eşdizim Kalıpları** ****\\Collocations\\**, **\\Strong\\**, **\\Weak\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Collocations\\**, birinde **\\Weak\\** farkını hissettir.",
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
            en: "Strong \\collocations\\ sound native immediately.",
            tr: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
            note: "Collocations",
          },
          {
            en: "Weak \\collocations\\ still communicate but feel off.",
            tr: "Zayıf eşdizimler anlaşılır ama yapay durur.",
            note: "Collocations",
          },
          {
            en: "\\Strong\\ collocations pair common verbs with nouns.",
            tr: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
            note: "Strong",
          },
          {
            en: "She has a \\strong\\ grasp of idioms.",
            tr: "Deyimlere güçlü bir hâkimiyeti var.",
            note: "Strong",
          },
          {
            en: "\\Weak\\ tea pairs naturally in English collocations.",
            tr: "Weak tea İngilizcede doğal bir eşdizimdir.",
            note: "Weak",
          },
          {
            en: "Avoid \\weak\\ verb–noun pairs in formal drafts.",
            tr: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
            note: "Weak",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "205-ex-205-1-1",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"İleri Eşdizim Kalıpları" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Eşdizim Kalıpları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Eşdizim Kalıpları" başlığı altındadır.',
    },
    {
      id: "205-ex-205-1-2",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Eşdizim Kalıpları" için doğru yaklaşım hangisidir?',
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
      id: "205-tf-205-1-1",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"İleri Eşdizim Kalıpları" başlığı "İleri Eşdizim Kalıpları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Eşdizim Kalıpları" konusu altında işlenir.',
    },
    {
      id: "205-fb-205-1-1",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt: '"İleri Eşdizim Kalıpları" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "205-match-1",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Collocational Patterns",
          right: "İleri Eşdizim Kalıpları",
        },
        {
          left: "C2 level",
          right: "C2 seviyesi",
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
      id: "205-cw-1",
      subtopicId: "205-1",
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
      id: "205-listen-01",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Collocations",
      answer: "Collocations",
      acceptedAnswers: ["Collocations", "collocations"],
    },
  ],
  quiz: [
    {
      id: "quiz-205-205-1-1",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"İleri Eşdizim Kalıpları" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Eşdizim Kalıpları",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Eşdizim Kalıpları" başlığı altındadır.',
    },
    {
      id: "quiz-205-205-1-2",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Eşdizim Kalıpları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-205-205-1-3",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"İleri Eşdizim Kalıpları" çalışırken hangisi doğrudur?',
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
      id: "quiz-205-level",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"İleri Eşdizim Kalıpları" konusu hangi seviyeye aittir?',
      options: ["C2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Eşdizim Kalıpları konusunu pekiştiren quiz. Başarılar.",
};
