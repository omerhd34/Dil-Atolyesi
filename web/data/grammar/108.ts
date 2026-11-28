import type { TopicContent } from "@/data/grammar/types";

export const topicContent108: TopicContent = {
  topicId: "108",
  level: "B2",
  title: "Devrik Koşul Cümleleri",
  titleEng: "Inverted Conditionals",
  titleEx: "Had I Known, Were I You, Should You Need",
  intro:
    "Bu bölümde **\\Had I known\\**, **\\Were I you\\**, **\\Should you need\\** gibi **devrik koşul** kalıplarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "108-1",
        title: "Devrik Koşul Cümleleri",
        titleEn: "Inverted Conditionals",
        paragraphs: [
          "Devrik düzen resmi ve edebi: **\\Had I known, I would have come.\\** (= **\\If I had known…\\**)",
          "**\\Were\\** başta: **\\Were I rich, I would travel.\\** **\\Should\\** «eğer … olursa» (nadir): **\\Should you need help, call me.\\**",
          "**\\If\\** atlanır; yardımcı fiil öznenin önünde.",
          "Bir **\\If I had\\** cümlesini devrik biçime çevir.",
        ],
        examplesTitle: "Devrik koşul",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Had I known\\, I \\would have told\\ you.",
            tr: "Bilseydim sana söylerdim.",
            note: "Had + özne",
          },
          {
            en: "\\Were I\\ in your position, I \\would refuse\\.",
            tr: "Senin yerinde olsam reddederdim.",
            note: "Were I",
          },
          {
            en: "\\Should you need\\ anything, \\call\\ us.",
            tr: "Bir şeye ihtiyacınız olursa arayın.",
            note: "Should you",
          },
          {
            en: "\\Had they arrived\\ earlier, they \\would have seen\\ her.",
            tr: "Daha erken gelselerdi onu görürlerdi.",
            note: "Had they",
          },
          {
            en: "\\Were\\ it \\not for\\ your help, I \\would fail\\.",
            tr: "Yardımın olmasa başarısız olurdum.",
            note: "were it not for",
          },
          {
            en: "\\Had\\ we \\left\\ sooner, we \\wouldn't be\\ stuck.",
            tr: "Daha erken çıksaydık sıkışmış olmazdık.",
            note: "karma + devrik",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "108-ex-108-1-1",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt: '"Devrik Koşul Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Devrik Koşul Cümleleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Devrik Koşul Cümleleri" başlığı altındadır.',
    },
    {
      id: "108-ex-108-1-2",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Devrik Koşul Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "108-tf-108-1-1",
      subtopicId: "108-1",
      type: "true_false",
      prompt:
        '"Devrik Koşul Cümleleri" başlığı "Devrik Koşul Cümleleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Devrik Koşul Cümleleri" konusu altında işlenir.',
    },
    {
      id: "108-fb-108-1-1",
      subtopicId: "108-1",
      type: "fill_blank",
      prompt: '"Devrik Koşul Cümleleri" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "108-match-1",
      subtopicId: "108-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Inverted Conditionals",
          right: "Devrik Koşul Cümleleri",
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
      id: "108-cw-1",
      subtopicId: "108-1",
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
      id: "108-listen-01",
      subtopicId: "108-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Had I Known",
      answer: "Had I Known",
      acceptedAnswers: ["Had I Known", "had i known"],
    },
  ],
  quiz: [
    {
      id: "quiz-108-108-1-1",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt: '"Devrik Koşul Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Devrik Koşul Cümleleri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "Devrik Koşul Cümleleri" başlığı altındadır.',
    },
    {
      id: "quiz-108-108-1-2",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Devrik Koşul Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-108-108-1-3",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt: '"Devrik Koşul Cümleleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-108-level",
      subtopicId: "108-1",
      type: "multiple_choice",
      prompt: '"Devrik Koşul Cümleleri" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "B2", "Belirsiz"],
      correctIndex: 2,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Devrik Koşul Cümleleri konusunu pekiştiren quiz. Başarılar.",
};
