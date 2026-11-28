import type { TopicContent } from "@/data/grammar/types";

export const topicContent106: TopicContent = {
  topicId: "106",
  level: "B2",
  title: "Karma Koşul Cümleleri",
  titleEng: "Mixed Conditionals",
  titleEx: "If I Had, I Would Be, Mixed Types",
  intro:
    "Bu bölümde farklı koşul türlerinin karıştığı **karma koşul cümlelerini** öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "106-1",
        title: "Karma Koşul Cümleleri",
        titleEn: "Mixed Conditionals",
        paragraphs: [
          "Klasik karma: geçmiş koşul + şimdiki sonuç **\\If I had studied medicine, I would be a doctor now.\\**",
          "Tersi: şimdiki koşul + geçmiş sonuç **\\If I were braver, I would have asked her out.\\**",
          "Zaman çizgisi karışık olsa da anlam net olmalı.",
          "Bir karma koşul cümlesi yaz ve Türkçe karşılığını kontrol et.",
        ],
        examplesTitle: "Karma koşullar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I had taken\\ the job, I \\would be\\ richer now.",
            tr: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
            note: "past → present",
          },
          {
            en: "\\If I were\\ better at maths, I \\would have passed\\.",
            tr: "Matematikte daha iyi olsaydım geçerdin.",
            note: "present → past",
          },
          {
            en: "\\If she hadn't missed\\ the train, she \\would be\\ here.",
            tr: "Treni kaçırmasaydı burada olurdu.",
            note: "karma",
          },
          {
            en: "\\If I spoke\\ French, I \\would have understood\\.",
            tr: "Fransızca konuşsaydım anlardım.",
            note: "second + third sonuç",
          },
          {
            en: "\\If he had saved\\ money, he \\could buy\\ a car now.",
            tr: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
            note: "could",
          },
          {
            en: "\\If they were\\ more careful, they \\wouldn't have lost\\ it.",
            tr: "Daha dikkatli olsalardı kaybetmezlerdi.",
            note: "karma zıtlık",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "106-ex-106-1-1",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"Karma Koşul Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Karma Koşul Cümleleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Karma Koşul Cümleleri" başlığı altındadır.',
    },
    {
      id: "106-ex-106-1-2",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Karma Koşul Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "106-tf-106-1-1",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"Karma Koşul Cümleleri" başlığı "Karma Koşul Cümleleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Karma Koşul Cümleleri" konusu altında işlenir.',
    },
    {
      id: "106-fb-106-1-1",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt: '"Karma Koşul Cümleleri" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "106-match-1",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Mixed Conditionals",
          right: "Karma Koşul Cümleleri",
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
      id: "106-cw-1",
      subtopicId: "106-1",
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
      id: "106-listen-01",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "If I Had",
      answer: "If I Had",
      acceptedAnswers: ["If I Had", "if i had"],
    },
  ],
  quiz: [
    {
      id: "quiz-106-106-1-1",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"Karma Koşul Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Karma Koşul Cümleleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Karma Koşul Cümleleri" başlığı altındadır.',
    },
    {
      id: "quiz-106-106-1-2",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Karma Koşul Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-106-106-1-3",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"Karma Koşul Cümleleri" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Sadece dinleyip bırakmak",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-106-level",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"Karma Koşul Cümleleri" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "B2"],
      correctIndex: 3,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Karma Koşul Cümleleri konusunu pekiştiren quiz. Başarılar.",
};
