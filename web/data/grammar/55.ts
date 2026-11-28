import type { TopicContent } from "@/data/grammar/types";

export const topicContent55: TopicContent = {
  topicId: "55",
  level: "A2",
  title: "Temel İlgi Cümlecikleri",
  titleEng: "Basic Relative Clauses",
  titleEx: "Who, Which, That, Where, Basic Relative Clauses",
  intro:
    "Bu bölümde **\\who\\**, **\\which\\**, **\\that\\** ve **\\where\\** ile isimleri tanımlayan **temel ilgi cümleciklerini** öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "55-1",
        title: "Temel İlgi Cümlecikleri",
        titleEn: "Basic Relative Clauses",
        paragraphs: [
          "**\\Who\\** kişiler için: **\\The woman who called is my teacher.\\** **\\Which\\** hayvan ve eşya için; **\\that\\** ikisi için de kullanılır.",
          "**\\Where\\** yer bildirir: **\\the town where I was born\\**.",
          "İlgi zamiri cümleyi **sıfat cümlesi** gibi tamamlar; iki cümleyi birleştirir.",
          "Aynı kişi veya nesne hakkında iki cümleyi **who / which / where** ile birleştir.",
        ],
        examplesTitle: "Relative clauses",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The man \\who\\ lives next door is friendly.",
            tr: "Yan dairede oturan adam sempatik.",
            note: "who",
          },
          {
            en: "This is the book \\which\\ I bought.",
            tr: "Bu satın aldığım kitap.",
            note: "which",
          },
          {
            en: "I know a place \\where\\ we can sit.",
            tr: "Oturabileceğimiz bir yer biliyorum.",
            note: "where",
          },
          {
            en: "The cake \\that\\ she made was delicious.",
            tr: "Yaptığı kek lezzetliydi.",
            note: "that",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "55-ex-55-1-1",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt: '"Temel İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Temel İlgi Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Temel İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "55-ex-55-1-2",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Temel İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "55-tf-55-1-1",
      subtopicId: "55-1",
      type: "true_false",
      prompt:
        '"Temel İlgi Cümlecikleri" başlığı "Temel İlgi Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Temel İlgi Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "55-fb-55-1-1",
      subtopicId: "55-1",
      type: "fill_blank",
      prompt: '"Temel İlgi Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "55-match-1",
      subtopicId: "55-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Basic Relative Clauses",
          right: "Temel İlgi Cümlecikleri",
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
      id: "55-cw-1",
      subtopicId: "55-1",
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
      id: "55-listen-01",
      subtopicId: "55-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Who",
      answer: "Who",
      acceptedAnswers: ["Who", "who"],
    },
  ],
  quiz: [
    {
      id: "quiz-55-55-1-1",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt: '"Temel İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Temel İlgi Cümlecikleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Temel İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-55-55-1-2",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Temel İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-55-55-1-3",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt: '"Temel İlgi Cümlecikleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-55-level",
      subtopicId: "55-1",
      type: "multiple_choice",
      prompt: '"Temel İlgi Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "A2"],
      correctIndex: 3,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Temel İlgi Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
