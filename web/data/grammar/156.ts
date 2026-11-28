import type { TopicContent } from "@/data/grammar/types";

export const topicContent156: TopicContent = {
  topicId: "156",
  level: "C1",
  title: "İleri Ettirgen Yapılar",
  titleEng: "Advanced Causative Structures",
  titleEx: "Have Done, Get Done, Causative Patterns",
  intro:
    "Bu bölümde **İleri Ettirgen Yapılar** konusunda **\\Have Done\\**, **\\Get Done\\**, **\\Causative Patterns\\** kullanarak edilgen ve ettirgen yapıları öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "156-1",
        title: "İleri Ettirgen Yapılar",
        titleEn: "Advanced Causative Structures",
        paragraphs: [
          "**İleri Ettirgen Yapılar** ****\\Have Done\\**, **\\Get Done\\**, **\\Causative Patterns\\**** özneyi eylemden çok sürece taşır.",
          "**\\Advanced Passive\\** / **\\Impersonal Passive\\** (ör. **\\It is said that…\\**) raporlarda sıktır. **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** tamamlama kalıplarıdır.",
          "**\\Has Been Done\\** / **\\Had Been Built\\** perfect pasif zinciri kurar. **\\Have Done\\** / **\\Get Done\\** ettirgen varyantlardır.",
          "Haber cümlesi: aktifi pasife çevir; **\\Have Done\\** ile özne bilinmiyorsa impersonel kullan.",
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
            en: "\\Have Done\\ — I had the mechanic check the brakes.",
            tr: "Frenleri kontrol ettirmek için tamirciye verdim.",
            note: "causative",
          },
          {
            en: "\\Have Done\\ — We will have the documents translated by Friday.",
            tr: "Belgeleri Cuma'ya kadar çevirtiriz.",
            note: "Have Done",
          },
          {
            en: "\\Get Done\\ — I need to get my hair done before the interview.",
            tr: "Görüşmeden önce saçımı yaptırmam lazım.",
            note: "Get Done",
          },
          {
            en: "\\Get Done\\ — They got the roof repaired after the hail.",
            tr: "Dolu sonrası çatıyı onarttılar.",
            note: "Get Done",
          },
          {
            en: "\\Causative Patterns\\ — She made him rewrite the whole paragraph.",
            tr: "Tüm paragrafı yeniden yazmasını sağladı.",
            note: "Causative Patterns",
          },
          {
            en: "\\Causative Patterns\\ — Let me have them send the invoice again.",
            tr: "Faturayı yeniden göndermelerini sağlayayım.",
            note: "Causative Patterns",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "156-ex-156-1-1",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Ettirgen Yapılar",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Ettirgen Yapılar" başlığı altındadır.',
    },
    {
      id: "156-ex-156-1-2",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Ettirgen Yapılar" için doğru yaklaşım hangisidir?',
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
      id: "156-tf-156-1-1",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"İleri Ettirgen Yapılar" başlığı "İleri Ettirgen Yapılar" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Ettirgen Yapılar" konusu altında işlenir.',
    },
    {
      id: "156-fb-156-1-1",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: '"İleri Ettirgen Yapılar" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "156-match-1",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Causative Structures",
          right: "İleri Ettirgen Yapılar",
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
      id: "156-cw-1",
      subtopicId: "156-1",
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
      id: "156-listen-01",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Have Done",
      answer: "Have Done",
      acceptedAnswers: ["Have Done", "have done"],
    },
  ],
  quiz: [
    {
      id: "quiz-156-156-1-1",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "İleri Ettirgen Yapılar",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İleri Ettirgen Yapılar" başlığı altındadır.',
    },
    {
      id: "quiz-156-156-1-2",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Ettirgen Yapılar" için doğru yaklaşım hangisidir?',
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
      id: "quiz-156-156-1-3",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" çalışırken hangisi doğrudur?',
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
      id: "quiz-156-level",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt: '"İleri Ettirgen Yapılar" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "C1", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Ettirgen Yapılar konusunu pekiştiren quiz. Başarılar.",
};
