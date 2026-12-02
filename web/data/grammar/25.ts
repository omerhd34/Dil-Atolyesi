import type { TopicContent } from "@/data/grammar/types";

export const topicContent25: TopicContent = {
  topicId: "25",
  level: "A1",
  title: "Temel Cümle Yapısı",
  titleEng: "Basic Sentence Structure",
  titleEx: "Subject, Verb, Object, SVO, Word Order",
  intro:
    "Bu bölümde İngilizcede **özne (S) – fiil (V) – nesne (O)** dizilişini ve **kelime sırası** kurallarını; basit olumlu cümleyi nasıl okuyup kuracağını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "25-1",
        title: "Temel Cümle Yapısı",
        titleEn: "Basic Sentence Structure",
        paragraphs: [
          "İngilizce çoğu cümlede **özne → fiil → nesne** (SVO) sırasını izler. **\\The cat (S) eats (V) fish (O).\\** Özne kimdir, fiil ne yapılır, nesne kime/neye yöneliktir — bu üç parçayı ayırt etmeyi öğren.",
          "Özne genelde **isim veya zamir**; fiil **eylemi** taşır; nesne **fiilin aldığı** öğedir. **\\To be\\** cümlelerinde tamamlayıcı nesne gibi davranır: **\\She is a teacher.\\**",
          "Soru cümlelerinde sıra değişir (**\\Do you like\\**…), olumsuzda yardımcı fiil gelir; ancak olumlu bildirim cümlesinin omurgası **SVO** kalır. Türkçede serbest olan kelime sırası İngilizcede daha katıdır.",
          "Basit cümleleri renklere göre işaretle: özne mavi, fiil kırmızı, nesne yeşil (kâğıtta). On cümleyi SVO olarak parçala.",
        ],
        examplesTitle: "SVO",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "S / V / O",
        },
        examples: [
          {
            en: "I love music.",
            tr: "I / love / music",
            note: "özne – fiil – nesne",
          },
          {
            en: "Nisa reads books.",
            tr: "Nisa / reads / books",
            note: "SVO",
          },
          {
            en: "They watch TV.",
            tr: "They / watch / TV",
            note: "SVO",
          },
          {
            en: "We eat lunch.",
            tr: "We / eat / lunch",
            note: "SVO",
          },
          {
            en: "Sahin drives a bus.",
            tr: "Sahin / drives / a bus",
            note: "tanımlık + nesne",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "25-ex-25-1-1",
      subtopicId: "25-1",
      type: "multiple_choice",
      prompt: '"Temel Cümle Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Temel Cümle Yapısı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Temel Cümle Yapısı" başlığı altındadır.',
    },
    {
      id: "25-ex-25-1-2",
      subtopicId: "25-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Temel Cümle Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "25-tf-25-1-1",
      subtopicId: "25-1",
      type: "true_false",
      prompt:
        '"Temel Cümle Yapısı" başlığı "Temel Cümle Yapısı" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "Temel Cümle Yapısı" konusu altında işlenir.',
    },
    {
      id: "25-fb-25-1-1",
      subtopicId: "25-1",
      type: "fill_blank",
      prompt: '"Temel Cümle Yapısı" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "25-match-1",
      subtopicId: "25-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Basic Sentence Structure",
          right: "Temel Cümle Yapısı",
        },
        {
          left: "A1 level",
          right: "A1 seviyesi",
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
      id: "25-cw-1",
      subtopicId: "25-1",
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
      id: "25-listen-01",
      subtopicId: "25-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Subject",
      answer: "Subject",
      acceptedAnswers: ["Subject", "subject"],
    },
  ],
  quiz: [
    {
      id: "quiz-25-25-1-1",
      subtopicId: "25-1",
      type: "multiple_choice",
      prompt: '"Temel Cümle Yapısı" alt konusu hangi ana konuya aittir?',
      options: [
        "Hiçbiri",
        "Temel Cümle Yapısı",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "Temel Cümle Yapısı" başlığı altındadır.',
    },
    {
      id: "quiz-25-25-1-2",
      subtopicId: "25-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Temel Cümle Yapısı" için doğru yaklaşım hangisidir?',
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
      id: "quiz-25-25-1-3",
      subtopicId: "25-1",
      type: "multiple_choice",
      prompt: '"Temel Cümle Yapısı" çalışırken hangisi doğrudur?',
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
      id: "quiz-25-level",
      subtopicId: "25-1",
      type: "multiple_choice",
      prompt: '"Temel Cümle Yapısı" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "A1"],
      correctIndex: 3,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Temel Cümle Yapısı konusunu pekiştiren quiz. Başarılar.",
};
