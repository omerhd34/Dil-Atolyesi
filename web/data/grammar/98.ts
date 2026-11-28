import type { TopicContent } from "@/data/grammar/types";

export const topicContent98: TopicContent = {
  topicId: "98",
  level: "B1",
  title: "Derece ve Vurgu",
  titleEng: "Degree and Emphasis",
  titleEx: "So, Such, So That, Such That",
  intro:
    "Bu bölümde **\\so\\**, **\\such\\**, **\\so that\\** ve **\\such that\\** ile derece ve vurgu ifade etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "98-1",
        title: "Derece ve Vurgu",
        titleEn: "Degree and Emphasis",
        paragraphs: [
          "**\\So\\** + sıfat/zarf: **\\so tired\\**, **\\so quickly\\**. **\\Such\\** + (sıfat) + isim: **\\such a mess\\**, **\\such good weather\\**.",
          "**\\So that\\** amaç: **\\I left early so that I wouldn't be late.\\**",
          "**\\So … that\\** / **\\such … that\\** sonuç: **\\It was so hot that we stayed inside.\\**",
          "Bir **\\so\\** ve bir **\\such\\** cümlesi kur.",
        ],
        examplesTitle: "So / such",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She was \\so tired\\ that she fell asleep.",
            tr: "O kadar yorgundu ki uyudu.",
            note: "so + adj + that",
          },
          {
            en: "It was \\such a\\ beautiful day.",
            tr: "Öyle güzel bir gündü.",
            note: "such a + noun",
          },
          {
            en: "He spoke \\so quickly\\ I couldn't follow.",
            tr: "O kadar hızlı konuştu ki takip edemedim.",
            note: "so + adverb",
          },
          {
            en: "They had \\such good luck\\.",
            tr: "Öyle iyi şansları vardı.",
            note: "such + uncountable",
          },
          {
            en: "I brought a map \\so that\\ we \\wouldn't get lost\\.",
            tr: "Kaybolmamak için harita getirdim.",
            note: "so that",
          },
          {
            en: "It was \\such\\ an expensive \\car\\ that nobody bought it.",
            tr: "Araba o kadar pahalıydı ki kimse almadı.",
            note: "such … that",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "98-ex-98-1-1",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt: '"Derece ve Vurgu" alt konusu hangi ana konuya aittir?',
      options: [
        "Derece ve Vurgu",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Derece ve Vurgu" başlığı altındadır.',
    },
    {
      id: "98-ex-98-1-2",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Derece ve Vurgu" için doğru yaklaşım hangisidir?',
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
      id: "98-tf-98-1-1",
      subtopicId: "98-1",
      type: "true_false",
      prompt:
        '"Derece ve Vurgu" başlığı "Derece ve Vurgu" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Derece ve Vurgu" konusu altında işlenir.',
    },
    {
      id: "98-fb-98-1-1",
      subtopicId: "98-1",
      type: "fill_blank",
      prompt: '"Derece ve Vurgu" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "98-match-1",
      subtopicId: "98-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Degree and Emphasis",
          right: "Derece ve Vurgu",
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
      id: "98-cw-1",
      subtopicId: "98-1",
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
      id: "98-listen-01",
      subtopicId: "98-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "So",
      answer: "So",
      acceptedAnswers: ["So", "so"],
    },
  ],
  quiz: [
    {
      id: "quiz-98-98-1-1",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt: '"Derece ve Vurgu" alt konusu hangi ana konuya aittir?',
      options: [
        "Derece ve Vurgu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Derece ve Vurgu" başlığı altındadır.',
    },
    {
      id: "quiz-98-98-1-2",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Derece ve Vurgu" için doğru yaklaşım hangisidir?',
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
      id: "quiz-98-98-1-3",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt: '"Derece ve Vurgu" çalışırken hangisi doğrudur?',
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
      id: "quiz-98-level",
      subtopicId: "98-1",
      type: "multiple_choice",
      prompt: '"Derece ve Vurgu" konusu hangi seviyeye aittir?',
      options: ["B1", "Belirsiz", "Seviye yok", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Derece ve Vurgu konusunu pekiştiren quiz. Başarılar.",
};
