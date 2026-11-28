import type { TopicContent } from "@/data/grammar/types";

export const topicContent70: TopicContent = {
  topicId: "70",
  level: "B1",
  title: "Past Perfect vs Past Simple",
  titleEng: "Past Perfect vs Past Simple",
  titleEx: "Had + V3, Past Simple, By The Time",
  intro:
    "Bu bölümde **\\Past Perfect\\** ile **\\Past Simple\\** arasındaki zaman ilişkisini ve **\\by the time\\** kalıbını pekiştirirsin.",
  lesson: {
    parts: [
      {
        id: "70-1",
        title: "Past Perfect vs Past Simple",
        titleEn: "Past Perfect vs Past Simple",
        paragraphs: [
          "**\\Past Simple\\** geçmişte tek olay; **\\Past Perfect\\** aynı geçmiş zaman çizgisinde daha erken olay. Türkçede çoğu zaman «-mişti» çevirisi **\\Past Perfect\\**e gider.",
          "Yalnızca kronolojik sıra net değilse **\\Past Perfect\\** zorunlu değildir; bağlam yeterince açıksa iki **\\Past Simple\\** de kullanılabilir — sınav ve resmi metinlerde önce olanı **\\had + V3\\** ile yazmak tercih edilir.",
          "**\\By the time\\** + **\\Past Simple\\** cümlesi, ardından **\\Past Perfect\\** ana eylemi gelir.",
          "Aynı hikâyeyi iki versiyonda yaz: birinde **\\Past Perfect\\** ile önceliği netleştir.",
        ],
        examplesTitle: "Past Perfect vs Past Simple",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "When I \\got\\ home, dinner \\was\\ ready.",
            tr: "Eve vardığımda yemek hazırdı.",
            note: "Past Simple (durum)",
          },
          {
            en: "When I \\got\\ home, she \\had cooked\\ dinner.",
            tr: "Eve vardığımda yemeği pişirmişti.",
            note: "Past Perfect",
          },
          {
            en: "I \\lost\\ the keys I \\had bought\\ the day before.",
            tr: "Bir gün önce aldığım anahtarları kaybettim.",
            note: "önce alma",
          },
          {
            en: "\\By the time\\ he \\woke up\\, we \\had left\\.",
            tr: "Uyandığında çoktan gitmiştik.",
            note: "by the time",
          },
          {
            en: "She \\didn't know\\ he \\had resigned\\.",
            tr: "İstifa ettiğini bilmiyordu.",
            note: "dolaylı bilgi",
          },
          {
            en: "They \\arrived\\ after the film \\had started\\.",
            tr: "Film başladıktan sonra geldiler.",
            note: "after + Perfect",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "70-ex-70-1-1",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Past Perfect vs Past Simple" alt konusu hangi ana konuya aittir?',
      options: [
        "Past Perfect vs Past Simple",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Past Perfect vs Past Simple" başlığı altındadır.',
    },
    {
      id: "70-ex-70-1-2",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Past Perfect vs Past Simple" için doğru yaklaşım hangisidir?',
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
      id: "70-tf-70-1-1",
      subtopicId: "70-1",
      type: "true_false",
      prompt:
        '"Past Perfect vs Past Simple" başlığı "Past Perfect vs Past Simple" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Past Perfect vs Past Simple" konusu altında işlenir.',
    },
    {
      id: "70-fb-70-1-1",
      subtopicId: "70-1",
      type: "fill_blank",
      prompt: '"Past Perfect vs Past Simple" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "70-match-1",
      subtopicId: "70-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Perfect vs Past Simple",
          right: "Past Perfect vs Past Simple",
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
      id: "70-cw-1",
      subtopicId: "70-1",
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
      id: "70-listen-01",
      subtopicId: "70-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Had + V3",
      answer: "Had + V3",
      acceptedAnswers: ["Had + V3", "had + v3"],
    },
  ],
  quiz: [
    {
      id: "quiz-70-70-1-1",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        '"Past Perfect vs Past Simple" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Past Perfect vs Past Simple",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Past Perfect vs Past Simple" başlığı altındadır.',
    },
    {
      id: "quiz-70-70-1-2",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Past Perfect vs Past Simple" için doğru yaklaşım hangisidir?',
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
      id: "quiz-70-70-1-3",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt: '"Past Perfect vs Past Simple" çalışırken hangisi doğrudur?',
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
      id: "quiz-70-level",
      subtopicId: "70-1",
      type: "multiple_choice",
      prompt: '"Past Perfect vs Past Simple" konusu hangi seviyeye aittir?',
      options: ["B1", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Past Perfect vs Past Simple konusunu pekiştiren quiz. Başarılar.",
};
