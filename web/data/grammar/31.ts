import type { TopicContent } from "@/data/grammar/types";

export const topicContent31: TopicContent = {
  topicId: "31",
  level: "A2",
  title: "To Be Fiilinin Geçmiş Hâli",
  titleEng: "The Past Tense of the Verb 'To Be'",
  titleEx: "Was / Were",
  intro:
    "Bu bölümde **to be** fiilinin geçmiş biçimlerini **\\was\\** ve **\\were\\** ile öğrenir; geçmişteki **durum, yer ve kimlik** cümlelerini olumlu, olumsuz ve soru olarak kurmayı pekiştirirsin.",
  lesson: {
    parts: [
      {
        id: "31-1",
        title: "To Be Fiilinin Geçmiş Hâli",
        titleEn: "The Past Tense of the Verb 'To Be'",
        paragraphs: [
          "Şimdiki zamanda **\\am / is / are\\** kullanırken geçmişte **\\was\\** ve **\\were\\** devreye girer. **\\I\\**, **\\he\\**, **\\she\\**, **\\it\\** ile **\\was\\**; **\\you\\**, **\\we\\**, **\\they\\** ile **\\were\\** kullanılır. **\\I was tired yesterday.\\** = Dün yorgundum.",
          "Olumsuzda **\\not\\** **\\was\\** / **\\were\\** ile birleşir: **\\wasn't\\**, **\\weren't\\**. **\\She wasn't at home.\\** Soruda **\\was\\** veya **\\were\\** cümlenin başına gelir: **\\Were you busy?\\** — **\\Yes, I was.\\** / **\\No, I wasn't.\\**",
          "Geçmiş **to be**, **Past Simple**daki eylem fiillerinden (**\\went\\**, **\\saw\\**) ayrılır: yalnızca durum, yer veya kimlik bildirir. **\\We were in London last summer.\\** eylem değil, konum anlatır.",
          "Bir hafta sonunu üç cümleyle anlat: biri **\\was\\**, biri **\\were\\**, biri soru veya olumsuz olsun; her cümleye **\\yesterday\\** veya **\\last week\\** ekle.",
        ],
        examplesTitle: "Was / were örnekleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\was\\ at school \\yesterday\\.",
            tr: "Dün okuldaydım.",
            note: "I → was",
          },
          {
            en: "They \\were\\ happy.",
            tr: "Mutlulardı.",
            note: "they → were",
          },
          {
            en: "He \\wasn't\\ ready.",
            tr: "Hazır değildi.",
            note: "wasn't",
          },
          {
            en: "\\Were\\ you tired?",
            tr: "Yorgun muydun?",
            note: "Were … ?",
          },
          {
            en: "It \\was\\ cold \\last night\\.",
            tr: "Dün gece soğuktu.",
            note: "it → was",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "31-ex-31-1-1",
      subtopicId: "31-1",
      type: "multiple_choice",
      prompt:
        '"To Be Fiilinin Geçmiş Hâli" alt konusu hangi ana konuya aittir?',
      options: [
        "To Be Fiilinin Geçmiş Hâli",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "To Be Fiilinin Geçmiş Hâli" başlığı altındadır.',
    },
    {
      id: "31-ex-31-1-2",
      subtopicId: "31-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "To Be Fiilinin Geçmiş Hâli" için doğru yaklaşım hangisidir?',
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
      id: "31-tf-31-1-1",
      subtopicId: "31-1",
      type: "true_false",
      prompt:
        '"To Be Fiilinin Geçmiş Hâli" başlığı "To Be Fiilinin Geçmiş Hâli" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "To Be Fiilinin Geçmiş Hâli" konusu altında işlenir.',
    },
    {
      id: "31-fb-31-1-1",
      subtopicId: "31-1",
      type: "fill_blank",
      prompt: '"To Be Fiilinin Geçmiş Hâli" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "31-match-1",
      subtopicId: "31-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "The Past Tense of the Verb 'To Be'",
          right: "To Be Fiilinin Geçmiş Hâli",
        },
        {
          left: "A2 level",
          right: "A2 seviyesi",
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
      id: "31-cw-1",
      subtopicId: "31-1",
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
      id: "31-listen-01",
      subtopicId: "31-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Was / Were",
      answer: "Was / Were",
      acceptedAnswers: ["Was / Were", "was / were"],
    },
  ],
  quiz: [
    {
      id: "quiz-31-31-1-1",
      subtopicId: "31-1",
      type: "multiple_choice",
      prompt:
        '"To Be Fiilinin Geçmiş Hâli" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "To Be Fiilinin Geçmiş Hâli",
      ],
      correctIndex: 3,
      explanation:
        'Bu alt konu "To Be Fiilinin Geçmiş Hâli" başlığı altındadır.',
    },
    {
      id: "quiz-31-31-1-2",
      subtopicId: "31-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "To Be Fiilinin Geçmiş Hâli" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Örnekleri okuyup kısa pratik yapmak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-31-31-1-3",
      subtopicId: "31-1",
      type: "multiple_choice",
      prompt: '"To Be Fiilinin Geçmiş Hâli" çalışırken hangisi doğrudur?',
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
      id: "quiz-31-level",
      subtopicId: "31-1",
      type: "multiple_choice",
      prompt: '"To Be Fiilinin Geçmiş Hâli" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "A2", "Seviye yok", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "To Be Fiilinin Geçmiş Hâli konusunu pekiştiren quiz. Başarılar.",
};
