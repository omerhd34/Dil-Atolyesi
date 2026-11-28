import type { TopicContent } from "@/data/grammar/types";

export const topicContent196: TopicContent = {
  topicId: "196",
  level: "C2",
  title: "İleri Bilgi Yapısı",
  titleEng: "Advanced Information Structure",
  titleEx: "Given, New, Topic, Focus",
  intro:
    "Bu bölümde **İleri Bilgi Yapısı** konusunda **\\Given\\**, **\\New\\**, **\\Topic\\** ve **\\Focus\\** yapılarını kullanarak verilen–yeni bilgi ve odak düzenini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "196-1",
        title: "İleri Bilgi Yapısı",
        titleEn: "Advanced Information Structure",
        paragraphs: [
          "**İleri Bilgi Yapısı** ****\\Given\\**, **\\New\\**, **\\Topic\\**, **\\Focus\\**** dinleyicinin bildiği ve yeni bilgiyi ayırır.",
          "**\\Given\\** ve **\\New\\** bilgi sırası cümle sonunda yeni bilgiyle biter ( **\\End-Focus\\** ). **\\Focus\\** ve **\\Prominence\\** vurgu araçlarıyla birleşir.",
          "**\\Theme\\** cümle başında konuyu sabitler; Türkçe SOV akışıyla karşılaştır.",
          "Aynı olayı iki cümleyle ver: birinde **\\Given\\** önce, diğerinde **\\new\\** bilgi sonda.",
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
            en: "\\Given\\ the risks, we postponed launch.",
            tr: "Riskler göz önüne alındığında lansmanı erteledik.",
            note: "Given",
          },
          {
            en: "\\Given\\ what you said, I changed my mind.",
            tr: "Söylediklerine göre fikrimi değiştirdim.",
            note: "Given",
          },
          {
            en: "Place \\new\\ information after given information.",
            tr: "Yeni bilgiyi verilen bilgiden sonra koy.",
            note: "New",
          },
          {
            en: "The last stress often falls on \\new\\ words.",
            tr: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
            note: "New",
          },
          {
            en: "As for the \\topic\\ of fees, we will decide later.",
            tr: "Ücret konusuna gelince sonra karar vereceğiz.",
            note: "Topic",
          },
          {
            en: "The main \\topic\\ kept shifting during the debate.",
            tr: "Ana konu tartışma boyunca sürekli değişti.",
            note: "Topic",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "196-ex-196-1-1",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"İleri Bilgi Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Bilgi Yapısı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Bilgi Yapısı" başlığı altındadır.',
    },
    {
      id: "196-ex-196-1-2",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Bilgi Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "196-tf-196-1-1",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"İleri Bilgi Yapısı" başlığı "İleri Bilgi Yapısı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İleri Bilgi Yapısı" konusu altında işlenir.',
    },
    {
      id: "196-fb-196-1-1",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt: '"İleri Bilgi Yapısı" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "196-match-1",
      subtopicId: "196-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Information Structure",
          right: "İleri Bilgi Yapısı",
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
      id: "196-cw-1",
      subtopicId: "196-1",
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
      id: "196-listen-01",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Given",
      answer: "Given",
      acceptedAnswers: ["Given", "given"],
    },
  ],
  quiz: [
    {
      id: "quiz-196-196-1-1",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"İleri Bilgi Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "İleri Bilgi Yapısı",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İleri Bilgi Yapısı" başlığı altındadır.',
    },
    {
      id: "quiz-196-196-1-2",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Bilgi Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "quiz-196-196-1-3",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"İleri Bilgi Yapısı" çalışırken hangisi doğrudur?',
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
      id: "quiz-196-level",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"İleri Bilgi Yapısı" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "C2", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Bilgi Yapısı konusunu pekiştiren quiz. Başarılar.",
};
