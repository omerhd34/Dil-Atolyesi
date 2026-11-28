import type { TopicContent } from "@/data/grammar/types";

export const topicContent135: TopicContent = {
  topicId: "135",
  level: "B2",
  title: "Belirleyiciler",
  titleEng: "Determiners",
  titleEx: "All, Every, Each, Both, Either",
  intro:
    "Bu bölümde **Belirleyiciler** konusunda **\\All\\**, **\\Every\\**, **\\Each\\** ve **\\Both\\**, **\\Either\\** yapılarını kullanarak belirleyici ve miktar ifadelerini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "135-1",
        title: "Belirleyiciler",
        titleEn: "Determiners",
        paragraphs: [
          "**Belirleyiciler** ****\\All\\**, **\\Every\\**, **\\Each\\**, **\\Both\\**** miktar ve kapsam belirtir; tekil/çoğul isim seçimiyle birlikte düşünülür.",
          "**\\All\\** / **\\Every\\** / **\\Each\\** farklı kapsam verir: all toplam, every tekil dağılım, each tekil vurgu. **\\Both\\** ve **\\Either\\** ikili seçimde kullanılır.",
          "**\\All Of\\**, **\\None Of\\**, **\\Most Of\\** belirli grubu işaret eder; **\\Few\\** ve **\\Little\\** olumsuz ton taşıyabilir.",
          "Aynı isimle dört cümle kur; her birinde farklı **\\All\\** türevi kullan.",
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
            en: "\\All\\ the students passed.",
            tr: "Tüm öğrenciler geçti.",
            note: "all + the + isim",
          },
          {
            en: "\\Every\\ child deserves education.",
            tr: "Her çocuk eğimi hak eder.",
            note: "every + tekil isim",
          },
          {
            en: "They \\each\\ received a prize.",
            tr: "Her biri bir ödül aldı.",
            note: "each özne/nesne",
          },
          {
            en: "\\Both\\ candidates were qualified.",
            tr: "Her iki aday da nitelikliydi.",
            note: "ikisi de",
          },
          {
            en: "You can take \\either\\ road.",
            tr: "İki yoldan birini alabilirsin.",
            note: "ikiden biri",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "135-ex-135-1-1",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"Belirleyiciler" alt konusu hangi ana konuya aittir?',
      options: [
        "Belirleyiciler",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Belirleyiciler" başlığı altındadır.',
    },
    {
      id: "135-ex-135-1-2",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Belirleyiciler" için doğru yaklaşım hangisidir?',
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
      id: "135-tf-135-1-1",
      subtopicId: "135-1",
      type: "true_false",
      prompt:
        '"Belirleyiciler" başlığı "Belirleyiciler" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Belirleyiciler" konusu altında işlenir.',
    },
    {
      id: "135-fb-135-1-1",
      subtopicId: "135-1",
      type: "fill_blank",
      prompt: '"Belirleyiciler" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "135-match-1",
      subtopicId: "135-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Determiners",
          right: "Belirleyiciler",
        },
        {
          left: "B2 level",
          right: "B2 seviyesi",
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
      id: "135-cw-1",
      subtopicId: "135-1",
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
      id: "135-listen-01",
      subtopicId: "135-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "All",
      answer: "All",
      acceptedAnswers: ["All", "all"],
    },
  ],
  quiz: [
    {
      id: "quiz-135-135-1-1",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"Belirleyiciler" alt konusu hangi ana konuya aittir?',
      options: [
        "Belirleyiciler",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Belirleyiciler" başlığı altındadır.',
    },
    {
      id: "quiz-135-135-1-2",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Belirleyiciler" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Hiç alıştırma çözmemek",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-135-135-1-3",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"Belirleyiciler" çalışırken hangisi doğrudur?',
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
      id: "quiz-135-level",
      subtopicId: "135-1",
      type: "multiple_choice",
      prompt: '"Belirleyiciler" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "B2", "Belirsiz"],
      correctIndex: 2,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Belirleyiciler konusunu pekiştiren quiz. Başarılar.",
};
