import type { TopicContent } from "@/data/grammar/types";

export const topicContent82: TopicContent = {
  topicId: "82",
  level: "B1",
  title: "Dolaylı Anlatım",
  titleEng: "Reported Speech",
  titleEx: "Say, Tell, Backshift, That-Clause",
  intro:
    "Bu bölümde **dolaylı anlatım** (**\\reported speech\\**) ile başkasının sözünü **zaman kaydırması** ve **\\that\\** cümleleriyle aktarmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "82-1",
        title: "Dolaylı Anlatım",
        titleEn: "Reported Speech",
        paragraphs: [
          "Doğrudan: **\\She said, \"I am tired.\"\\** Dolaylı: **\\She said (that) she was tired.\\** Fiil genelde bir zaman geri kayar (**\\backshift\\**).",
          "**\\Say\\** + **\\that\\** cümlesi; nesne kişi yok. **\\Tell\\** + kişi + **\\that\\**: **\\He told me that…\\**",
          "Genel gerçeklerde zaman kayması yapılmayabilir: **\\She said that the earth is round.\\**",
          "Üç doğrudan alıntıyı dolaylı anlatıma çevir; zamir ve zaman değişimini işaretle.",
        ],
        examplesTitle: "Dolaylı anlatım",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\said\\ (that) he \\was\\ busy.",
            tr: "Meşgul olduğunu söyledi.",
            note: "say + that",
          },
          {
            en: "She \\told\\ me (that) she \\would\\ call.",
            tr: "Bana arayacağını söyledi.",
            note: "tell + object",
          },
          {
            en: "They \\said\\ they \\had finished\\.",
            tr: "Bitirdiklerini söylediler.",
            note: "Perfect → backshift",
          },
          {
            en: "I \\said\\ I \\didn't know\\.",
            tr: "Bilmediğimi söyledim.",
            note: "olumsuz",
          },
          {
            en: "She \\told\\ us the truth \\yesterday\\.",
            tr: "Bize dün gerçeği anlattı.",
            note: "tell + truth",
          },
          {
            en: "He \\said\\ (that) he \\lived\\ in Ankara.",
            tr: "Ankara'da yaşadığını söyledi.",
            note: "am → was",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "82-ex-82-1-1",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Anlatım" alt konusu hangi ana konuya aittir?',
      options: [
        "Dolaylı Anlatım",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Dolaylı Anlatım" başlığı altındadır.',
    },
    {
      id: "82-ex-82-1-2",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Dolaylı Anlatım" için doğru yaklaşım hangisidir?',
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
      id: "82-tf-82-1-1",
      subtopicId: "82-1",
      type: "true_false",
      prompt:
        '"Dolaylı Anlatım" başlığı "Dolaylı Anlatım" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Dolaylı Anlatım" konusu altında işlenir.',
    },
    {
      id: "82-fb-82-1-1",
      subtopicId: "82-1",
      type: "fill_blank",
      prompt: '"Dolaylı Anlatım" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "82-match-1",
      subtopicId: "82-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Reported Speech",
          right: "Dolaylı Anlatım",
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
      id: "82-cw-1",
      subtopicId: "82-1",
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
      id: "82-listen-01",
      subtopicId: "82-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Say",
      answer: "Say",
      acceptedAnswers: ["Say", "say"],
    },
  ],
  quiz: [
    {
      id: "quiz-82-82-1-1",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Anlatım" alt konusu hangi ana konuya aittir?',
      options: [
        "Dolaylı Anlatım",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Dolaylı Anlatım" başlığı altındadır.',
    },
    {
      id: "quiz-82-82-1-2",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Dolaylı Anlatım" için doğru yaklaşım hangisidir?',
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
      id: "quiz-82-82-1-3",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Anlatım" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-82-level",
      subtopicId: "82-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Anlatım" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "B1", "Seviye yok", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Dolaylı Anlatım konusunu pekiştiren quiz. Başarılar.",
};
