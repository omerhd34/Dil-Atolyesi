import type { TopicContent } from "@/data/grammar/types";

export const topicContent61: TopicContent = {
  topicId: "61",
  level: "A2",
  title: "Dolaylı Sorular",
  titleEng: "Indirect Questions",
  titleEx: "Could You Tell Me, What Time Is It, Indirect Questions",
  intro:
    "Bu bölümde doğrudan soru yerine **dolaylı soru** kalıplarını (**\\Could you tell me\\**, **\\Do you know\\**) kullanarak daha kibar sorular kurmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "61-1",
        title: "Dolaylı Sorular",
        titleEn: "Indirect Questions",
        paragraphs: [
          "Doğrudan soruda yardımcı fiil öznenin önündedir: **\\Where is the station?\\** Dolaylı soruda önce giriş ifadesi gelir, ardından **düz cümle düzeni** korunur: **\\Could you tell me where the station is?\\**",
          "**\\Could you tell me\\**, **\\Do you know\\**, **\\I wonder\\** gibi kalıplar konuşmayı yumuşatır. **\\Yes\\** / **\\No\\** sorularında **\\if\\** veya **\\whether\\** kullanılır: **\\Do you know if she is at home?\\**",
          "Wh- sorularında soru kelimesi cümle içinde kalır; **\\do\\** / **\\does\\** eklenmez: **\\Can you explain what this means?\\** Zaman ve kişi uyumuna dikkat et.",
          "Bir turist senaryosunda en az üç **dolaylı soru** kur; doğrudan karşılıklarını da yazarak farkı gör.",
        ],
        examplesTitle: "Dolaylı soru örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Could you tell me \\where the post office is\\?",
            tr: "Postanenin nerede olduğunu söyler misiniz?",
            note: "wh + düz düzen",
          },
          {
            en: "Do you know \\if the shop is open\\?",
            tr: "Dükkanın açık olup olmadığını biliyor musun?",
            note: "if / whether",
          },
          {
            en: "Can you tell me \\what time the train leaves\\?",
            tr: "Trenin saat kaçta kalktığını söyleyebilir misin?",
            note: "dolaylı wh",
          },
          {
            en: "I wonder \\why he didn't call\\.",
            tr: "Neden aramadığını merak ediyorum.",
            note: "I wonder",
          },
          {
            en: "Do you know \\how much this costs\\?",
            tr: "Bunun ne kadar tuttuğunu biliyor musun?",
            note: "how much",
          },
          {
            en: "Could you show me \\how to get there\\?",
            tr: "Oraya nasıl gideceğimi gösterebilir misiniz?",
            note: "how to",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "61-ex-61-1-1",
      subtopicId: "61-1",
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
      id: "61-ex-61-1-2",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Dolaylı Sorular" için doğru yaklaşım hangisidir?',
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
      id: "61-tf-61-1-1",
      subtopicId: "61-1",
      type: "true_false",
      prompt:
        '"Dolaylı Sorular" başlığı "Dolaylı Sorular" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Dolaylı Sorular" konusu altında işlenir.',
    },
    {
      id: "61-fb-61-1-1",
      subtopicId: "61-1",
      type: "fill_blank",
      prompt: '"Dolaylı Sorular" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "61-match-1",
      subtopicId: "61-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Indirect Questions",
          right: "Dolaylı Sorular",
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
      id: "61-cw-1",
      subtopicId: "61-1",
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
      id: "61-listen-01",
      subtopicId: "61-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Could You Tell Me",
      answer: "Could You Tell Me",
      acceptedAnswers: ["Could You Tell Me", "could you tell me"],
    },
  ],
  quiz: [
    {
      id: "quiz-61-61-1-1",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Sorular" alt konusu hangi ana konuya aittir?',
      options: [
        "Dolaylı Sorular",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Dolaylı Sorular" başlığı altındadır.',
    },
    {
      id: "quiz-61-61-1-2",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Dolaylı Sorular" için doğru yaklaşım hangisidir?',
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
      id: "quiz-61-61-1-3",
      subtopicId: "61-1",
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
      id: "quiz-61-level",
      subtopicId: "61-1",
      type: "multiple_choice",
      prompt: '"Dolaylı Sorular" konusu hangi seviyeye aittir?',
      options: ["A2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Dolaylı Sorular konusunu pekiştiren quiz. Başarılar.",
};
