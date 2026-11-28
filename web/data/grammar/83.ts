import type { TopicContent } from "@/data/grammar/types";

export const topicContent83: TopicContent = {
  topicId: "83",
  level: "B1",
  title: "Dolaylı Sorular",
  titleEng: "Reported Questions",
  titleEx: "Ask, If, Whether, Wh- Words",
  intro:
    "Bu bölümde **\\ask\\**, **\\if\\** / **\\whether\\** ve **wh-** kelimeleriyle **dolaylı soru** aktarımını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "83-1",
        title: "Dolaylı Sorular",
        titleEn: "Reported Questions",
        paragraphs: [
          "Dolaylı soru aktarımı: **\\He asked if I was ready.\\** Doğrudan **\\Are you ready?\\** → dolaylı düz cümle düzeni.",
          "**\\Ask\\** + kişi (opsiyonel) + **\\if/whether\\** veya wh-: **\\She asked me where I lived.\\**",
          "Zaman kayması: **\\do/does\\** kalkar, **\\did\\** → **\\had\\** veya geçmiş zaman: **\\Did you see him?\\** → **\\She asked if I had seen him.\\**",
          "İki doğrudan soruyu **\\asked\\** ile dolaylı biçime dönüştür.",
        ],
        examplesTitle: "Dolaylı sorular (B1)",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She \\asked\\ if I \\was\\ coming.",
            tr: "Gelip gelmeyeceğimi sordu.",
            note: "if",
          },
          {
            en: "He \\asked\\ me \\where\\ I \\had parked\\.",
            tr: "Nereye park ettiğimi sordu.",
            note: "wh- + backshift",
          },
          {
            en: "They \\asked\\ \\whether\\ we \\wanted\\ tea.",
            tr: "Çay isteyip istemediğimizi sordular.",
            note: "whether",
          },
          {
            en: "I \\asked\\ what time the shop \\opened\\.",
            tr: "Dükkanın saat kaçta açıldığını sordum.",
            note: "what time",
          },
          {
            en: "She \\asked\\ him \\why\\ he \\was\\ late.",
            tr: "Neden geç kaldığını sordu.",
            note: "why",
          },
          {
            en: "He \\asked\\ if I \\could\\ help.",
            tr: "Yardım edip edemeyeceğimi sordu.",
            note: "modal",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "83-ex-83-1-1",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Sorular" alt konusu hangi ana konuya aittir?',
      options: [
        "Dolaylı Sorular",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Dolaylı Sorular" başlığı altındadır.',
    },
    {
      id: "83-ex-83-1-2",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Dolaylı Sorular" için doğru yaklaşım hangisidir?',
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
      id: "83-tf-83-1-1",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"Dolaylı Sorular" başlığı "Dolaylı Sorular" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Dolaylı Sorular" konusu altında işlenir.',
    },
    {
      id: "83-fb-83-1-1",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt: '"Dolaylı Sorular" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "83-match-1",
      subtopicId: "83-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Reported Questions",
          right: "Dolaylı Sorular",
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
      id: "83-cw-1",
      subtopicId: "83-1",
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
      id: "83-listen-01",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Ask",
      answer: "Ask",
      acceptedAnswers: ["Ask", "ask"],
    },
  ],
  quiz: [
    {
      id: "quiz-83-83-1-1",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Sorular" alt konusu hangi ana konuya aittir?',
      options: [
        "Dolaylı Sorular",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Dolaylı Sorular" başlığı altındadır.',
    },
    {
      id: "quiz-83-83-1-2",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Dolaylı Sorular" için doğru yaklaşım hangisidir?',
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
      id: "quiz-83-83-1-3",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Sorular" çalışırken hangisi doğrudur?',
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
      id: "quiz-83-level",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Sorular" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "B1", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Dolaylı Sorular konusunu pekiştiren quiz. Başarılar.",
};
