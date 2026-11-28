import type { TopicContent } from "@/data/grammar/types";

export const topicContent169: TopicContent = {
  topicId: "169",
  level: "C1",
  title: "İleri Fronting",
  titleEng: "Advanced Fronting",
  titleEx: "Fronting, Focus, Theme",
  intro:
    "Bu bölümde **İleri Fronting** konusunda **\\Fronting\\**, **\\Focus\\**, **\\Theme\\** kullanarak ögeyi öne taşıyarak vurgu ve devrik düzen kurmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "169-1",
        title: "İleri Fronting",
        titleEn: "Advanced Fronting",
        paragraphs: [
          "**İleri Fronting** (Advanced Fronting) C1 düzeyinde ****\\Fronting\\**, **\\Focus\\**, **\\Theme\\**** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
          "**\\Fronting\\** yer zarfı, nesne veya tamamlayıcıyı öne alır; fiil bazen özneden önce gelir (**\\Down the road came a car.\\**). **\\Topicalisation\\** konuyu konuşmanın merkezine çeker.",
          "**\\Here Comes\\** / **\\There Goes\\** kalıpları sahne anlatımında yaygındır; fiil özneden önce gelir ve dikkati olaya çeker.",
          "Yazılı metinde aşırı devrik yapıdan kaçın; konuşmada kısa bir **\\Fronting\\** cümlesi doğal vurgu verir. Örnekleri taklit ederek ritmi yakala.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Down the hill\\ came the children.",
            tr: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
            note: "yer zarfı devriği",
          },
          {
            en: "\\This problem\\ I cannot solve alone.",
            tr: "Bu sorunu tek başıma çözemem. (nesne önde)",
            note: "nesne öne alma",
          },
          {
            en: "The \\focus\\ of the meeting was safety.",
            tr: "Toplantının odağı güvenlikti.",
            note: "Focus",
          },
          {
            en: "Place \\focus\\ on verbs, not only nouns.",
            tr: "Yalnızca isimlere değil fiillere odaklan.",
            note: "Focus",
          },
          {
            en: "The \\theme\\ of the novel is forgiveness.",
            tr: "Romanın teması bağışlama.",
            note: "Theme",
          },
          {
            en: "Each paragraph should develop one clear \\theme\\.",
            tr: "Her paragraf tek bir net temayı geliştirmeli.",
            note: "Theme",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "169-ex-169-1-1",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt: '"İleri Fronting" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Fronting",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Fronting" başlığı altındadır.',
    },
    {
      id: "169-ex-169-1-2",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Fronting" için doğru yaklaşım hangisidir?',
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
      id: "169-tf-169-1-1",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"İleri Fronting" başlığı "İleri Fronting" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İleri Fronting" konusu altında işlenir.',
    },
    {
      id: "169-fb-169-1-1",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt: '"İleri Fronting" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "169-match-1",
      subtopicId: "169-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Fronting",
          right: "İleri Fronting",
        },
        {
          left: "C1 level",
          right: "C1 seviyesi",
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
      id: "169-cw-1",
      subtopicId: "169-1",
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
      id: "169-listen-01",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Fronting",
      answer: "Fronting",
      acceptedAnswers: ["Fronting", "fronting"],
    },
  ],
  quiz: [
    {
      id: "quiz-169-169-1-1",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt: '"İleri Fronting" alt konusu hangi ana konuya aittir?',
      options: [
        "Hiçbiri",
        "İleri Fronting",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "İleri Fronting" başlığı altındadır.',
    },
    {
      id: "quiz-169-169-1-2",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Fronting" için doğru yaklaşım hangisidir?',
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
      id: "quiz-169-169-1-3",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt: '"İleri Fronting" çalışırken hangisi doğrudur?',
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
      id: "quiz-169-level",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt: '"İleri Fronting" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "C1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Fronting konusunu pekiştiren quiz. Başarılar.",
};
