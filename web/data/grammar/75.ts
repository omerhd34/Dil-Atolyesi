import type { TopicContent } from "@/data/grammar/types";

export const topicContent75: TopicContent = {
  topicId: "75",
  level: "B1",
  title: "Koşul Cümlelerinin Karşılaştırılması",
  titleEng: "Zero, First, Second and Third Conditionals",
  titleEx: "Zero, First, Second, Third, Conditionals",
  intro:
    "Bu bölümde **sıfırıncı, birinci, ikinci ve üçüncü koşul** yapılarını anlam ve form açısından karşılaştırmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "75-1",
        title: "Koşul Cümlelerinin Karşılaştırılması",
        titleEn: "Zero, First, Second and Third Conditionals",
        paragraphs: [
          "**\\Zero conditional\\**: genel gerçek, **\\if\\** + **\\Present\\**, sonuç **\\Present\\**: **\\If you heat ice, it melts.\\**",
          "**\\First conditional\\**: olası gelecek, **\\if\\** + **\\Present\\**, **\\will\\**: **\\If it rains, I will stay home.\\**",
          "**\\Second\\** hayal (şimdi); **\\Third\\** geçmiş pişmanlık. Aynı **\\if\\** cümlesi farklı sonuçla tamamen farklı anlam üretir.",
          "Dört koşul türü için aynı konuda (ör. sınav) birer örnek cümle yaz.",
        ],
        examplesTitle: "Koşul türleri karşılaştırması",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If you mix\\ red and blue, you \\get\\ purple.",
            tr: "Kırmızı ile maviyi karıştırırsan mor elde edersin.",
            note: "zero",
          },
          {
            en: "\\If I pass\\ the exam, I \\will celebrate\\.",
            tr: "Sınavı geçersem kutlarım.",
            note: "first",
          },
          {
            en: "\\If I passed\\ the exam, I \\would be\\ happy.",
            tr: "Sınavı geçsem mutlu olurdum.",
            note: "second",
          },
          {
            en: "\\If I had passed\\, I \\would have celebrated\\.",
            tr: "Geçmiş olsaydı kutlamış olurdum.",
            note: "third",
          },
          {
            en: "\\Unless\\ you \\hurry\\, you \\will miss\\ the bus.",
            tr: "Acele etmezsen otobüsü kaçırırsın.",
            note: "unless ≈ first",
          },
          {
            en: "\\If I were\\ richer, I \\would donate\\ more.",
            tr: "Daha zengin olsam daha çok bağış yapardım.",
            note: "second",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "75-ex-75-1-1",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Koşul Cümlelerinin Karşılaştırılması" alt konusu hangi ana konuya aittir?',
      options: [
        "Koşul Cümlelerinin Karşılaştırılması",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Koşul Cümlelerinin Karşılaştırılması" başlığı altındadır.',
    },
    {
      id: "75-ex-75-1-2",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Koşul Cümlelerinin Karşılaştırılması" için doğru yaklaşım hangisidir?',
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
      id: "75-tf-75-1-1",
      subtopicId: "75-1",
      type: "true_false",
      prompt:
        '"Koşul Cümlelerinin Karşılaştırılması" başlığı "Koşul Cümlelerinin Karşılaştırılması" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Koşul Cümlelerinin Karşılaştırılması" konusu altında işlenir.',
    },
    {
      id: "75-fb-75-1-1",
      subtopicId: "75-1",
      type: "fill_blank",
      prompt:
        '"Koşul Cümlelerinin Karşılaştırılması" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "75-match-1",
      subtopicId: "75-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Zero, First, Second and Third Conditionals",
          right: "Koşul Cümlelerinin Karşılaştırılması",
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
      id: "75-cw-1",
      subtopicId: "75-1",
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
      id: "75-listen-01",
      subtopicId: "75-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Zero",
      answer: "Zero",
      acceptedAnswers: ["Zero", "zero"],
    },
  ],
  quiz: [
    {
      id: "quiz-75-75-1-1",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Koşul Cümlelerinin Karşılaştırılması" alt konusu hangi ana konuya aittir?',
      options: [
        "Koşul Cümlelerinin Karşılaştırılması",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Koşul Cümlelerinin Karşılaştırılması" başlığı altındadır.',
    },
    {
      id: "quiz-75-75-1-2",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Koşul Cümlelerinin Karşılaştırılması" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-75-75-1-3",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Koşul Cümlelerinin Karşılaştırılması" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-75-level",
      subtopicId: "75-1",
      type: "multiple_choice",
      prompt:
        '"Koşul Cümlelerinin Karşılaştırılması" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Koşul Cümlelerinin Karşılaştırılması konusunu pekiştiren quiz. Başarılar.",
};
