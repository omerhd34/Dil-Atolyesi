import type { TopicContent } from "@/data/grammar/types";

export const topicContent72: TopicContent = {
  topicId: "72",
  level: "B1",
  title: "İleri Gelecek Zaman Yapıları",
  titleEng: "Advanced Future Forms",
  titleEx: "Will Be Doing, Will Have Done, By",
  intro:
    "Bu bölümde **\\will be doing\\** ve **\\will have done\\** gibi **ileri gelecek zaman** yapılarını **\\by\\** ile öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "72-1",
        title: "İleri Gelecek Zaman Yapıları",
        titleEn: "Advanced Future Forms",
        paragraphs: [
          "**\\Future Continuous\\** gelecekte süren eylemi; **\\Future Perfect\\** (**\\will have + V3\\**) gelecekteki bir ana kadar tamamlanmış eylemi anlatır: **\\By June, I will have finished the course.\\**",
          "**\\By\\** + zaman ifadesi **\\Future Perfect\\** ile eşleşir: **\\By then, they will have left.\\**",
          "**\\Will be doing\\** plan veya tahminde yumuşak anlatım sağlar; kesin randevu yerine süreç vurgulanır.",
          "Üç aylık hedefini yaz: bir cümle **\\Future Perfect\\**, bir cümle **\\Future Continuous\\** kullan.",
        ],
        examplesTitle: "İleri gelecek zaman",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\By 2030\\, they \\will have built\\ a new bridge.",
            tr: "2030'a kadar yeni bir köprü inşa etmiş olacaklar.",
            note: "Future Perfect",
          },
          {
            en: "I \\will be working\\ all day tomorrow.",
            tr: "Yarın bütün gün çalışıyor olacağım.",
            note: "Future Continuous",
          },
          {
            en: "She \\will have graduated\\ \\by next year\\.",
            tr: "Gelecek yıla kadar mezun olmuş olacak.",
            note: "by + Perfect",
          },
          {
            en: "\\By the time\\ you \\read\\ this, I \\will have left\\.",
            tr: "Bunu okuduğunda çoktan gitmiş olacağım.",
            note: "by the time",
          },
          {
            en: "We \\will be celebrating\\ at midnight.",
            tr: "Gece yarısı kutluyor olacağız.",
            note: "süreç",
          },
          {
            en: "He \\won't have finished\\ \\by Friday\\.",
            tr: "Cumaya kadar bitirmiş olmayacak.",
            note: "olumsuz Perfect",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "72-ex-72-1-1",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"İleri Gelecek Zaman Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Gelecek Zaman Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "İleri Gelecek Zaman Yapıları" başlığı altındadır.',
    },
    {
      id: "72-ex-72-1-2",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "İleri Gelecek Zaman Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "72-tf-72-1-1",
      subtopicId: "72-1",
      type: "true_false",
      prompt:
        '"İleri Gelecek Zaman Yapıları" başlığı "İleri Gelecek Zaman Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Gelecek Zaman Yapıları" konusu altında işlenir.',
    },
    {
      id: "72-fb-72-1-1",
      subtopicId: "72-1",
      type: "fill_blank",
      prompt:
        '"İleri Gelecek Zaman Yapıları" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "72-match-1",
      subtopicId: "72-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Future Forms",
          right: "İleri Gelecek Zaman Yapıları",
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
      id: "72-cw-1",
      subtopicId: "72-1",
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
      id: "72-listen-01",
      subtopicId: "72-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Will Be Doing",
      answer: "Will Be Doing",
      acceptedAnswers: ["Will Be Doing", "will be doing"],
    },
  ],
  quiz: [
    {
      id: "quiz-72-72-1-1",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        '"İleri Gelecek Zaman Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Gelecek Zaman Yapıları",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "İleri Gelecek Zaman Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-72-72-1-2",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "İleri Gelecek Zaman Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-72-72-1-3",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt: '"İleri Gelecek Zaman Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-72-level",
      subtopicId: "72-1",
      type: "multiple_choice",
      prompt: '"İleri Gelecek Zaman Yapıları" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "B1", "Yanlış seviye"],
      correctIndex: 2,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "İleri Gelecek Zaman Yapıları konusunu pekiştiren quiz. Başarılar.",
};
