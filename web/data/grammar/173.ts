import type { TopicContent } from "@/data/grammar/types";

export const topicContent173: TopicContent = {
  topicId: "173",
  level: "C1",
  title: "İleri Taviz Yapıları",
  titleEng: "Advanced Concessive Structures",
  titleEx: "Much As, However + Adj, Concession",
  intro:
    "Bu bölümde **İleri Taviz Yapıları** konusunda **\\Much As\\**, **\\However + Adj\\**, **\\Concession\\** kullanarak taviz ve zıtlık bildiren kalıpları öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "173-1",
        title: "İleri Taviz Yapıları",
        titleEn: "Advanced Concessive Structures",
        paragraphs: [
          "**İleri Taviz Yapıları** ****\\Much As\\**, **\\However + Adj\\**, **\\Concession\\**** beklenen sonuca rağmen zıt sonucu bağlar.",
          "**\\Much As\\** kibar taviz verir. **\\However + Adj\\** sıfatı vurgular. **\\Concession\\** bağlaçları zıtlık taşır.",
          "Taviz cümleleri «yine de» tonu taşır; ana cümledeki sonuç sürpriz olmamalıdır.",
          "İki zıt gerçek yaz; aralarında **\\Much As\\** ve **\\Concession\\** kullan.",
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
            en: "\\Much as\\ I admire her, I cannot support this plan.",
            tr: "Ona hayranlık duysam da bu planı destekleyemem.",
            note: "Much As",
          },
          {
            en: "\\Much as\\ we tried, the error persisted.",
            tr: "Ne kadar denesek de hata sürdü.",
            note: "Much As",
          },
          {
            en: "\\However + Adj\\ — However difficult the task, we must try.",
            tr: "Görev ne kadar zor olursa olsun denemeliyiz.",
            note: "However + Adj",
          },
          {
            en: "\\However + Adj\\ — However late it is, call me.",
            tr: "Saat ne kadar geç olursa olsun ara.",
            note: "However + Adj",
          },
          {
            en: "\\Concession\\ — Although tired, she finished the shift.",
            tr: "Yorgun olmasına rağmen vardiyasını bitirdi.",
            note: "Concession",
          },
          {
            en: "\\Concession\\ — While I respect him, I disagree.",
            tr: "Ona saygım var ama katılmıyorum.",
            note: "Concession",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "173-ex-173-1-1",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"İleri Taviz Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Taviz Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Taviz Yapıları" başlığı altındadır.',
    },
    {
      id: "173-ex-173-1-2",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Taviz Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "173-tf-173-1-1",
      subtopicId: "173-1",
      type: "true_false",
      prompt:
        '"İleri Taviz Yapıları" başlığı "İleri Taviz Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Taviz Yapıları" konusu altında işlenir.',
    },
    {
      id: "173-fb-173-1-1",
      subtopicId: "173-1",
      type: "fill_blank",
      prompt: '"İleri Taviz Yapıları" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "173-match-1",
      subtopicId: "173-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Concessive Structures",
          right: "İleri Taviz Yapıları",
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
      id: "173-cw-1",
      subtopicId: "173-1",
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
      id: "173-listen-01",
      subtopicId: "173-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Much As",
      answer: "Much As",
      acceptedAnswers: ["Much As", "much as"],
    },
  ],
  quiz: [
    {
      id: "quiz-173-173-1-1",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"İleri Taviz Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "İleri Taviz Yapıları",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "İleri Taviz Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-173-173-1-2",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Taviz Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-173-173-1-3",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"İleri Taviz Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-173-level",
      subtopicId: "173-1",
      type: "multiple_choice",
      prompt: '"İleri Taviz Yapıları" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "C1"],
      correctIndex: 3,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Taviz Yapıları konusunu pekiştiren quiz. Başarılar.",
};
