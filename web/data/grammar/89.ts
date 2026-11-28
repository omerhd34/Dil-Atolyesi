import type { TopicContent } from "@/data/grammar/types";

export const topicContent89: TopicContent = {
  topicId: "89",
  level: "B1",
  title: "İleri Gerund ve Infinitive",
  titleEng: "Advanced Gerunds and Infinitives",
  titleEx: "Verb + -ing, Verb + To Infinitive, Enjoy Doing",
  intro:
    "Bu bölümde fiilden sonra **\\‑ing\\** mi **\\to\\** mu geldiğini bileceğin **ileri gerund ve infinitive** kalıplarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "89-1",
        title: "İleri Gerund ve Infinitive",
        titleEn: "Advanced Gerunds and Infinitives",
        paragraphs: [
          "Bazı fiillerden sonra yalnızca **\\‑ing\\**: **\\enjoy\\**, **\\avoid\\**, **\\finish\\**: **\\I enjoy reading.\\**",
          "Yalnızca **\\to\\**: **\\decide\\**, **\\hope\\**, **\\want\\**: **\\She decided to leave.\\**",
          "İkisi de mümkün, anlam farkı: **\\remember doing\\** (geçmişi hatırlama) / **\\remember to do\\** (yapmayı unutmama). **\\Stop doing\\** / **\\stop to do\\**.",
          "Beş fiili listele: üçü **\\‑ing\\**, ikisi **\\to\\** alır — örnek cümleyle.",
        ],
        examplesTitle: "Gerund ve infinitive",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\enjoy\\ \\cooking\\.",
            tr: "Yemek yapmayı seviyorum.",
            note: "enjoy + -ing",
          },
          {
            en: "She \\decided\\ \\to study\\ abroad.",
            tr: "Yurtdışında okumaya karar verdi.",
            note: "decide + to",
          },
          {
            en: "I \\remember\\ \\meeting\\ him before.",
            tr: "Onunla daha önce tanıştığımı hatırlıyorum.",
            note: "remember + -ing",
          },
          {
            en: "Remember \\to lock\\ the door.",
            tr: "Kapıyı kilitlemeyi unutma.",
            note: "remember + to",
          },
          {
            en: "He \\stopped\\ \\smoking\\ last year.",
            tr: "Geçen yıl sigarayı bıraktı.",
            note: "stop + -ing",
          },
          {
            en: "We \\stopped\\ \\to buy\\ milk.",
            tr: "Süt almak için durduk.",
            note: "stop + to",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "89-ex-89-1-1",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"İleri Gerund ve Infinitive" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Gerund ve Infinitive",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "İleri Gerund ve Infinitive" başlığı altındadır.',
    },
    {
      id: "89-ex-89-1-2",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "İleri Gerund ve Infinitive" için doğru yaklaşım hangisidir?',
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
      id: "89-tf-89-1-1",
      subtopicId: "89-1",
      type: "true_false",
      prompt:
        '"İleri Gerund ve Infinitive" başlığı "İleri Gerund ve Infinitive" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Gerund ve Infinitive" konusu altında işlenir.',
    },
    {
      id: "89-fb-89-1-1",
      subtopicId: "89-1",
      type: "fill_blank",
      prompt: '"İleri Gerund ve Infinitive" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "89-match-1",
      subtopicId: "89-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Gerunds and Infinitives",
          right: "İleri Gerund ve Infinitive",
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
      id: "89-cw-1",
      subtopicId: "89-1",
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
      id: "89-listen-01",
      subtopicId: "89-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Verb + -ing",
      answer: "Verb + -ing",
      acceptedAnswers: ["Verb + -ing", "verb + -ing"],
    },
  ],
  quiz: [
    {
      id: "quiz-89-89-1-1",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        '"İleri Gerund ve Infinitive" alt konusu hangi ana konuya aittir?',
      options: [
        "Hiçbiri",
        "İleri Gerund ve Infinitive",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "İleri Gerund ve Infinitive" başlığı altındadır.',
    },
    {
      id: "quiz-89-89-1-2",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "İleri Gerund ve Infinitive" için doğru yaklaşım hangisidir?',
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
      id: "quiz-89-89-1-3",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"İleri Gerund ve Infinitive" çalışırken hangisi doğrudur?',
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
      id: "quiz-89-level",
      subtopicId: "89-1",
      type: "multiple_choice",
      prompt: '"İleri Gerund ve Infinitive" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "B1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Gerund ve Infinitive konusunu pekiştiren quiz. Başarılar.",
};
