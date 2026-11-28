import type { TopicContent } from "@/data/grammar/types";

export const topicContent38: TopicContent = {
  topicId: "38",
  level: "A2",
  title: "Zorunluluk ve Yasak",
  titleEng: "Obligation and Prohibition",
  titleEx: "Must / Mustn't / Have To / Has To",
  intro:
    "Bu bölümde **\\must\\** / **\\mustn't\\** ile **güçlü zorunluluk ve yasak**; **\\have to\\** / **\\has to\\** ile **dış kurallardan gelen zorunluluğu** ayırmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "38-1",
        title: "Zorunluluk ve Yasak",
        titleEn: "Obligation and Prohibition",
        paragraphs: [
          "**\\Must\\** konuşan kişinin **güçlü gereklilik** bildirir: **\\You must wear a seat belt.\\** **\\Mustn't\\** **yasak**: **\\You mustn't smoke here.\\**",
          "**\\Have to\\** çoğu zaman **kural / durum** zorunluluğudur: **\\I have to work on Saturdays.\\** **\\She has to\\** tekil özne ile.",
          "Soru **\\Do you have to…?\\** — **\\Does she have to…?\\** **\\Must\\** ile genel soru A2'de daha az görülür; günlükte **\\have to\\** soruları yaygındır.",
          "**\\Mustn't\\** ile **\\don't have to\\** karışmaz: biri yasak, diğeri «şart değil» anlamına gelir (sonraki ders).",
        ],
        examplesTitle: "Zorunluluk ve yasak",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You \\must\\ show your ID.",
            tr: "Kimliğini göstermelisin.",
            note: "must",
          },
          {
            en: "Students \\mustn't\\ use phones.",
            tr: "Öğrenciler telefon kullanamaz.",
            note: "mustn't",
          },
          {
            en: "I \\have to\\ get up early.",
            tr: "Erken kalkmak zorundayım.",
            note: "have to",
          },
          {
            en: "Does he \\have to\\ pay?",
            tr: "Ödemek zorunda mı?",
            note: "have to — soru",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "38-ex-38-1-1",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Zorunluluk ve Yasak" alt konusu hangi ana konuya aittir?',
      options: [
        "Zorunluluk ve Yasak",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Zorunluluk ve Yasak" başlığı altındadır.',
    },
    {
      id: "38-ex-38-1-2",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Zorunluluk ve Yasak" için doğru yaklaşım hangisidir?',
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
      id: "38-tf-38-1-1",
      subtopicId: "38-1",
      type: "true_false",
      prompt:
        '"Zorunluluk ve Yasak" başlığı "Zorunluluk ve Yasak" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Zorunluluk ve Yasak" konusu altında işlenir.',
    },
    {
      id: "38-fb-38-1-1",
      subtopicId: "38-1",
      type: "fill_blank",
      prompt: '"Zorunluluk ve Yasak" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "38-match-1",
      subtopicId: "38-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Obligation and Prohibition",
          right: "Zorunluluk ve Yasak",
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
      id: "38-cw-1",
      subtopicId: "38-1",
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
      id: "38-listen-01",
      subtopicId: "38-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Must / Mustn",
      answer: "Must / Mustn",
      acceptedAnswers: ["Must / Mustn", "must / mustn"],
    },
  ],
  quiz: [
    {
      id: "quiz-38-38-1-1",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Zorunluluk ve Yasak" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Zorunluluk ve Yasak",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Zorunluluk ve Yasak" başlığı altındadır.',
    },
    {
      id: "quiz-38-38-1-2",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Zorunluluk ve Yasak" için doğru yaklaşım hangisidir?',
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
      id: "quiz-38-38-1-3",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Zorunluluk ve Yasak" çalışırken hangisi doğrudur?',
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
      id: "quiz-38-level",
      subtopicId: "38-1",
      type: "multiple_choice",
      prompt: '"Zorunluluk ve Yasak" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "A2", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Zorunluluk ve Yasak konusunu pekiştiren quiz. Başarılar.",
};
