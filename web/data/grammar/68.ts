import type { TopicContent } from "@/data/grammar/types";

export const topicContent68: TopicContent = {
  topicId: "68",
  level: "B1",
  title: "Past Simple vs Past Continuous",
  titleEng: "Past Simple vs Past Continuous",
  titleEx: "Past Simple, Past Continuous, When, While",
  intro:
    "Bu bölümde **\\Past Simple\\** ile **\\Past Continuous\\** zamanlarını **\\when\\** ve **\\while\\** bağlamlarında doğru eşleştirmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "68-1",
        title: "Past Simple vs Past Continuous",
        titleEn: "Past Simple vs Past Continuous",
        paragraphs: [
          "**\\Past Simple\\** tek seferlik tamamlanmış geçmiş: **\\I met her last year.\\** **\\Past Continuous\\** o anda süren geçmiş: **\\I was meeting clients all day.\\** (gün boyu süren faaliyet)",
          "Klasik kalıp: **\\Past Continuous\\** + **\\when\\** + **\\Past Simple\\**. Uzun eylem kesilir: **\\We were talking when the boss arrived.\\**",
          "**\\While\\** + **\\Past Continuous\\** iki eşzamanlı süreci anlatır. Özne değişince her iki yan cümle de **\\Continuous\\** olabilir.",
          "Kısa bir hikâye yaz (3–4 cümle): en az bir **\\when\\** ve bir **\\while\\** cümlesi içersin.",
        ],
        examplesTitle: "Past Simple vs Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\walked\\ to work yesterday.",
            tr: "Dün işe yürüdüm.",
            note: "Past Simple",
          },
          {
            en: "I \\was walking\\ when it \\started\\ to snow.",
            tr: "Kar yağmaya başladığında yürüyordum.",
            note: "when",
          },
          {
            en: "\\While\\ she \\was cooking\\, he \\set\\ the table.",
            tr: "O yemek yaparken o masayı kurdu.",
            note: "while + Simple",
          },
          {
            en: "They \\were laughing\\ \\while\\ we \\were waiting\\.",
            tr: "Biz beklerken onlar gülüyordu.",
            note: "iki Continuous",
          },
          {
            en: "He \\broke\\ his arm \\while\\ he \\was skiing\\.",
            tr: "Kayak yaparken kolunu kırdı.",
            note: "kısa + uzun",
          },
          {
            en: "What \\were you doing\\ when the alarm \\went off\\?",
            tr: "Alarm çaldığında ne yapıyordun?",
            note: "soru",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "68-ex-68-1-1",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"Past Simple vs Past Continuous" alt konusu hangi ana konuya aittir?',
      options: [
        "Past Simple vs Past Continuous",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Past Simple vs Past Continuous" başlığı altındadır.',
    },
    {
      id: "68-ex-68-1-2",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Past Simple vs Past Continuous" için doğru yaklaşım hangisidir?',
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
      id: "68-tf-68-1-1",
      subtopicId: "68-1",
      type: "true_false",
      prompt:
        '"Past Simple vs Past Continuous" başlığı "Past Simple vs Past Continuous" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Past Simple vs Past Continuous" konusu altında işlenir.',
    },
    {
      id: "68-fb-68-1-1",
      subtopicId: "68-1",
      type: "fill_blank",
      prompt:
        '"Past Simple vs Past Continuous" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "68-match-1",
      subtopicId: "68-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Simple vs Past Continuous",
          right: "Past Simple vs Past Continuous",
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
      id: "68-cw-1",
      subtopicId: "68-1",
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
      id: "68-listen-01",
      subtopicId: "68-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Past Simple",
      answer: "Past Simple",
      acceptedAnswers: ["Past Simple", "past simple"],
    },
  ],
  quiz: [
    {
      id: "quiz-68-68-1-1",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        '"Past Simple vs Past Continuous" alt konusu hangi ana konuya aittir?',
      options: [
        "Past Simple vs Past Continuous",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Past Simple vs Past Continuous" başlığı altındadır.',
    },
    {
      id: "quiz-68-68-1-2",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Past Simple vs Past Continuous" için doğru yaklaşım hangisidir?',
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
      id: "quiz-68-68-1-3",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt: '"Past Simple vs Past Continuous" çalışırken hangisi doğrudur?',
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
      id: "quiz-68-level",
      subtopicId: "68-1",
      type: "multiple_choice",
      prompt: '"Past Simple vs Past Continuous" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "B1", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Past Simple vs Past Continuous konusunu pekiştiren quiz. Başarılar.",
};
