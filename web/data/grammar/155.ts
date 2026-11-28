import type { TopicContent } from "@/data/grammar/types";

export const topicContent155: TopicContent = {
  topicId: "155",
  level: "C1",
  title: "Karmaşık Aktarım Yapıları",
  titleEng: "Complex Reporting Structures",
  titleEx: "Reported Speech, Patterns, That-Clause",
  intro:
    "Bu bölümde **Karmaşık Aktarım Yapıları** konusunda **\\Reported Speech\\**, **\\Patterns\\**, **\\That-Clause\\** kullanarak dolaylı anlatımda zaman uyumunu öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "155-1",
        title: "Karmaşık Aktarım Yapıları",
        titleEn: "Complex Reporting Structures",
        paragraphs: [
          "**Karmaşık Aktarım Yapıları** ****\\Reported Speech\\**, **\\Patterns\\**, **\\That-Clause\\**** başkasının sözünü aktarırken zaman ve deiksi kaydırır.",
          "**\\Reported Speech\\** giriş fiili geçmişteyse zaman bir adım geri gider. **\\That-Clause\\** içerik taşır.",
          "**\\Patterns\\** sabit aktarım kalıplarıdır (advise + to, suggest + -ing). Liste halinde öğrenmek hatayı azaltır.",
          "Doğrudan alıntıyı rapora çevir; **\\Reported Speech\\** ile bir **\\that\\** yan cümlesi kullan.",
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
            en: "\\Reported Speech\\ — She said she was tired and wanted to leave.",
            tr: "Yorgun olduğunu ve ayrılmak istediğini söyledi.",
            note: "Reported Speech",
          },
          {
            en: "\\Reported Speech\\ — He asked whether we had finished the report.",
            tr: "Raporu bitirip bitirmediğimizi sordu.",
            note: "Reported Speech",
          },
          {
            en: "\\Patterns\\ — This verb pattern takes a gerund, not an infinitive.",
            tr: "Bu fiil kalıbı infinitive değil gerund alır.",
            note: "Patterns",
          },
          {
            en: "Memorise common \\patterns\\ to avoid careless mistakes.",
            tr: "Dikkatsiz hataları önlemek için yaygın kalıpları ezberle.",
            note: "Patterns",
          },
          {
            en: "\\That-Clause\\ — The fact that she resigned surprised everyone.",
            tr: "İstifa ettiği gerçeği herkesi şaşırttı.",
            note: "That-Clause",
          },
          {
            en: "\\That-Clause\\ — I hope that you will reconsider.",
            tr: "Yeniden düşünmeni umuyorum.",
            note: "That-Clause",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "155-ex-155-1-1",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt: '"Karmaşık Aktarım Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Karmaşık Aktarım Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Karmaşık Aktarım Yapıları" başlığı altındadır.',
    },
    {
      id: "155-ex-155-1-2",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "Karmaşık Aktarım Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "155-tf-155-1-1",
      subtopicId: "155-1",
      type: "true_false",
      prompt:
        '"Karmaşık Aktarım Yapıları" başlığı "Karmaşık Aktarım Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Karmaşık Aktarım Yapıları" konusu altında işlenir.',
    },
    {
      id: "155-fb-155-1-1",
      subtopicId: "155-1",
      type: "fill_blank",
      prompt: '"Karmaşık Aktarım Yapıları" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "155-match-1",
      subtopicId: "155-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Complex Reporting Structures",
          right: "Karmaşık Aktarım Yapıları",
        },
        {
          left: "C1 level",
          right: "C1 seviyesi",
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
      id: "155-cw-1",
      subtopicId: "155-1",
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
      id: "155-listen-01",
      subtopicId: "155-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Reported Speech",
      answer: "Reported Speech",
      acceptedAnswers: ["Reported Speech", "reported speech"],
    },
  ],
  quiz: [
    {
      id: "quiz-155-155-1-1",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt: '"Karmaşık Aktarım Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Karmaşık Aktarım Yapıları",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Karmaşık Aktarım Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-155-155-1-2",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "Karmaşık Aktarım Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-155-155-1-3",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt: '"Karmaşık Aktarım Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-155-level",
      subtopicId: "155-1",
      type: "multiple_choice",
      prompt: '"Karmaşık Aktarım Yapıları" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "C1"],
      correctIndex: 3,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Karmaşık Aktarım Yapıları konusunu pekiştiren quiz. Başarılar.",
};
