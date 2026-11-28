import type { TopicContent } from "@/data/grammar/types";

export const topicContent18: TopicContent = {
  topicId: "18",
  level: "A1",
  title: "Temel Soru Kelimeleri",
  titleEng: "Basic Question Words",
  titleEx: "What, Who, Where, When, Why, How, Which, Whose",
  intro:
    "Bu bölümde **\\What\\**, **\\Who\\**, **\\Where\\**, **\\When\\**, **\\Why\\**, **\\How\\**, **\\Which\\** ve **\\Whose\\** soru kelimelerini; hangi bilgi türünü sorduklarını ve cümlede nereye yerleştiklerini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "18-1",
        title: "Temel Soru Kelimeleri",
        titleEn: "Basic Question Words",
        paragraphs: [
          "Soru kelimeleri (**wh-** kelimeleri) cevabın **türünü** belirler. Cümle geniş zaman veya **\\to be\\** ile kurulduğunda soru kelimesi başa gelir; gerekirse **\\do\\** / **\\does\\** veya **\\am / is / are\\** yardımcı fiil soru kelimesinden sonra gelir.",
          "**\\What\\** şey veya eylem sorar: **\\What is your name?\\** **\\Who\\** kişi: **\\Who is that man?\\** **\\Where\\** yer, **\\when\\** zaman, **\\why\\** sebep, **\\how\\** yöntem veya durum: **\\How are you?\\**",
          "**\\Which\\** sınırlı seçenek arasında seçim ister: **\\Which colour do you prefer, red or blue?\\** **\\Whose\\** sahiplik sorar ve isimle birlikte düşünülür: **\\Whose bag is this?\\**",
          "Önce hangi bilgiyi istediğini netleştir, sonra doğru **wh-** kelimesini seç. Aynı cevabı **yes/no** soruyla alamazsın; wh-sorulara tam bilgi gerekir. Karttaki örnekleri kendi günlük hayatına uyarla.",
        ],
        examplesTitle: "Soru kelimeleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\What\\ is your job?",
            tr: "Mesleğin ne?",
            note: "what — şey / iş",
          },
          {
            en: "\\Who\\ called you?",
            tr: "Seni kim aradı?",
            note: "who — kişi",
          },
          {
            en: "\\Where\\ do you live?",
            tr: "Nerede yaşıyorsun?",
            note: "where — yer",
          },
          {
            en: "\\When\\ does the lesson start?",
            tr: "Ders ne zaman başlıyor?",
            note: "when — zaman",
          },
          {
            en: "\\Why\\ are you late?",
            tr: "Neden geç kaldın?",
            note: "why — sebep",
          },
          {
            en: "\\How\\ do you spell that?",
            tr: "Bunu nasıl hecelersin?",
            note: "how — yöntem",
          },
          {
            en: "\\Which\\ bus goes to the centre?",
            tr: "Merkeze hangi otobüs gider?",
            note: "which — seçenek",
          },
          {
            en: "\\Whose\\ phone is this?",
            tr: "Bu kimin telefonu?",
            note: "whose — sahip",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "18-ex-18-1-1",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Temel Soru Kelimeleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Temel Soru Kelimeleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Temel Soru Kelimeleri" başlığı altındadır.',
    },
    {
      id: "18-ex-18-1-2",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Temel Soru Kelimeleri" için doğru yaklaşım hangisidir?',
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
      id: "18-tf-18-1-1",
      subtopicId: "18-1",
      type: "true_false",
      prompt:
        '"Temel Soru Kelimeleri" başlığı "Temel Soru Kelimeleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Temel Soru Kelimeleri" konusu altında işlenir.',
    },
    {
      id: "18-fb-18-1-1",
      subtopicId: "18-1",
      type: "fill_blank",
      prompt: '"Temel Soru Kelimeleri" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "18-match-1",
      subtopicId: "18-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Basic Question Words",
          right: "Temel Soru Kelimeleri",
        },
        {
          left: "A1 level",
          right: "A1 seviyesi",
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
      id: "18-cw-1",
      subtopicId: "18-1",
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
      id: "18-listen-01",
      subtopicId: "18-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "What",
      answer: "What",
      acceptedAnswers: ["What", "what"],
    },
  ],
  quiz: [
    {
      id: "quiz-18-18-1-1",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Temel Soru Kelimeleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Temel Soru Kelimeleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Temel Soru Kelimeleri" başlığı altındadır.',
    },
    {
      id: "quiz-18-18-1-2",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Temel Soru Kelimeleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-18-18-1-3",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Temel Soru Kelimeleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-18-level",
      subtopicId: "18-1",
      type: "multiple_choice",
      prompt: '"Temel Soru Kelimeleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "A1"],
      correctIndex: 3,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Temel Soru Kelimeleri konusunu pekiştiren quiz. Başarılar.",
};
