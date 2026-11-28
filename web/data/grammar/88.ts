import type { TopicContent } from "@/data/grammar/types";

export const topicContent88: TopicContent = {
  topicId: "88",
  level: "B1",
  title: "İlgi Zamirleri",
  titleEng: "Relative Pronouns",
  titleEx: "Who, Whom, Whose, Which, That",
  intro:
    "Bu bölümde **\\who\\**, **\\whom\\**, **\\whose\\**, **\\which\\**, **\\that\\** ilgi zamirlerinin rollerini ayırt etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "88-1",
        title: "İlgi Zamirleri",
        titleEn: "Relative Pronouns",
        paragraphs: [
          "**\\Who\\** özne; **\\whom\\** nesne (resmi); **\\whose\\** sahiplik: **\\The student whose project won…\\**",
          "**\\Which\\** nesneler ve hayvanlar; **\\that\\** tanımlayıcıda her ikisi için.",
          "Edilgen veya nesne konumunda **\\whom\\** nadiren konuşmada **\\who\\** ile değiştirilir; yazıda nesne için **\\whom\\** doğru seçenektir.",
          "Her zamir türü için birer örnek cümle topla.",
        ],
        examplesTitle: "İlgi zamirleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The woman \\who\\ \\answered\\ is the manager.",
            tr: "Cevap veren kadın müdür.",
            note: "who (özne)",
          },
          {
            en: "The person \\whom\\ I \\met\\ was friendly.",
            tr: "Tanıştığım kişi samimiydi.",
            note: "whom (nesne)",
          },
          {
            en: "The boy \\whose\\ bike \\was stolen\\ cried.",
            tr: "Bisikleti çalınan çocuk ağladı.",
            note: "whose",
          },
          {
            en: "The dog \\which\\ \\barked\\ all night annoyed us.",
            tr: "Bütün gece havlayan köpek bizi rahatsız etti.",
            note: "which",
          },
          {
            en: "That's the reason \\that\\ \\matters\\ most.",
            tr: "En çok önem taşıyan sebep bu.",
            note: "that",
          },
          {
            en: "The company \\whose\\ logo is blue is hiring.",
            tr: "Logosu mavi olan şirket işe alıyor.",
            note: "whose + şirket",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "88-ex-88-1-1",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt: '"İlgi Zamirleri" alt konusu hangi ana konuya aittir?',
      options: [
        "İlgi Zamirleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İlgi Zamirleri" başlığı altındadır.',
    },
    {
      id: "88-ex-88-1-2",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "İlgi Zamirleri" için doğru yaklaşım hangisidir?',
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
      id: "88-tf-88-1-1",
      subtopicId: "88-1",
      type: "true_false",
      prompt:
        '"İlgi Zamirleri" başlığı "İlgi Zamirleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İlgi Zamirleri" konusu altında işlenir.',
    },
    {
      id: "88-fb-88-1-1",
      subtopicId: "88-1",
      type: "fill_blank",
      prompt: '"İlgi Zamirleri" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "88-match-1",
      subtopicId: "88-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Relative Pronouns",
          right: "İlgi Zamirleri",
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
      id: "88-cw-1",
      subtopicId: "88-1",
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
      id: "88-listen-01",
      subtopicId: "88-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Who",
      answer: "Who",
      acceptedAnswers: ["Who", "who"],
    },
  ],
  quiz: [
    {
      id: "quiz-88-88-1-1",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt: '"İlgi Zamirleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "İlgi Zamirleri",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "İlgi Zamirleri" başlığı altındadır.',
    },
    {
      id: "quiz-88-88-1-2",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "İlgi Zamirleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-88-88-1-3",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt: '"İlgi Zamirleri" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-88-level",
      subtopicId: "88-1",
      type: "multiple_choice",
      prompt: '"İlgi Zamirleri" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İlgi Zamirleri konusunu pekiştiren quiz. Başarılar.",
};
