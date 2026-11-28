import type { TopicContent } from "@/data/grammar/types";

export const topicContent191: TopicContent = {
  topicId: "191",
  level: "C2",
  title: "İleri Cümlecik Kısaltmaları",
  titleEng: "Advanced Clause Reduction",
  titleEx: "Clause Reduction, Ellipsis in Clauses",
  intro:
    "Bu bölümde **İleri Cümlecik Kısaltmaları** konusunda **\\Clause Reduction\\**, **\\Ellipsis in Clauses\\** kullanarak bağlamda anlaşılan kısımları atlayarak doğal akış oluşturmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "191-1",
        title: "İleri Cümlecik Kısaltmaları",
        titleEn: "Advanced Clause Reduction",
        paragraphs: [
          "**İleri Cümlecik Kısaltmaları** (Advanced Clause Reduction) bağlamda anlaşılan sözcükleri bilinçli atar; ****\\Clause Reduction\\**, **\\Ellipsis in Clauses\\**** tekrarı azaltır.",
          "**\\Omission\\** cevaplarda tam fiil öbeğini değil yalnızca yardımcıyı bırakır: **\\— Are you ready? — I am.\\** **\\So Do I\\** önceki cümleye katılımı kısaltır.",
          "**\\Auxiliary Ellipsis\\** koordinasyonda tekrar eden yardımcıyı düşürür: **\\She can swim and he can too.\\** Anlam kaybı olmamalıdır.",
          "Kısa diyalog yaz: üç cümlede **\\Clause Reduction\\** kullan; atlanan parçayı Türkçe çeviride parantezle göster.",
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
            en: "\\Clause reduction\\ trims redundant words.",
            tr: "Cümlecik kısaltma gereksiz sözcükleri atar.",
            note: "Clause Reduction",
          },
          {
            en: "After \\clause reduction\\, check the subject.",
            tr: "Kısaltmadan sonra özneyi kontrol et.",
            note: "Clause Reduction",
          },
          {
            en: "\\Ellipsis in clauses\\ is fine when the verb is obvious.",
            tr: "Fiil açıksa cümlecikte ellipsis uygundur.",
            note: "Ellipsis in Clauses",
          },
          {
            en: "Coordinate clauses often allow \\ellipsis in clauses\\.",
            tr: "Eşgüdümlü cümlecikler sık ellipsis kabul eder.",
            note: "Ellipsis in Clauses",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "191-ex-191-1-1",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"İleri Cümlecik Kısaltmaları" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Cümlecik Kısaltmaları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "İleri Cümlecik Kısaltmaları" başlığı altındadır.',
    },
    {
      id: "191-ex-191-1-2",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Cümlecik Kısaltmaları" için doğru yaklaşım hangisidir?',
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
      id: "191-tf-191-1-1",
      subtopicId: "191-1",
      type: "true_false",
      prompt:
        '"İleri Cümlecik Kısaltmaları" başlığı "İleri Cümlecik Kısaltmaları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Cümlecik Kısaltmaları" konusu altında işlenir.',
    },
    {
      id: "191-fb-191-1-1",
      subtopicId: "191-1",
      type: "fill_blank",
      prompt: '"İleri Cümlecik Kısaltmaları" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "191-match-1",
      subtopicId: "191-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Clause Reduction",
          right: "İleri Cümlecik Kısaltmaları",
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
      id: "191-cw-1",
      subtopicId: "191-1",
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
      id: "191-listen-01",
      subtopicId: "191-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Clause Reduction",
      answer: "Clause Reduction",
      acceptedAnswers: ["Clause Reduction", "clause reduction"],
    },
  ],
  quiz: [
    {
      id: "quiz-191-191-1-1",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        '"İleri Cümlecik Kısaltmaları" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "İleri Cümlecik Kısaltmaları",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "İleri Cümlecik Kısaltmaları" başlığı altındadır.',
    },
    {
      id: "quiz-191-191-1-2",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Cümlecik Kısaltmaları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-191-191-1-3",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"İleri Cümlecik Kısaltmaları" çalışırken hangisi doğrudur?',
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
      id: "quiz-191-level",
      subtopicId: "191-1",
      type: "multiple_choice",
      prompt: '"İleri Cümlecik Kısaltmaları" konusu hangi seviyeye aittir?',
      options: ["C2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Cümlecik Kısaltmaları konusunu pekiştiren quiz. Başarılar.",
};
