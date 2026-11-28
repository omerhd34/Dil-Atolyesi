import type { TopicContent } from "@/data/grammar/types";

export const topicContent74: TopicContent = {
  topicId: "74",
  level: "B1",
  title: "Üçüncü Koşul",
  titleEng: "Third Conditional",
  titleEx: "If + Past Perfect, Would Have + V3",
  intro:
    "Bu bölümde **\\if\\** + **\\Past Perfect\\**, **\\would have\\** + üçüncü hâl ile kurulan **üçüncü koşul** (geçmişte gerçekleşmemiş) yapısını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "74-1",
        title: "Üçüncü Koşul",
        titleEn: "Third Conditional",
        paragraphs: [
          "**\\Third conditional\\** geçmiş pişmanlık ve imkânsız geri dönüş: **\\If I had studied, I would have passed.\\** **\\If\\** → **\\had + V3\\**; sonuç → **\\would have + V3\\**.",
          "Türkçede «-seydi … -miş olurdu» çevirisi bu yapıya karşılık gelir. İki olay da artık değiştirilemez.",
          "**\\Could have\\** ve **\\might have\\** sonuç kısmında alternatif modal olabilir.",
          "Geçmişteki bir hatayı düşün; **\\Third conditional\\** ile iki cümle kur.",
        ],
        examplesTitle: "Third conditional",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I had known\\, I \\would have told\\ you.",
            tr: "Bilseydim sana söylerdim.",
            note: "bilgi yoktu",
          },
          {
            en: "She \\would have caught\\ the train \\if she had left\\ earlier.",
            tr: "Daha erken çıksaydı trene yetişirdi.",
            note: "ters düzen",
          },
          {
            en: "\\If they hadn't invited\\ us, we \\wouldn't have come\\.",
            tr: "Davet etmeselerdi gelmezdik.",
            note: "olumsuz",
          },
          {
            en: "I \\could have helped\\ \\if you had asked\\.",
            tr: "Sorsaydın yardım edebilirdim.",
            note: "could have",
          },
          {
            en: "\\If he had driven\\ carefully, he \\wouldn't have crashed\\.",
            tr: "Dikkatli sürmüş olsaydı kaza yapmazdı.",
            note: "neden-sonuç",
          },
          {
            en: "What \\would you have done\\ \\if you had been\\ me?",
            tr: "Benim yerimde olsaydın ne yapardın?",
            note: "soru",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "74-ex-74-1-1",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Üçüncü Koşul" alt konusu hangi ana konuya aittir?',
      options: [
        "Üçüncü Koşul",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Üçüncü Koşul" başlığı altındadır.',
    },
    {
      id: "74-ex-74-1-2",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: 'B1 seviyesindeki "Üçüncü Koşul" için doğru yaklaşım hangisidir?',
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
      id: "74-tf-74-1-1",
      subtopicId: "74-1",
      type: "true_false",
      prompt: '"Üçüncü Koşul" başlığı "Üçüncü Koşul" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Üçüncü Koşul" konusu altında işlenir.',
    },
    {
      id: "74-fb-74-1-1",
      subtopicId: "74-1",
      type: "fill_blank",
      prompt: '"Üçüncü Koşul" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "74-match-1",
      subtopicId: "74-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Third Conditional",
          right: "Üçüncü Koşul",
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
      id: "74-cw-1",
      subtopicId: "74-1",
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
      id: "74-listen-01",
      subtopicId: "74-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "If + Past Perfect",
      answer: "If + Past Perfect",
      acceptedAnswers: ["If + Past Perfect", "if + past perfect"],
    },
  ],
  quiz: [
    {
      id: "quiz-74-74-1-1",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Üçüncü Koşul" alt konusu hangi ana konuya aittir?',
      options: [
        "Üçüncü Koşul",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Üçüncü Koşul" başlığı altındadır.',
    },
    {
      id: "quiz-74-74-1-2",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: 'B1 seviyesindeki "Üçüncü Koşul" için doğru yaklaşım hangisidir?',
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
      id: "quiz-74-74-1-3",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Üçüncü Koşul" çalışırken hangisi doğrudur?',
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
      id: "quiz-74-level",
      subtopicId: "74-1",
      type: "multiple_choice",
      prompt: '"Üçüncü Koşul" konusu hangi seviyeye aittir?',
      options: ["B1", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Üçüncü Koşul konusunu pekiştiren quiz. Başarılar.",
};
