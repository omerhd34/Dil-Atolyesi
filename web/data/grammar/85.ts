import type { TopicContent } from "@/data/grammar/types";

export const topicContent85: TopicContent = {
  topicId: "85",
  level: "B1",
  title: "Aktarım Fiilleri",
  titleEng: "Reporting Verbs",
  titleEx: "Deny, Admit, Suggest, Advise, Warn, Insist",
  intro:
    "Bu bölümde **\\deny\\**, **\\admit\\**, **\\suggest\\**, **\\warn\\** gibi **aktarım fiillerini** **\\that\\** veya **\\‑ing\\** ile kullanmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "85-1",
        title: "Aktarım Fiilleri",
        titleEn: "Reporting Verbs",
        paragraphs: [
          "Aktarım fiilleri dolaylı anlatımı çeşitlendirir: **\\He denied that he had taken the money.\\** **\\She admitted stealing the pen.\\** (= **\\admitted that she had stolen\\**)",
          "**\\Suggest\\** + **\\‑ing\\** veya **\\that\\** + should: **\\He suggested going home.\\** **\\Warn\\** + object + **\\not to\\**: **\\They warned us not to swim.\\**",
          "Fiil seçimi anlamı netleştirir: inkâr, kabul, öneri, uyarı.",
          "Bir tartışma özetinde **\\deny\\**, **\\admit\\**, **\\suggest\\** içeren üç cümle kur.",
        ],
        examplesTitle: "Aktarım fiilleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "He \\denied\\ (that) he \\had lied\\.",
            tr: "Yalan söylediğini inkâr etti.",
            note: "deny + that",
          },
          {
            en: "She \\admitted\\ \\making\\ a mistake.",
            tr: "Hata yaptığını kabul etti.",
            note: "admit + -ing",
          },
          {
            en: "They \\suggested\\ \\leaving\\ early.",
            tr: "Erken ayrılmayı önerdiler.",
            note: "suggest + -ing",
          },
          {
            en: "The guide \\warned\\ us \\not to feed\\ the animals.",
            tr: "Rehber hayvanları beslemememiz konusunda uyardı.",
            note: "warn + not to",
          },
          {
            en: "He \\insisted\\ (that) we \\should stay\\.",
            tr: "Kalışmamızda ısrar etti.",
            note: "insist + should",
          },
          {
            en: "She \\advised\\ me \\to see\\ a doctor.",
            tr: "Doktora gitmemi tavsiye etti.",
            note: "advise + to",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "85-ex-85-1-1",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt: '"Aktarım Fiilleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Aktarım Fiilleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Aktarım Fiilleri" başlığı altındadır.',
    },
    {
      id: "85-ex-85-1-2",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Aktarım Fiilleri" için doğru yaklaşım hangisidir?',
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
      id: "85-tf-85-1-1",
      subtopicId: "85-1",
      type: "true_false",
      prompt:
        '"Aktarım Fiilleri" başlığı "Aktarım Fiilleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Aktarım Fiilleri" konusu altında işlenir.',
    },
    {
      id: "85-fb-85-1-1",
      subtopicId: "85-1",
      type: "fill_blank",
      prompt: '"Aktarım Fiilleri" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "85-match-1",
      subtopicId: "85-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Reporting Verbs",
          right: "Aktarım Fiilleri",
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
      id: "85-cw-1",
      subtopicId: "85-1",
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
      id: "85-listen-01",
      subtopicId: "85-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Deny",
      answer: "Deny",
      acceptedAnswers: ["Deny", "deny"],
    },
  ],
  quiz: [
    {
      id: "quiz-85-85-1-1",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt: '"Aktarım Fiilleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "Aktarım Fiilleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Aktarım Fiilleri" başlığı altındadır.',
    },
    {
      id: "quiz-85-85-1-2",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Aktarım Fiilleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-85-85-1-3",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt: '"Aktarım Fiilleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-85-level",
      subtopicId: "85-1",
      type: "multiple_choice",
      prompt: '"Aktarım Fiilleri" konusu hangi seviyeye aittir?',
      options: ["B1", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Aktarım Fiilleri konusunu pekiştiren quiz. Başarılar.",
};
