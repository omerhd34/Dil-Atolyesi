import type { TopicContent } from "@/data/grammar/types";

export const topicContent203: TopicContent = {
  topicId: "203",
  level: "C2",
  title: "İroni, Alay ve Hiciv",
  titleEng: "Irony, Sarcasm and Satire",
  titleEx: "Irony, Sarcasm, Satire, Tone",
  intro:
    "Bu bölümde **İroni, Alay ve Hiciv** konusunda **\\Irony\\**, **\\Sarcasm\\**, **\\Satire\\** ve **\\Tone\\** yapılarını kullanarak bağlama göre anlam ve üslup seçimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "203-1",
        title: "İroni, Alay ve Hiciv",
        titleEn: "Irony, Sarcasm and Satire",
        paragraphs: [
          "**İroni, Alay ve Hiciv** ****\\Irony\\**, **\\Sarcasm\\**, **\\Satire\\**, **\\Tone\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Irony\\**, birinde **\\Tone\\** farkını hissettir.",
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
            en: "\\Irony\\ says one thing but means another.",
            tr: "İroni bir şey söyler ama başkasını kasteder.",
            note: "Irony",
          },
          {
            en: "Tone of voice often signals \\irony\\.",
            tr: "Ses tonu çoğu zaman ironiyi işaret eder.",
            note: "Irony",
          },
          {
            en: "\\Sarcasm\\ can wound even when it sounds funny.",
            tr: "Alaycılık komik duysa bile yaralayabilir.",
            note: "Sarcasm",
          },
          {
            en: "Avoid \\sarcasm\\ in sensitive feedback.",
            tr: "Hassas geri bildirimde alaycılıktan kaçın.",
            note: "Sarcasm",
          },
          {
            en: "\\Satire\\ criticises society through exaggeration.",
            tr: "Hiciv toplumu abartıyla eleştirir.",
            note: "Satire",
          },
          {
            en: "Readers must recognise \\satire\\ to get the joke.",
            tr: "Şakayı anlamak için okuyucu hicivi tanımalıdır.",
            note: "Satire",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "203-ex-203-1-1",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"İroni, Alay ve Hiciv" alt konusu hangi ana konuya aittir?',
      options: [
        "İroni, Alay ve Hiciv",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İroni, Alay ve Hiciv" başlığı altındadır.',
    },
    {
      id: "203-ex-203-1-2",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İroni, Alay ve Hiciv" için doğru yaklaşım hangisidir?',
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
      id: "203-tf-203-1-1",
      subtopicId: "203-1",
      type: "true_false",
      prompt:
        '"İroni, Alay ve Hiciv" başlığı "İroni, Alay ve Hiciv" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İroni, Alay ve Hiciv" konusu altında işlenir.',
    },
    {
      id: "203-fb-203-1-1",
      subtopicId: "203-1",
      type: "fill_blank",
      prompt: '"İroni, Alay ve Hiciv" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "203-match-1",
      subtopicId: "203-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Irony, Sarcasm and Satire",
          right: "İroni, Alay ve Hiciv",
        },
        {
          left: "C2 level",
          right: "C2 seviyesi",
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
      id: "203-cw-1",
      subtopicId: "203-1",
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
      id: "203-listen-01",
      subtopicId: "203-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Irony",
      answer: "Irony",
      acceptedAnswers: ["Irony", "irony"],
    },
  ],
  quiz: [
    {
      id: "quiz-203-203-1-1",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"İroni, Alay ve Hiciv" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "İroni, Alay ve Hiciv",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "İroni, Alay ve Hiciv" başlığı altındadır.',
    },
    {
      id: "quiz-203-203-1-2",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İroni, Alay ve Hiciv" için doğru yaklaşım hangisidir?',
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
      id: "quiz-203-203-1-3",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"İroni, Alay ve Hiciv" çalışırken hangisi doğrudur?',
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
      id: "quiz-203-level",
      subtopicId: "203-1",
      type: "multiple_choice",
      prompt: '"İroni, Alay ve Hiciv" konusu hangi seviyeye aittir?',
      options: ["C2", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İroni, Alay ve Hiciv konusunu pekiştiren quiz. Başarılar.",
};
