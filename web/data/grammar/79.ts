import type { TopicContent } from "@/data/grammar/types";

export const topicContent79: TopicContent = {
  topicId: "79",
  level: "B1",
  title: "Geçmişte Tavsiye ve Pişmanlık",
  titleEng: "Should Have / Shouldn't Have",
  titleEx: "Should Have, Shouldn't Have, Regret",
  intro:
    "Bu bölümde **\\should have\\** ve **\\shouldn't have\\** ile geçmişe dönük **tavsiye, eleştiri ve pişmanlık** ifade etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "79-1",
        title: "Geçmişte Tavsiye ve Pişmanlık",
        titleEn: "Should Have / Shouldn't Have",
        paragraphs: [
          "**\\Should have + V3\\** «yapmalıydım (yapmadım)»: **\\I should have studied harder.\\** **\\Shouldn't have\\** «yapmamalıydım (yaptım)»: **\\You shouldn't have eaten so much.\\**",
          "Başkasına yumuşak eleştiri: **\\You should have called me.\\** Pişmanlık ve «keşke» tonu taşır.",
          "**\\Ought to have\\** aynı ailede daha resmi bir alternatiftir; konuşmada **\\should have\\** daha yaygındır.",
          "Geçmiş haftandan bir pişmanlık ve bir doğru karar seç; her biri için **\\should have\\** veya **\\shouldn't have\\** kullan.",
        ],
        examplesTitle: "Should have / pişmanlık",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\should have saved\\ more money.",
            tr: "Daha çok para biriktirmeliydim.",
            note: "pişmanlık",
          },
          {
            en: "You \\shouldn't have told\\ him the secret.",
            tr: "Ona sırrı anlatmamalıydın.",
            note: "eleştiri",
          },
          {
            en: "We \\should have left\\ earlier.",
            tr: "Daha erken çıkmalıydık.",
            note: "zaman",
          },
          {
            en: "She \\should have worn\\ a coat.",
            tr: "Palto giymeliydi.",
            note: "tavsiye (geçmiş)",
          },
          {
            en: "I \\shouldn't have shouted\\ at you.",
            tr: "Sana bağırmamalıydım.",
            note: "özür",
          },
          {
            en: "\\Should I have called\\ first?",
            tr: "Önce aramalı mıydım?",
            note: "soru",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "79-ex-79-1-1",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Tavsiye ve Pişmanlık" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmişte Tavsiye ve Pişmanlık",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geçmişte Tavsiye ve Pişmanlık" başlığı altındadır.',
    },
    {
      id: "79-ex-79-1-2",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Geçmişte Tavsiye ve Pişmanlık" için doğru yaklaşım hangisidir?',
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
      id: "79-tf-79-1-1",
      subtopicId: "79-1",
      type: "true_false",
      prompt:
        '"Geçmişte Tavsiye ve Pişmanlık" başlığı "Geçmişte Tavsiye ve Pişmanlık" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geçmişte Tavsiye ve Pişmanlık" konusu altında işlenir.',
    },
    {
      id: "79-fb-79-1-1",
      subtopicId: "79-1",
      type: "fill_blank",
      prompt:
        '"Geçmişte Tavsiye ve Pişmanlık" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "79-match-1",
      subtopicId: "79-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Should Have / Shouldn't Have",
          right: "Geçmişte Tavsiye ve Pişmanlık",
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
      id: "79-cw-1",
      subtopicId: "79-1",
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
      id: "79-listen-01",
      subtopicId: "79-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Should Have",
      answer: "Should Have",
      acceptedAnswers: ["Should Have", "should have"],
    },
  ],
  quiz: [
    {
      id: "quiz-79-79-1-1",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Tavsiye ve Pişmanlık" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
        "Geçmişte Tavsiye ve Pişmanlık",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "Geçmişte Tavsiye ve Pişmanlık" başlığı altındadır.',
    },
    {
      id: "quiz-79-79-1-2",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Geçmişte Tavsiye ve Pişmanlık" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Örnekleri okuyup kısa pratik yapmak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-79-79-1-3",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Tavsiye ve Pişmanlık" çalışırken hangisi doğrudur?',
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
      id: "quiz-79-level",
      subtopicId: "79-1",
      type: "multiple_choice",
      prompt: '"Geçmişte Tavsiye ve Pişmanlık" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Geçmişte Tavsiye ve Pişmanlık konusunu pekiştiren quiz. Başarılar.",
};
