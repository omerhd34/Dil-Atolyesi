import type { TopicContent } from "@/data/grammar/types";

export const topicContent86: TopicContent = {
  topicId: "86",
  level: "B1",
  title: "Tanımlayıcı İlgi Cümlecikleri",
  titleEng: "Defining Relative Clauses",
  titleEx: "Who, Which, That, Defining",
  intro:
    "Bu bölümde **tanımlayıcı ilgi cümleciklerini** (**\\who\\**, **\\which\\**, **\\that\\**) ile ismi netleştirmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "86-1",
        title: "Tanımlayıcı İlgi Cümlecikleri",
        titleEn: "Defining Relative Clauses",
        paragraphs: [
          "Tanımlayıcı ilgi cümleciği ismi **ayırt etmek** için kullanılır; virgül yok: **\\The woman who lives next door is a doctor.\\**",
          "İnsan → **\\who\\** / **\\that\\**; nesne → **\\which\\** / **\\that\\**. **\\That\\** tanımlayıcıda insanda da kullanılabilir.",
          "İlgi cümleciğinde özne rolünde **\\who/which\\** varken fiil çekilir; nesne rolünde zamir düşebilir: **\\The book (that) I bought…\\**",
          "En az iki ismi **\\who\\** ve **\\which\\** ile tanımlayan cümle yaz.",
        ],
        examplesTitle: "Tanımlayıcı ilgi cümlecikleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The man \\who called\\ you is my uncle.",
            tr: "Seni arayan adam amcam.",
            note: "who (özne)",
          },
          {
            en: "The car \\that\\ I \\bought\\ is red.",
            tr: "Aldığım araba kırmızı.",
            note: "that + nesne",
          },
          {
            en: "Students \\who study\\ hard usually succeed.",
            tr: "Çok çalışan öğrenciler genelde başarılı olur.",
            note: "who",
          },
          {
            en: "This is the house \\which\\ \\was built\\ in 1950.",
            tr: "Bu, 1950'de inşa edilen ev.",
            note: "which + passive",
          },
          {
            en: "The film \\that\\ we \\saw\\ was boring.",
            tr: "İzlediğimiz film sıkıcıydı.",
            note: "that (nesne)",
          },
          {
            en: "Anyone \\who wants\\ help can ask.",
            tr: "Yardım isteyen herkes sorabilir.",
            note: "anyone who",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "86-ex-86-1-1",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Tanımlayıcı İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tanımlayıcı İlgi Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Tanımlayıcı İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "86-ex-86-1-2",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Tanımlayıcı İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "86-tf-86-1-1",
      subtopicId: "86-1",
      type: "true_false",
      prompt:
        '"Tanımlayıcı İlgi Cümlecikleri" başlığı "Tanımlayıcı İlgi Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Tanımlayıcı İlgi Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "86-fb-86-1-1",
      subtopicId: "86-1",
      type: "fill_blank",
      prompt:
        '"Tanımlayıcı İlgi Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "86-match-1",
      subtopicId: "86-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Defining Relative Clauses",
          right: "Tanımlayıcı İlgi Cümlecikleri",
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
      id: "86-cw-1",
      subtopicId: "86-1",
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
      id: "86-listen-01",
      subtopicId: "86-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Who",
      answer: "Who",
      acceptedAnswers: ["Who", "who"],
    },
  ],
  quiz: [
    {
      id: "quiz-86-86-1-1",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        '"Tanımlayıcı İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tanımlayıcı İlgi Cümlecikleri",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Tanımlayıcı İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-86-86-1-2",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Tanımlayıcı İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-86-86-1-3",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt: '"Tanımlayıcı İlgi Cümlecikleri" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Konuyu tamamen atlamak",
        "Hiç örnek okumamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-86-level",
      subtopicId: "86-1",
      type: "multiple_choice",
      prompt: '"Tanımlayıcı İlgi Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "B1", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Tanımlayıcı İlgi Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
