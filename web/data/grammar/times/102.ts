import type { TopicContent } from "@/data/grammar/types";

export const topicContent102: TopicContent = {
  topicId: "102",
  level: "B2",
  title: "Geçmişte Süreklilik Bildiren Zaman",
  titleEng: "Past Perfect Continuous",
  titleEx: "Had Been + V-ing, All Day, Because",
  intro:
    "Bu bölümde **\\had been\\** + **\\-ing\\** ile geçmişte bir olaydan önce sürmekte olan eylemi anlatan **\\Past Perfect Continuous\\** yapısını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "102-1",
        title: "Geçmişte Süreklilik Bildiren Zaman",
        titleEn: "Past Perfect Continuous",
        paragraphs: [
          "**\\Had been + V-ing\\**: geçmişte bir andan önce süren eylem: **\\I had been waiting for an hour when she arrived.\\**",
          "**\\Because\\** veya uzun süre vurgusu: **\\He was tired because he had been running.\\**",
          "**\\Past Perfect Simple\\** tamamlanmış süreye; **\\Continuous\\** o ana kadar süren sürece odaklanır.",
          "Bir **\\when\\** cümlesi ile **\\Past Perfect Continuous\\** + **\\Past Simple\\** eşleştir.",
        ],
        examplesTitle: "Past Perfect Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\had been studying\\ for two hours when he \\called\\.",
            tr: "Aradığında iki saattir ders çalışıyordum.",
            note: "when",
          },
          {
            en: "She \\was wet\\ because she \\had been swimming\\.",
            tr: "Yüzüyordu, bu yüzden ıslaktı.",
            note: "because",
          },
          {
            en: "They \\had been living\\ there \\before\\ they \\moved\\.",
            tr: "Taşınmadan önce orada yaşıyorlardı.",
            note: "before",
          },
          {
            en: "He \\had been working\\ all day.",
            tr: "Bütün gün çalışmıştı (süreç).",
            note: "all day",
          },
          {
            en: "\\How long\\ had you \\been waiting\\?",
            tr: "Ne kadar süredir bekliyordun?",
            note: "how long",
          },
          {
            en: "The ground \\was muddy\\; it \\had been raining\\.",
            tr: "Zemin çamurluydu; yağmur yağıyordu.",
            note: "sebep",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "102-ex-102-1-1",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Süreklilik Bildiren Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmişte Süreklilik Bildiren Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Geçmişte Süreklilik Bildiren Zaman" başlığı altındadır.',
    },
    {
      id: "102-ex-102-1-2",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Geçmişte Süreklilik Bildiren Zaman" için doğru yaklaşım hangisidir?',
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
      id: "102-tf-102-1-1",
      subtopicId: "102-1",
      type: "true_false",
      prompt:
        '"Geçmişte Süreklilik Bildiren Zaman" başlığı "Geçmişte Süreklilik Bildiren Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geçmişte Süreklilik Bildiren Zaman" konusu altında işlenir.',
    },
    {
      id: "102-fb-102-1-1",
      subtopicId: "102-1",
      type: "fill_blank",
      prompt:
        '"Geçmişte Süreklilik Bildiren Zaman" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "102-match-1",
      subtopicId: "102-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Perfect Continuous",
          right: "Geçmişte Süreklilik Bildiren Zaman",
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
      id: "102-cw-1",
      subtopicId: "102-1",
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
      id: "102-listen-01",
      subtopicId: "102-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Had Been + V-ing",
      answer: "Had Been + V-ing",
      acceptedAnswers: ["Had Been + V-ing", "had been + v-ing"],
    },
  ],
  quiz: [
    {
      id: "quiz-102-102-1-1",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Süreklilik Bildiren Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Geçmişte Süreklilik Bildiren Zaman",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "Geçmişte Süreklilik Bildiren Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-102-102-1-2",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Geçmişte Süreklilik Bildiren Zaman" için doğru yaklaşım hangisidir?',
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
      id: "quiz-102-102-1-3",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Süreklilik Bildiren Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-102-level",
      subtopicId: "102-1",
      type: "multiple_choice",
      prompt:
        '"Geçmişte Süreklilik Bildiren Zaman" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "B2"],
      correctIndex: 3,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Geçmişte Süreklilik Bildiren Zaman konusunu pekiştiren quiz. Başarılar.",
};
