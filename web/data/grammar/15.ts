import type { TopicContent } from "@/data/grammar/types";

export const topicContent15: TopicContent = {
  topicId: "15",
  level: "A1",
  title: "Kipler: Yapabilmek & İzin",
  titleEng: "Modals: To be able to & Permission",
  titleEx: "Can / Can't",
  intro:
    "Bu bölümde **\\Can\\** ve **\\Can't\\** kiplerini kullanarak bir şeyi **yapabilmeyi**, **yapamamayı**, **izin istemeyi** ve **izin vermeyi**; soru ve kısa cevap formlarını öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "15-1",
        title: "Kipler: Yapabilmek & İzin",
        titleEn: "Modals: To be able to & Permission",
        paragraphs: [
          "**\\Can\\** ve **\\can't\\** yardımcı fiil gibi çekimlenir: tüm öznelerle **\\can\\** aynı kalır; olumsuz **\\cannot\\** / **\\can't\\**, soruda **\\Can\\** başa gelir. Arkasından **mastar (V1)** gelir: **\\I can swim.\\** — Yüzebilirim.",
          "**\\Can\\** iki ana anlam taşır: **yetenek** (şu an yapabilmek) ve **izin** (yapmana izin var). **\\Nisa can speak English.\\** yetenek; **\\You can leave now.\\** izin. **\\Can't\\** karşıtı: **\\I can't drive.\\** — Araba kullanamam.",
          "İzin istemek için **\\Can I…?\\** kullanılır: **\\Can I open the window?\\** Kibar cevap: **\\Yes, you can.\\** / **\\No, you can't.\\** veya **\\Of course.\\** **\\Could I…?\\** daha kibar (ileri seviye); A1'de **\\Can I…?\\** yeterlidir.",
          "**\\Can\\** geçmiş zaman değildir; geçmiş yetenek için ileride **\\could\\** görürsün. Bu derste yalnızca şimdiki yetenek ve izin odaklı kal. Karttaki cümleleri kendi becerilerinle değiştir.",
        ],
        examplesTitle: "Can / Can't",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\can\\ swim.",
            tr: "Yüzebilirim.",
            note: "yetenek",
          },
          {
            en: "Ömer \\can't\\ drive.",
            tr: "Araba kullanamaz.",
            note: "can't",
          },
          {
            en: "\\Can\\ I sit here?",
            tr: "Buraya oturabilir miyim?",
            note: "izin sorusu",
          },
          {
            en: "Yes, you \\can\\.",
            tr: "Evet, oturabilirsin.",
            note: "kısa cevap",
          },
          {
            en: "We \\can\\ help you.",
            tr: "Sana yardım edebiliriz.",
            note: "can + all subjects",
          },
          {
            en: "\\Can\\ she play the guitar?",
            tr: "Gitar çalabilir mi?",
            note: "soru",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "15-ex-15-1-1",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Kipler: Yapabilmek & İzin" alt konusu hangi ana konuya aittir?',
      options: [
        "Kipler: Yapabilmek & İzin",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Kipler: Yapabilmek & İzin" başlığı altındadır.',
    },
    {
      id: "15-ex-15-1-2",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Kipler: Yapabilmek & İzin" için doğru yaklaşım hangisidir?',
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
      id: "15-tf-15-1-1",
      subtopicId: "15-1",
      type: "true_false",
      prompt:
        '"Kipler: Yapabilmek & İzin" başlığı "Kipler: Yapabilmek & İzin" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Kipler: Yapabilmek & İzin" konusu altında işlenir.',
    },
    {
      id: "15-fb-15-1-1",
      subtopicId: "15-1",
      type: "fill_blank",
      prompt: '"Kipler: Yapabilmek & İzin" konusu _____ seviyesine uygundur.',
      answer: "A1",
      explanation: "Bu konu A1 seviyesindedir.",
    },
    {
      id: "15-match-1",
      subtopicId: "15-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Modals: To be able to & Permission",
          right: "Kipler: Yapabilmek & İzin",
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
      id: "15-cw-1",
      subtopicId: "15-1",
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
      id: "15-listen-01",
      subtopicId: "15-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Can / Can",
      answer: "Can / Can",
      acceptedAnswers: ["Can / Can", "can / can"],
    },
  ],
  quiz: [
    {
      id: "quiz-15-15-1-1",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Kipler: Yapabilmek & İzin" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Kipler: Yapabilmek & İzin",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Kipler: Yapabilmek & İzin" başlığı altındadır.',
    },
    {
      id: "quiz-15-15-1-2",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt:
        'A1 seviyesindeki "Kipler: Yapabilmek & İzin" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-15-15-1-3",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Kipler: Yapabilmek & İzin" çalışırken hangisi doğrudur?',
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
      id: "quiz-15-level",
      subtopicId: "15-1",
      type: "multiple_choice",
      prompt: '"Kipler: Yapabilmek & İzin" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "A1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu A1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Kipler: Yapabilmek & İzin konusunu pekiştiren quiz. Başarılar.",
};
