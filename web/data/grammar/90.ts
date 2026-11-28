import type { TopicContent } from "@/data/grammar/types";

export const topicContent90: TopicContent = {
  topicId: "90",
  level: "B1",
  title: "Yaptırma ve İzin Yapıları",
  titleEng: "Make / Let / Allow",
  titleEx: "Make, Let, Allow, Be Allowed To",
  intro:
    "Bu bölümde **\\make\\**, **\\let\\**, **\\allow\\**, **\\be allowed to\\** ile zorlama, izin ve yaptırma ifade etmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "90-1",
        title: "Yaptırma ve İzin Yapıları",
        titleEn: "Make / Let / Allow",
        paragraphs: [
          "**\\Make\\** + nesne + **\\V1\\** (yargı olmadan zorla): **\\They made him apologise.\\** **\\Let\\** + nesne + **\\V1\\** (izin): **\\Let me help.\\**",
          "**\\Allow\\** + nesne + **\\to\\**: **\\She allowed him to go.\\** Pasif: **\\He is allowed to drive.\\**",
          "**\\Make\\** / **\\let\\** sonrası **\\to\\** yok; **\\allow\\** sonrası **\\to\\** zorunludur.",
          "Okul veya iş kurallarını üç cümlede **\\allow\\** ve **\\be allowed to\\** ile anlat.",
        ],
        examplesTitle: "Yaptırma ve izin",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The boss \\made\\ us \\work\\ late.",
            tr: "Patron geç saate çalışmaya zorladı.",
            note: "make + V1",
          },
          {
            en: "\\Let\\ me \\explain\\.",
            tr: "Açıklamama izin ver.",
            note: "let + V1",
          },
          {
            en: "They \\don't allow\\ smoking here.",
            tr: "Burada sigara içmeye izin vermiyorlar.",
            note: "allow + -ing",
          },
          {
            en: "Teenagers \\are not allowed to\\ drive alone.",
            tr: "Gençlere tek başına araba kullanma izni yok.",
            note: "be allowed to",
          },
          {
            en: "She \\let\\ the children \\stay\\ up.",
            tr: "Çocukların geç yatmasına izin verdi.",
            note: "let",
          },
          {
            en: "Rain \\made\\ us \\cancel\\ the trip.",
            tr: "Yağmur geziyi iptal etmeye zorladı.",
            note: "make",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "90-ex-90-1-1",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Yaptırma ve İzin Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Yaptırma ve İzin Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Yaptırma ve İzin Yapıları" başlığı altındadır.',
    },
    {
      id: "90-ex-90-1-2",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Yaptırma ve İzin Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "90-tf-90-1-1",
      subtopicId: "90-1",
      type: "true_false",
      prompt:
        '"Yaptırma ve İzin Yapıları" başlığı "Yaptırma ve İzin Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Yaptırma ve İzin Yapıları" konusu altında işlenir.',
    },
    {
      id: "90-fb-90-1-1",
      subtopicId: "90-1",
      type: "fill_blank",
      prompt: '"Yaptırma ve İzin Yapıları" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "90-match-1",
      subtopicId: "90-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Make / Let / Allow",
          right: "Yaptırma ve İzin Yapıları",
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
      id: "90-cw-1",
      subtopicId: "90-1",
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
      id: "90-listen-01",
      subtopicId: "90-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Make",
      answer: "Make",
      acceptedAnswers: ["Make", "make"],
    },
  ],
  quiz: [
    {
      id: "quiz-90-90-1-1",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Yaptırma ve İzin Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Yaptırma ve İzin Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Yaptırma ve İzin Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-90-90-1-2",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Yaptırma ve İzin Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-90-90-1-3",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Yaptırma ve İzin Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-90-level",
      subtopicId: "90-1",
      type: "multiple_choice",
      prompt: '"Yaptırma ve İzin Yapıları" konusu hangi seviyeye aittir?',
      options: ["B1", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Yaptırma ve İzin Yapıları konusunu pekiştiren quiz. Başarılar.",
};
