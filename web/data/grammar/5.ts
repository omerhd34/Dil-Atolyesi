import type { TopicContent } from "@/data/grammar/types";

export const topicContent5: TopicContent = {
  topicId: "5",
  level: "A1",
  title: "İyelik Zamirleri",
  titleEng: "Possessive Pronouns",
  titleEx: "Mine, Yours, His, Hers, Ours, Theirs",
  intro:
    "Bu bölümde **\\Mine\\**, **\\Yours\\**, **\\His\\**, **\\Hers\\**, **\\Ours\\**, **\\Theirs\\** iyelik zamirlerini, Türkçe karşılıklarını ve bir şeyin kime ait olduğunu isim tekrarına gerek kalmadan nasıl ifade edeceğini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "5-1",
        title: "İyelik Zamirleri",
        titleEn: "Possessive Pronouns",
        paragraphs: [
          "İyelik **zamirleri** ismin yerine geçer; cümlede **tek başına** veya **\\be\\** fiilinden sonra kullanılır. **\\mine\\** = benimki, **\\yours\\** = seninki / sizinki, **\\theirs\\** = onlarınki. Yanında bir isim gelmez: **\\This book is mine.\\** (**\\mine book\\** denmez.)",
          "İyelik **sıfatı** ile **zamir** karıştırılmamalıdır. **\\my\\** + isim (**\\my phone\\**) bir arada; **\\mine\\** zaten ismin yerini tutar (**\\The phone is mine.\\**). Aynı ayrım **\\your\\** / **\\yours\\**, **\\our\\** / **\\ours\\**, **\\their\\** / **\\theirs\\** için de geçerlidir.",
          "**\\His\\** ve **\\hers\\** yalnızca kişilere özgüdür; **\\its\\** iyelik zamiri günlük İngilizcede neredeyse hiç kullanılmaz. Çoğu zaman **\\his\\** erkek, **\\hers\\** kadın için **onunki** anlamına gelir: **\\His is blue, hers is red.\\**",
          "Kısa cevaplarda iyelik zamiri çok iş görür. **\\Whose bag is this? — It's mine.\\** / **\\Is this yours? — No, it's theirs.\\** gibi diyaloglarda ismi tekrar etmeden cevap verirsin. Karttaki her satırı bir soru–cevap çiftiyle eşleştirmeyi dene.",
        ],
        examplesTitle: "İşlenecek kalıplar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Açıklama",
        },
        examples: [
          {
            en: "Mine",
            tr: "Benimki",
          },
          {
            en: "Yours",
            tr: "Seninki (veya Sizinki)",
          },
          {
            en: "His",
            tr: "Onunki (Erkek)",
          },
          {
            en: "Hers",
            tr: "Onunki (Kadın)",
          },
          {
            en: "Ours",
            tr: "Bizimki",
          },
          {
            en: "Theirs",
            tr: "Onlarınki",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "5-ex-5-1-1",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"İyelik Zamirleri" alt konusu hangi ana konuya aittir?',
      options: [
        "İyelik Zamirleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İyelik Zamirleri" başlığı altındadır.',
    },
    {
      id: "5-ex-5-1-2",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "İyelik Zamirleri" için doğru yaklaşım hangisidir?',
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
      id: "5-tf-5-1-1",
      subtopicId: "5-1",
      type: "true_false",
      prompt:
        '"İyelik Zamirleri" başlığı "İyelik Zamirleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İyelik Zamirleri" konusu altında işlenir.',
    },
    {
      id: "5-fb-5-1-1",
      subtopicId: "5-1",
      type: "fill_blank",
      prompt: '"İyelik Zamirleri" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "5-match-1",
      subtopicId: "5-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Possessive Pronouns",
          right: "İyelik Zamirleri",
        },
        {
          left: "A1 level",
          right: "A1 seviyesi",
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
      id: "5-cw-1",
      subtopicId: "5-1",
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
      id: "5-listen-01",
      subtopicId: "5-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Mine",
      answer: "Mine",
      acceptedAnswers: ["Mine", "mine"],
    },
  ],
  quiz: [
    {
      id: "quiz-5-5-1-1",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"İyelik Zamirleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "İyelik Zamirleri",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İyelik Zamirleri" başlığı altındadır.',
    },
    {
      id: "quiz-5-5-1-2",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "İyelik Zamirleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-5-5-1-3",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"İyelik Zamirleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-5-level",
      subtopicId: "5-1",
      type: "multiple_choice",
      prompt: '"İyelik Zamirleri" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "A1"],
      correctIndex: 3,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İyelik Zamirleri konusunu pekiştiren quiz. Başarılar.",
};
