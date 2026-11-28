import type { TopicContent } from "@/data/grammar/types";

export const topicContent84: TopicContent = {
  topicId: "84",
  level: "B1",
  title: "Dolaylı Emir ve Rica",
  titleEng: "Reported Commands and Requests",
  titleEx: "Tell + To Infinitive, Ask + Not To",
  intro:
    "Bu bölümde **\\tell\\** / **\\ask\\** + **\\to\\** / **\\not to\\** ile **dolaylı emir ve rica** aktarımını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "84-1",
        title: "Dolaylı Emir ve Rica",
        titleEn: "Reported Commands and Requests",
        paragraphs: [
          "Doğrudan emir: **\\\"Close the door.\"\\** Dolaylı: **\\He told me to close the door.\\** Yapı: **\\tell/ask + object + (not) to + V1\\**.",
          "Olumsuz: **\\She asked him not to smoke.\\** Soru‑rica: **\\ask\\** tercih edilir; zorunluluk tonunda **\\tell\\**.",
          "Resmi ricada **\\ask\\**, talimattta **\\tell\\** daha doğaldır.",
          "Öğretmeninin üç talimatını dolaylı anlatımla yaz.",
        ],
        examplesTitle: "Dolaylı emir ve rica",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She \\told\\ us \\to wait\\.",
            tr: "Beklememizi söyledi.",
            note: "tell + to",
          },
          {
            en: "He \\asked\\ me \\not to touch\\ anything.",
            tr: "Hiçbir şeye dokunmamamı istedi.",
            note: "not to",
          },
          {
            en: "The doctor \\told\\ him \\to rest\\.",
            tr: "Doktor dinlenmesini söyledi.",
            note: "tavsiye",
          },
          {
            en: "I \\asked\\ her \\to help\\ me.",
            tr: "Bana yardım etmesini rica ettim.",
            note: "ask + rica",
          },
          {
            en: "They \\told\\ the children \\not to run\\.",
            tr: "Çocuklara koşmamalarını söylediler.",
            note: "olumsuz emir",
          },
          {
            en: "He \\asked\\ me \\to send\\ the file.",
            tr: "Dosyayı göndermemi istedi.",
            note: "iş talebi",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "84-ex-84-1-1",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Emir ve Rica" alt konusu hangi ana konuya aittir?',
      options: [
        "Dolaylı Emir ve Rica",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Dolaylı Emir ve Rica" başlığı altındadır.',
    },
    {
      id: "84-ex-84-1-2",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Dolaylı Emir ve Rica" için doğru yaklaşım hangisidir?',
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
      id: "84-tf-84-1-1",
      subtopicId: "84-1",
      type: "true_false",
      prompt:
        '"Dolaylı Emir ve Rica" başlığı "Dolaylı Emir ve Rica" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Dolaylı Emir ve Rica" konusu altında işlenir.',
    },
    {
      id: "84-fb-84-1-1",
      subtopicId: "84-1",
      type: "fill_blank",
      prompt: '"Dolaylı Emir ve Rica" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "84-match-1",
      subtopicId: "84-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Reported Commands and Requests",
          right: "Dolaylı Emir ve Rica",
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
      id: "84-cw-1",
      subtopicId: "84-1",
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
      id: "84-listen-01",
      subtopicId: "84-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Tell + To Infinitive",
      answer: "Tell + To Infinitive",
      acceptedAnswers: ["Tell + To Infinitive", "tell + to infinitive"],
    },
  ],
  quiz: [
    {
      id: "quiz-84-84-1-1",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Emir ve Rica" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Dolaylı Emir ve Rica",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "Dolaylı Emir ve Rica" başlığı altındadır.',
    },
    {
      id: "quiz-84-84-1-2",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Dolaylı Emir ve Rica" için doğru yaklaşım hangisidir?',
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
      id: "quiz-84-84-1-3",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Emir ve Rica" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-84-level",
      subtopicId: "84-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Emir ve Rica" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Dolaylı Emir ve Rica konusunu pekiştiren quiz. Başarılar.",
};
