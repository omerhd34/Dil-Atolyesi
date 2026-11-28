import type { TopicContent } from "@/data/grammar/types";

export const topicContent198: TopicContent = {
  topicId: "198",
  level: "C2",
  title: "İma ve Önvarsayım",
  titleEng: "Implicature and Presupposition",
  titleEx: "Implicature, Presupposition, Grice",
  intro:
    "Bu bölümde **İma ve Önvarsayım** konusunda **\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** kullanarak bağlama göre anlam ve üslup seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "198-1",
        title: "İma ve Önvarsayım",
        titleEn: "Implicature and Presupposition",
        paragraphs: [
          "**İma ve Önvarsayım** ****\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Implicature\\**, birinde **\\Grice\\** farkını hissettir.",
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
            en: "\\Implicature\\ — Saying 'Some students passed' implicates not all did.",
            tr: "'Bazı öğrenciler geçti' demek hepsinin geçmediğini implicature yapar.",
            note: "Implicature",
          },
          {
            en: "Conversational \\implicature\\ fills gaps politely.",
            tr: "Söylem içi implicature boşlukları kibarca doldurur.",
            note: "Implicature",
          },
          {
            en: "\\Presupposition\\ — Again presupposes something happened before.",
            tr: "Again bir şeyin daha önce olduğunu varsayar.",
            note: "Presupposition",
          },
          {
            en: "Questions can smuggle \\presupposition\\ in.",
            tr: "Sorular varsayımı içeri sızdırabilir.",
            note: "Presupposition",
          },
          {
            en: "\\Grice\\'s maxims explain cooperative conversation.",
            tr: "Grice ilkeleri işbirlikçi konuşmayı açıklar.",
            note: "Grice",
          },
          {
            en: "Flouting a \\Grice\\ maxim can create humour.",
            tr: "Grice ilkesini ihlal etmek mizah yaratabilir.",
            note: "Grice",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "198-ex-198-1-1",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"İma ve Önvarsayım" alt konusu hangi ana konuya aittir?',
      options: [
        "İma ve Önvarsayım",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İma ve Önvarsayım" başlığı altındadır.',
    },
    {
      id: "198-ex-198-1-2",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İma ve Önvarsayım" için doğru yaklaşım hangisidir?',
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
      id: "198-tf-198-1-1",
      subtopicId: "198-1",
      type: "true_false",
      prompt:
        '"İma ve Önvarsayım" başlığı "İma ve Önvarsayım" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İma ve Önvarsayım" konusu altında işlenir.',
    },
    {
      id: "198-fb-198-1-1",
      subtopicId: "198-1",
      type: "fill_blank",
      prompt: '"İma ve Önvarsayım" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "198-match-1",
      subtopicId: "198-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Implicature and Presupposition",
          right: "İma ve Önvarsayım",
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
      id: "198-cw-1",
      subtopicId: "198-1",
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
      id: "198-listen-01",
      subtopicId: "198-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Implicature",
      answer: "Implicature",
      acceptedAnswers: ["Implicature", "implicature"],
    },
  ],
  quiz: [
    {
      id: "quiz-198-198-1-1",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"İma ve Önvarsayım" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "İma ve Önvarsayım",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İma ve Önvarsayım" başlığı altındadır.',
    },
    {
      id: "quiz-198-198-1-2",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İma ve Önvarsayım" için doğru yaklaşım hangisidir?',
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
      id: "quiz-198-198-1-3",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"İma ve Önvarsayım" çalışırken hangisi doğrudur?',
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
      id: "quiz-198-level",
      subtopicId: "198-1",
      type: "multiple_choice",
      prompt: '"İma ve Önvarsayım" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "C2"],
      correctIndex: 3,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İma ve Önvarsayım konusunu pekiştiren quiz. Başarılar.",
};
