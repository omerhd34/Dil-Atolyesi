import type { TopicContent } from "@/data/grammar/types";

export const topicContent71: TopicContent = {
  topicId: "71",
  level: "B1",
  title: "Gelecekte Devam Eden Zaman",
  titleEng: "Future Continuous",
  titleEx: "Will Be + V-ing, This Time Tomorrow",
  intro:
    "Bu bölümde **\\will be\\** + **\\-ing\\** ile gelecekte **belirli bir anda sürmekte olacağını** anlatan **\\Future Continuous\\** yapısını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "71-1",
        title: "Gelecekte Devam Eden Zaman",
        titleEn: "Future Continuous",
        paragraphs: [
          "**\\Future Continuous\\**: **\\will be + V-ing\\**. Gelecekte bir zaman diliminde devam eden eylem: **\\This time tomorrow I will be flying to Paris.\\**",
          "Planlanmış randevular ve «o sırada ne yapıyor olacağım» sorularında kullanılır: **\\Will you be working at six?\\**",
          "**\\Will\\** + yüklemin kökü ile basit gelecek karşılaştır: **\\I will call you\\** (tek eylem) / **\\I will be calling you\\** (süreç veya kesintisiz faaliyet).",
          "Yarın aynı saatte kendini hayal et; üç cümle **\\Future Continuous\\** ile yaz.",
        ],
        examplesTitle: "Future Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\This time next week\\ I \\will be lying\\ on the beach.",
            tr: "Gelecek hafta bu saatte plajda uzanıyor olacağım.",
            note: "this time",
          },
          {
            en: "She \\will be studying\\ at eight.",
            tr: "Saat sekizde ders çalışıyor olacak.",
            note: "belirli saat",
          },
          {
            en: "\\Will you be using\\ the car tonight?",
            tr: "Bu gece arabayı kullanıyor olacak mısın?",
            note: "soru",
          },
          {
            en: "They \\will be waiting\\ when we \\arrive\\.",
            tr: "Biz vardığımızda bekliyor olacaklar.",
            note: "bekleyen süreç",
          },
          {
            en: "I \\won't be working\\ on Friday afternoon.",
            tr: "Cuma öğleden sonra çalışıyor olmayacağım.",
            note: "olumsuz",
          },
          {
            en: "While you \\are travelling\\, I \\will be working\\.",
            tr: "Sen seyahat ederken ben çalışıyor olacağım.",
            note: "while",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "71-ex-71-1-1",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Gelecekte Devam Eden Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Gelecekte Devam Eden Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Gelecekte Devam Eden Zaman" başlığı altındadır.',
    },
    {
      id: "71-ex-71-1-2",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Gelecekte Devam Eden Zaman" için doğru yaklaşım hangisidir?',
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
      id: "71-tf-71-1-1",
      subtopicId: "71-1",
      type: "true_false",
      prompt:
        '"Gelecekte Devam Eden Zaman" başlığı "Gelecekte Devam Eden Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Gelecekte Devam Eden Zaman" konusu altında işlenir.',
    },
    {
      id: "71-fb-71-1-1",
      subtopicId: "71-1",
      type: "fill_blank",
      prompt: '"Gelecekte Devam Eden Zaman" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "71-match-1",
      subtopicId: "71-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Future Continuous",
          right: "Gelecekte Devam Eden Zaman",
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
      id: "71-cw-1",
      subtopicId: "71-1",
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
      id: "71-listen-01",
      subtopicId: "71-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Will Be + V-ing",
      answer: "Will Be + V-ing",
      acceptedAnswers: ["Will Be + V-ing", "will be + v-ing"],
    },
  ],
  quiz: [
    {
      id: "quiz-71-71-1-1",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        '"Gelecekte Devam Eden Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Gelecekte Devam Eden Zaman",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "Gelecekte Devam Eden Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-71-71-1-2",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Gelecekte Devam Eden Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-71-71-1-3",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt: '"Gelecekte Devam Eden Zaman" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-71-level",
      subtopicId: "71-1",
      type: "multiple_choice",
      prompt: '"Gelecekte Devam Eden Zaman" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Gelecekte Devam Eden Zaman konusunu pekiştiren quiz. Başarılar.",
};
