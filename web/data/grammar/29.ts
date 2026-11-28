import type { TopicContent } from "@/data/grammar/types";

export const topicContent29: TopicContent = {
  topicId: "29",
  level: "A2",
  title: "Durum Fiilleri",
  titleEng: "Stative Verbs",
  titleEx: "Know, Like, Believe, Understand, Stative Verbs",
  intro:
    "Bu bölümde **durum fiillerini (stative verbs)**; düşünce, duygu ve sahiplik bildiren **\\know\\**, **\\like\\**, **\\believe\\**, **\\understand\\** gibi fiillerin neden çoğu zaman **\\-ing\\** almadığını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "29-1",
        title: "Durum Fiilleri",
        titleEn: "Stative Verbs",
        paragraphs: [
          "Durum fiilleri **süregelen durum** anlatır; fiziksel hareket değil zihinsel veya duygusal hâl vurgular. **\\Know\\**, **\\like\\**, **\\believe\\**, **\\understand\\**, **\\want\\**, **\\need\\** bu grupta sık görülür.",
          "Bu fiiller genelde **şimdiki zamanda \\-ing\\ almaz**: **\\I know the answer.\\** ( **\\I am knowing\\** yanlış). Durum geçici değilse **Present Simple** kullan: **\\I like chocolate.\\**",
          "Konuşmada bazı fiiller geçici davranış için **\\-ing\\** alabilir (**\\I'm having\\** lunch = yemek yiyor); A2’de kuralı basit tut: duygu/düşünce listesinde **\\-ing\\** kullanma.",
          "Cümle kurarken fiilin «hareket mi durum mu?» diye sor. Durumsa **V1 / Simple**, hareketse **Continuous** düşün.",
        ],
        examplesTitle: "Durum fiilleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\know\\ her name.",
            tr: "Adını biliyorum.",
            note: "know — stative",
          },
          {
            en: "We \\like\\ this song.",
            tr: "Bu şarkıyı seviyoruz.",
            note: "like",
          },
          {
            en: "They \\believe\\ you.",
            tr: "Sana inanıyorlar.",
            note: "believe",
          },
          {
            en: "I \\understand\\ the rule.",
            tr: "Kuralı anlıyorum.",
            note: "understand",
          },
          {
            en: "She \\wants\\ a coffee.",
            tr: "Bir kahve istiyor.",
            note: "want",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "29-ex-29-1-1",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Durum Fiilleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Durum Fiilleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Durum Fiilleri" başlığı altındadır.',
    },
    {
      id: "29-ex-29-1-2",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Durum Fiilleri" için doğru yaklaşım hangisidir?',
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
      id: "29-tf-29-1-1",
      subtopicId: "29-1",
      type: "true_false",
      prompt:
        '"Durum Fiilleri" başlığı "Durum Fiilleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Durum Fiilleri" konusu altında işlenir.',
    },
    {
      id: "29-fb-29-1-1",
      subtopicId: "29-1",
      type: "fill_blank",
      prompt: '"Durum Fiilleri" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "29-match-1",
      subtopicId: "29-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Stative Verbs",
          right: "Durum Fiilleri",
        },
        {
          left: "A2 level",
          right: "A2 seviyesi",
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
      id: "29-cw-1",
      subtopicId: "29-1",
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
      id: "29-listen-01",
      subtopicId: "29-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Know",
      answer: "Know",
      acceptedAnswers: ["Know", "know"],
    },
  ],
  quiz: [
    {
      id: "quiz-29-29-1-1",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Durum Fiilleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Durum Fiilleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Durum Fiilleri" başlığı altındadır.',
    },
    {
      id: "quiz-29-29-1-2",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Durum Fiilleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-29-29-1-3",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Durum Fiilleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-29-level",
      subtopicId: "29-1",
      type: "multiple_choice",
      prompt: '"Durum Fiilleri" konusu hangi seviyeye aittir?',
      options: ["A2", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Durum Fiilleri konusunu pekiştiren quiz. Başarılar.",
};
