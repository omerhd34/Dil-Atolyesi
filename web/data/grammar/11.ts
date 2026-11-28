import type { TopicContent } from "@/data/grammar/types";

export const topicContent11: TopicContent = {
  topicId: "11",
  level: "A1",
  title: "Miktar Belirteçleri",
  titleEng: "Quantifiers",
  titleEx: "Some, Any, Much, Many, A Lot Of, Lots Of",
  intro:
    "Bu bölümde **\\Some\\**, **\\Any\\**, **\\Much\\**, **\\Many\\**, **\\A Lot Of\\**, **\\Lots Of\\** miktar belirteçlerini, Türkçe karşılıklarını ve sayılabilen veya sayılamayan isimlerle olumlu, olumsuz ve soru cümlelerinde nasıl kullanıldıklarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "11-1",
        title: "Miktar Belirteçleri",
        titleEn: "Quantifiers",
        paragraphs: [
          "Miktar belirteçleri isimden **önce** gelir ve **ne kadar** veya **yaklaşık ne miktarda** olduğunu anlatır. Önce ismin **sayılabilen** mi **sayılamayan** mı olduğunu bilmen gerekir; aynı kelime her iki türde çalışmaz.",
          "**\\Some\\** olumlu cümlelerde ve kibar tekliflerde kullanılır: **\\I have some friends.\\**, **\\Would you like some tea?\\** **\\Any\\** çoğu olumsuz ve soruda «herhangi / hiç» nuansı verir: **\\I don't have any money.\\**, **\\Do you have any brothers?\\** Olumlu günlük cümlede **\\any\\** de mümkündür; A1 düzeyinde önce olumsuz–soru ile eşleştirmeyi öğren.",
          "**\\Much\\** sayılamayan isimlerle, **\\many\\** sayılabilen çoğullarla gelir. **\\A lot of\\** ve **\\lots of\\** (konuşma dili) her iki türde de doğaldır: **\\a lot of time\\**, **\\lots of people\\**. **\\Much\\** olumlu kısa cümlede daha resmi kalır; günlük dilde **\\a lot of\\** tercih edilir.",
          "Cümle kurarken şu sırayı izle: olumlu mu olumsuz mu? → isim türü → uygun belirteç. Karttaki örnekleri sesli okuyup **\\some\\** ile **\\any\\** çiftini aynı isimle karşılaştırmayı dene.",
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
            en: "I have \\some\\ apples.",
            tr: "Biraz elmam var.",
            note: "Some — olumlu, sayılabilen",
          },
          {
            en: "There isn't \\any\\ milk.",
            tr: "Hiç süt yok.",
            note: "Any — olumsuz",
          },
          {
            en: "Do you have \\any\\ questions?",
            tr: "Herhangi bir sorunuz var mı?",
            note: "Any — soru",
          },
          {
            en: "She has \\many\\ books.",
            tr: "Çok kitabı var.",
            note: "Many — countable",
          },
          {
            en: "We don't have \\much\\ time.",
            tr: "Çok vaktimiz yok.",
            note: "Much — uncountable",
          },
          {
            en: "There are \\a lot of\\ students.",
            tr: "Çok öğrenci var.",
            note: "A lot of — her iki tür",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "11-ex-11-1-1",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Miktar Belirteçleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Miktar Belirteçleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Miktar Belirteçleri" başlığı altındadır.',
    },
    {
      id: "11-ex-11-1-2",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Miktar Belirteçleri" için doğru yaklaşım hangisidir?',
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
      id: "11-tf-11-1-1",
      subtopicId: "11-1",
      type: "true_false",
      prompt:
        '"Miktar Belirteçleri" başlığı "Miktar Belirteçleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Miktar Belirteçleri" konusu altında işlenir.',
    },
    {
      id: "11-fb-11-1-1",
      subtopicId: "11-1",
      type: "fill_blank",
      prompt: '"Miktar Belirteçleri" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "11-match-1",
      subtopicId: "11-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Quantifiers",
          right: "Miktar Belirteçleri",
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
      id: "11-cw-1",
      subtopicId: "11-1",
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
      id: "11-listen-01",
      subtopicId: "11-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Some",
      answer: "Some",
      acceptedAnswers: ["Some", "some"],
    },
  ],
  quiz: [
    {
      id: "quiz-11-11-1-1",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Miktar Belirteçleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Miktar Belirteçleri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "Miktar Belirteçleri" başlığı altındadır.',
    },
    {
      id: "quiz-11-11-1-2",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Miktar Belirteçleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-11-11-1-3",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Miktar Belirteçleri" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-11-level",
      subtopicId: "11-1",
      type: "multiple_choice",
      prompt: '"Miktar Belirteçleri" konusu hangi seviyeye aittir?',
      options: ["A1", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Miktar Belirteçleri konusunu pekiştiren quiz. Başarılar.",
};
