import type { TopicContent } from "@/data/grammar/types";

export const topicContent164: TopicContent = {
  topicId: "164",
  level: "C1",
  title: "İleri Devrik Yapılar",
  titleEng: "Advanced Inversion",
  titleEx: "Inversion, Fronting, Emphasis",
  intro:
    "Bu bölümde **İleri Devrik Yapılar** konusunda **\\Inversion\\**, **\\Fronting\\**, **\\Emphasis\\** kullanarak ögeyi öne taşıyarak vurgu ve devrik düzen kurmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "164-1",
        title: "İleri Devrik Yapılar",
        titleEn: "Advanced Inversion",
        paragraphs: [
          "**İleri Devrik Yapılar** (Advanced Inversion) C1 düzeyinde ****\\Inversion\\**, **\\Fronting\\**, **\\Emphasis\\**** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
          "**\\Fronting\\** yer zarfı, nesne veya tamamlayıcıyı öne alır; fiil bazen özneden önce gelir (**\\Down the road came a car.\\**). **\\Topicalisation\\** konuyu konuşmanın merkezine çeker.",
          "**\\Here Comes\\** / **\\There Goes\\** kalıpları sahne anlatımında yaygındır; fiil özneden önce gelir ve dikkati olaya çeker.",
          "Yazılı metinde aşırı devrik yapıdan kaçın; konuşmada kısa bir **\\Inversion\\** cümlesi doğal vurgu verir. Örnekleri taklit ederek ritmi yakala.",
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
            en: "\\Inversion\\ — Never have I seen such a crowded station.",
            tr: "Hiç bu kadar kalabalık bir istasyon görmedim.",
            note: "Inversion",
          },
          {
            en: "\\Inversion\\ — Little did they know what awaited them.",
            tr: "Onları neyin beklediğini pek bilmiyorlardı.",
            note: "Inversion",
          },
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
            en: "I do want to help, \\emphasis\\ on do.",
            tr: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
            note: "Emphasis",
          },
          {
            en: "What we need is \\emphasis\\ on clarity, not length.",
            tr: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
            note: "Emphasis",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "164-ex-164-1-1",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"İleri Devrik Yapılar" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Devrik Yapılar",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Devrik Yapılar" başlığı altındadır.',
    },
    {
      id: "164-ex-164-1-2",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Devrik Yapılar" için doğru yaklaşım hangisidir?',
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
      id: "164-tf-164-1-1",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"İleri Devrik Yapılar" başlığı "İleri Devrik Yapılar" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Devrik Yapılar" konusu altında işlenir.',
    },
    {
      id: "164-fb-164-1-1",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt: '"İleri Devrik Yapılar" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "164-match-1",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Inversion",
          right: "İleri Devrik Yapılar",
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
      id: "164-cw-1",
      subtopicId: "164-1",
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
      id: "164-listen-01",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Inversion",
      answer: "Inversion",
      acceptedAnswers: ["Inversion", "inversion"],
    },
  ],
  quiz: [
    {
      id: "quiz-164-164-1-1",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"İleri Devrik Yapılar" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "İleri Devrik Yapılar",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "İleri Devrik Yapılar" başlığı altındadır.',
    },
    {
      id: "quiz-164-164-1-2",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Devrik Yapılar" için doğru yaklaşım hangisidir?',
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
      id: "quiz-164-164-1-3",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"İleri Devrik Yapılar" çalışırken hangisi doğrudur?',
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
      id: "quiz-164-level",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt: '"İleri Devrik Yapılar" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Belirsiz", "Seviye yok", "C1"],
      correctIndex: 3,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Devrik Yapılar konusunu pekiştiren quiz. Başarılar.",
};
