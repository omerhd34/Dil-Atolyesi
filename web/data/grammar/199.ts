import type { TopicContent } from "@/data/grammar/types";

export const topicContent199: TopicContent = {
  topicId: "199",
  level: "C2",
  title: "Anlam Belirsizliği ve Giderilmesi",
  titleEng: "Ambiguity and Disambiguation",
  titleEx: "Ambiguity, Disambiguation, Scope",
  intro:
    "Bu bölümde **Anlam Belirsizliği ve Giderilmesi** konusunda **\\Ambiguity\\**, **\\Disambiguation\\**, **\\Scope\\** kullanarak bağlama göre anlam ve üslup seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "199-1",
        title: "Anlam Belirsizliği ve Giderilmesi",
        titleEn: "Ambiguity and Disambiguation",
        paragraphs: [
          "**Anlam Belirsizliği ve Giderilmesi** ****\\Ambiguity\\**, **\\Disambiguation\\**, **\\Scope\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Ambiguity\\**, birinde **\\Scope\\** farkını hissettir.",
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
            en: "\\Ambiguity\\ in headlines causes funny mistakes.",
            tr: "Başlıklardaki belirsizlik komik hatalara yol açar.",
            note: "Ambiguity",
          },
          {
            en: "Remove \\ambiguity\\ with one clear referent.",
            tr: "Belirsizliği tek net referansla gider.",
            note: "Ambiguity",
          },
          {
            en: "\\Disambiguation\\ often needs extra context.",
            tr: "Anlamı netleştirmek çoğu zaman ek bağlam ister.",
            note: "Disambiguation",
          },
          {
            en: "A comma can aid \\disambiguation\\.",
            tr: "Virgül anlamı netleştirmeye yardım eder.",
            note: "Disambiguation",
          },
          {
            en: "\\Scope\\ of negation changes the whole meaning.",
            tr: "Olumsuzluğun kapsamı tüm anlamı değiştirir.",
            note: "Scope",
          },
          {
            en: "Only sometimes has narrow \\scope\\.",
            tr: "Only bazen dar kapsama sahiptir.",
            note: "Scope",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "199-ex-199-1-1",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlam Belirsizliği ve Giderilmesi" alt konusu hangi ana konuya aittir?',
      options: [
        "Anlam Belirsizliği ve Giderilmesi",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Anlam Belirsizliği ve Giderilmesi" başlığı altındadır.',
    },
    {
      id: "199-ex-199-1-2",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "Anlam Belirsizliği ve Giderilmesi" için doğru yaklaşım hangisidir?',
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
      id: "199-tf-199-1-1",
      subtopicId: "199-1",
      type: "true_false",
      prompt:
        '"Anlam Belirsizliği ve Giderilmesi" başlığı "Anlam Belirsizliği ve Giderilmesi" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Anlam Belirsizliği ve Giderilmesi" konusu altında işlenir.',
    },
    {
      id: "199-fb-199-1-1",
      subtopicId: "199-1",
      type: "fill_blank",
      prompt:
        '"Anlam Belirsizliği ve Giderilmesi" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "199-match-1",
      subtopicId: "199-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Ambiguity and Disambiguation",
          right: "Anlam Belirsizliği ve Giderilmesi",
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
      id: "199-cw-1",
      subtopicId: "199-1",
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
      id: "199-listen-01",
      subtopicId: "199-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Ambiguity",
      answer: "Ambiguity",
      acceptedAnswers: ["Ambiguity", "ambiguity"],
    },
  ],
  quiz: [
    {
      id: "quiz-199-199-1-1",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlam Belirsizliği ve Giderilmesi" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Anlam Belirsizliği ve Giderilmesi",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "Anlam Belirsizliği ve Giderilmesi" başlığı altındadır.',
    },
    {
      id: "quiz-199-199-1-2",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "Anlam Belirsizliği ve Giderilmesi" için doğru yaklaşım hangisidir?',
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
      id: "quiz-199-199-1-3",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlam Belirsizliği ve Giderilmesi" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-199-level",
      subtopicId: "199-1",
      type: "multiple_choice",
      prompt:
        '"Anlam Belirsizliği ve Giderilmesi" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "C2", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Anlam Belirsizliği ve Giderilmesi konusunu pekiştiren quiz. Başarılar.",
};
