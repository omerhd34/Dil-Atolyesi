import type { TopicContent } from "@/data/grammar/types";

export const topicContentExamC1: TopicContent = {
  topicId: "exam-c1",
  level: "C1",
  title: "C1 Yeterlilik Sınavı",
  titleEng: "C1 Proficiency Exam",
  titleEx: "C1 Proficiency Exam",
  intro: "**C1 Yeterlilik Sınavı**, C1 düzeyindeki dilbilgisi konularının tamamını bir arada ölçer. Sorular tek bir konuya bağlı kalmaz; doğru yapıyı cümlenin anlamına ve bağlamına göre seçmek gerekir.",
  lesson: {
    title: "C1 Yeterlilik Sınavı",
    titleEn: "C1 Proficiency Exam",
    paragraphs: [
      '"C1 Yeterlilik Sınavı" başlığında C1 Yeterlilik Sınavı konusunun önemli noktalarını adım adım görürsün.',
      "Kalıpları tanı, örnekleri sesli tekrarla ve ardından alıştırmalara geç. C1 seviyesinde düzenli tekrar yeterlidir.",
      "Bu bir yeterlilik sınavı bölümüdür: önceki konuları hatırlayarak ilerlemeyi hedefle.",
    ],
    examples: [
      {
        en: "Let's practice together.",
        tr: "Birlikte pratik yapalım.",
        note: "C1 Yeterlilik Sınavı — örnek 1",
      },
      {
        en: "Topic focus: C1 Yeterlilik Sınavı",
        tr: "Konu odağı: C1 Yeterlilik Sınavı",
      },
      {
        en: "Subtopic: C1 Yeterlilik Sınavı",
        tr: "Alt konu: C1 Yeterlilik Sınavı",
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "exam-c1-ex-127-1-1",
      subtopicId: "exam-c1-1",
      type: "multiple_choice",
      prompt: '"C1 Yeterlilik Sınavı" alt konusu hangi ana konuya aittir?',
      options: [
        "C1 Yeterlilik Sınavı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "C1 Yeterlilik Sınavı" başlığı altındadır.',
    },
    {
      id: "exam-c1-ex-127-1-2",
      subtopicId: "exam-c1-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "C1 Yeterlilik Sınavı" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "exam-c1-fb-127-1-1",
      subtopicId: "exam-c1-1",
      type: "fill_blank",
      prompt: '"C1 Yeterlilik Sınavı" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "exam-c1-tf-127-1-1",
      subtopicId: "exam-c1-1",
      type: "true_false",
      prompt:
        '"C1 Yeterlilik Sınavı" başlığı "C1 Yeterlilik Sınavı" bölümünün bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "C1 Yeterlilik Sınavı" konusu altında işlenir.',
    },
  ],
  exercisesMatching: [
    {
      id: "exam-c1-match-1",
      subtopicId: "exam-c1-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "C1 Proficiency Exam",
          right: "C1 Yeterlilik Sınavı",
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
          left: "Test",
          right: "Test",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "exam-c1-cw-1",
      subtopicId: "exam-c1-1",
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
};
