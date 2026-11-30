import type { TopicContent } from "@/data/grammar/types";

export const topicContent69: TopicContent = {
  topicId: "69",
  level: "B1",
  title: "Geçmişte Tamamlanmış Zaman",
  titleEng: "Past Perfect",
  titleEx: "Had + Past Participle, Before, After",
  intro:
    "Bu bölümde **\\had\\** + üçüncü hâl ile geçmişteki bir olaydan **daha önce** gerçekleşeni anlatan **\\Past Perfect\\** (geçmişin geçmişi) yapısını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "69-1",
        title: "Geçmişte Tamamlanmış Zaman",
        titleEn: "Past Perfect",
        paragraphs: [
          "**\\Past Perfect\\**: **\\had + V3\\**. Referans noktası geçmişteyken ondan önce olan eylem: **\\When I arrived, the train had already left.\\**",
          "**\\Already\\**, **\\before\\**, **\\after\\**, **\\by the time\\** bu yapıyla sık kullanılır: **\\By the time we got there, they had eaten everything.\\**",
          "İki geçmiş olayı sıralarken önce olan **\\Past Perfect\\**, sonra olan **\\Past Simple\\** ile ifade edilir.",
          "İki cümlelik mini öykü yaz: önce olan olay **\\Past Perfect\\**, sonra olan **\\Past Simple\\** olsun.",
        ],
        examplesTitle: "Past Perfect örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\had finished\\ before she \\arrived\\.",
            tr: "O gelmeden önce bitirmiştim.",
            note: "before",
          },
          {
            en: "She \\had never seen\\ snow before that day.",
            tr: "O güne kadar hiç kar görmemişti.",
            note: "deneyim",
          },
          {
            en: "\\By the time\\ we \\left\\, they \\had cleaned\\ the house.",
            tr: "Ayrıldığımızda evi temizlemişlerdi.",
            note: "by the time",
          },
          {
            en: "He \\had already eaten\\ when I \\called\\.",
            tr: "Aradığımda çoktan yemek yemişti.",
            note: "already",
          },
          {
            en: "After I \\had locked\\ the door, I \\went\\ to bed.",
            tr: "Kapıyı kilitledikten sonra yattım.",
            note: "after",
          },
          {
            en: "They \\had lived\\ there for years before they \\moved\\.",
            tr: "Taşınmadan önce yıllarca orada yaşamışlardı.",
            note: "for + Perfect",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "69-ex-69-1-1",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Tamamlanmış Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmişte Tamamlanmış Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geçmişte Tamamlanmış Zaman" başlığı altındadır.',
    },
    {
      id: "69-ex-69-1-2",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Geçmişte Tamamlanmış Zaman" için doğru yaklaşım hangisidir?',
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
      id: "69-tf-69-1-1",
      subtopicId: "69-1",
      type: "true_false",
      prompt:
        '"Geçmişte Tamamlanmış Zaman" başlığı "Geçmişte Tamamlanmış Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geçmişte Tamamlanmış Zaman" konusu altında işlenir.',
    },
    {
      id: "69-fb-69-1-1",
      subtopicId: "69-1",
      type: "fill_blank",
      prompt: '"Geçmişte Tamamlanmış Zaman" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "69-match-1",
      subtopicId: "69-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Perfect",
          right: "Geçmişte Tamamlanmış Zaman",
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
      id: "69-cw-1",
      subtopicId: "69-1",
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
      id: "69-listen-01",
      subtopicId: "69-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Had + Past Participle",
      answer: "Had + Past Participle",
      acceptedAnswers: ["Had + Past Participle", "had + past participle"],
    },
  ],
  quiz: [
    {
      id: "quiz-69-69-1-1",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Tamamlanmış Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmişte Tamamlanmış Zaman",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geçmişte Tamamlanmış Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-69-69-1-2",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Geçmişte Tamamlanmış Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-69-69-1-3",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Tamamlanmış Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-69-level",
      subtopicId: "69-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Tamamlanmış Zaman" konusu hangi seviyeye aittir?',
      options: ["B1", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Geçmişte Tamamlanmış Zaman konusunu pekiştiren quiz. Başarılar.",
};
