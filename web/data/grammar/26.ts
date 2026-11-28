import type { TopicContent } from "@/data/grammar/types";

export const topicContent26: TopicContent = {
  topicId: "26",
  level: "A1",
  title: "Fiillerin Temel Biçimleri",
  titleEng: "Basic Verb Forms",
  titleEx: "Base Form, Past Simple, Past Participle, V1, V2, V3",
  intro:
    "Bu bölümde fiillerin **V1 (mastar)**, **V2 (geçmiş)** ve **V3 (past participle)** biçimlerini; **düzenli \\-ed\\** ve yaygın **düzensiz** fiilleri tanımayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "26-1",
        title: "Fiillerin Temel Biçimleri",
        titleEn: "Basic Verb Forms",
        paragraphs: [
          "Çoğu İngilizce fiil üç ana yüzey taşır: **\\V1\\** (mastar / geniş zaman çekimi), **\\V2\\** (geçmiş zaman), **\\V3\\** (past participle — perfect ve pasif için; A1’de tanı). Örnek: **\\work – worked – worked\\**.",
          "Düzenli fiillerde **\\V2\\** ve **\\V3\\** aynıdır ve **\\-ed\\** ile oluşur: **\\play → played\\**. Düzensizlerde üçüncü sütun ezberlenir: **\\go → went → gone\\**, **\\see → saw → seen\\**. Sözlük ve kartlarda bu üçlü birlikte verilir.",
          "**\\Base form\\** = V1 = mastar. **\\Past simple\\** formu geçmiş anlatır (**\\I worked yesterday.\\**). **\\Past participle\\** şimdilik şekil olarak tanınır; anlamı ileri zamanlarda açılır.",
          "Günlük beş fiil seç; üç sütunlu tablo yap. Düzenli ve düzensiz karışık olsun. Seslendirerek **\\V2\\** biçimini oturt.",
        ],
        examplesTitle: "V1 – V2 – V3",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "V1 / V2 / V3",
          tr: "Anlam",
        },
        examples: [
          {
            en: "work / worked / worked",
            tr: "çalışmak",
            note: "düzenli",
          },
          {
            en: "play / played / played",
            tr: "oynamak",
            note: "düzenli",
          },
          {
            en: "go / went / gone",
            tr: "gitmek",
            note: "düzensiz",
          },
          {
            en: "see / saw / seen",
            tr: "görmek",
            note: "düzensiz",
          },
          {
            en: "be / was|were / been",
            tr: "olmak",
            note: "düzensiz",
          },
          {
            en: "have / had / had",
            tr: "sahip olmak",
            note: "düzensiz",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "26-ex-26-1-1",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"Fiillerin Temel Biçimleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Fiillerin Temel Biçimleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Fiillerin Temel Biçimleri" başlığı altındadır.',
    },
    {
      id: "26-ex-26-1-2",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Fiillerin Temel Biçimleri" için doğru yaklaşım hangisidir?',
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
      id: "26-tf-26-1-1",
      subtopicId: "26-1",
      type: "true_false",
      prompt:
        '"Fiillerin Temel Biçimleri" başlığı "Fiillerin Temel Biçimleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Fiillerin Temel Biçimleri" konusu altında işlenir.',
    },
    {
      id: "26-fb-26-1-1",
      subtopicId: "26-1",
      type: "fill_blank",
      prompt: '"Fiillerin Temel Biçimleri" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "26-match-1",
      subtopicId: "26-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Basic Verb Forms",
          right: "Fiillerin Temel Biçimleri",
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
      id: "26-cw-1",
      subtopicId: "26-1",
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
      id: "26-listen-01",
      subtopicId: "26-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Base Form",
      answer: "Base Form",
      acceptedAnswers: ["Base Form", "base form"],
    },
  ],
  quiz: [
    {
      id: "quiz-26-26-1-1",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"Fiillerin Temel Biçimleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Hiçbiri",
        "Fiillerin Temel Biçimleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "Fiillerin Temel Biçimleri" başlığı altındadır.',
    },
    {
      id: "quiz-26-26-1-2",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Fiillerin Temel Biçimleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-26-26-1-3",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"Fiillerin Temel Biçimleri" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-26-level",
      subtopicId: "26-1",
      type: "multiple_choice",
      prompt: '"Fiillerin Temel Biçimleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "A1", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Fiillerin Temel Biçimleri konusunu pekiştiren quiz. Başarılar.",
};
