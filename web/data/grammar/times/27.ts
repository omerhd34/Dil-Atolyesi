import type { TopicContent } from "@/data/grammar/types";

export const topicContent27: TopicContent = {
  topicId: "27",
  level: "A2",
  title: "Şimdiki Zaman",
  titleEng: "Present Continuous",
  titleEx: "Am, Is, Are + V-ing, Now, At The Moment, Right Now",
  intro:
    "Bu bölümde **şimdiki zaman (Present Continuous)** yapısını; **\\am / is / are + V-ing\\** ile konuşma anında veya geçici süreçte devam eden eylemleri **\\now\\**, **\\at the moment\\** gibi ifadelerle anlatmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "27-1",
        title: "Şimdiki Zaman",
        titleEn: "Present Continuous",
        paragraphs: [
          "**Present Continuous** «şu anda oluyor» veya «geçici bir dönemde devam ediyor» anlatır. Yapı: **özne + am/is/are + fiil-ing**: **\\I am reading.\\** **\\She is cooking.\\**",
          "**\\-ing\\** ekinde kısa kurallar: sessizle biten tek heceli fiillerde son harf çoğalır (**\\run → running\\**); **\\-e\\** düşer (**\\write → writing\\**); **\\-ie\\** → **\\-ying\\** (**\\die → dying\\**).",
          "Zaman ipuçları: **\\now\\**, **\\right now\\**, **\\at the moment\\**, **\\today\\** (bu gün boyunca). Olumsuz: **\\am not / isn't / aren't + V-ing\\**. Soru: **\\Am I…?\\** **\\Is she…?\\**",
          "Şu an ne yaptığını İngilizce söyle: **\\I'm studying English now.\\** Geniş zaman alışkanlık, şimdiki zaman «şu an» — ikisini karıştırma.",
        ],
        examplesTitle: "Şimdiki zaman",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\am\\ \\working\\ now.",
            tr: "Şu an çalışıyorum.",
            note: "am + V-ing",
          },
          {
            en: "He \\is\\ \\watching\\ TV.",
            tr: "Televizyon izliyor.",
            note: "is + V-ing",
          },
          {
            en: "They \\are\\ \\playing\\ football.",
            tr: "Futbol oynuyorlar.",
            note: "are + V-ing",
          },
          {
            en: "\\Are you\\ listening?",
            tr: "Dinliyor musun?",
            note: "soru",
          },
          {
            en: "She \\isn't\\ sleeping.",
            tr: "Uyumuyor.",
            note: "olumsuz",
          },
          {
            en: "\\At the moment\\, we are waiting.",
            tr: "Şu an bekliyoruz.",
            note: "zaman ifadesi",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "27-ex-27-1-1",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Şimdiki Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Şimdiki Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Şimdiki Zaman" başlığı altındadır.',
    },
    {
      id: "27-ex-27-1-2",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Şimdiki Zaman" için doğru yaklaşım hangisidir?',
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
      id: "27-tf-27-1-1",
      subtopicId: "27-1",
      type: "true_false",
      prompt:
        '"Şimdiki Zaman" başlığı "Şimdiki Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Şimdiki Zaman" konusu altında işlenir.',
    },
    {
      id: "27-fb-27-1-1",
      subtopicId: "27-1",
      type: "fill_blank",
      prompt: '"Şimdiki Zaman" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "27-match-1",
      subtopicId: "27-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Present Continuous",
          right: "Şimdiki Zaman",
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
      id: "27-cw-1",
      subtopicId: "27-1",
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
      id: "27-listen-01",
      subtopicId: "27-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Am",
      answer: "Am",
      acceptedAnswers: ["Am", "am"],
    },
  ],
  quiz: [
    {
      id: "quiz-27-27-1-1",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Şimdiki Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Şimdiki Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Şimdiki Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-27-27-1-2",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Şimdiki Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-27-27-1-3",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Şimdiki Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-27-level",
      subtopicId: "27-1",
      type: "multiple_choice",
      prompt: '"Şimdiki Zaman" konusu hangi seviyeye aittir?',
      options: ["A2", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Şimdiki Zaman konusunu pekiştiren quiz. Başarılar.",
};
