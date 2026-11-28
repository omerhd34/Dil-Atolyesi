import type { TopicContent } from "@/data/grammar/types";

export const topicContent150: TopicContent = {
  topicId: "150",
  level: "C1",
  title: "İleri Subjunctive",
  titleEng: "Advanced Subjunctive Mood",
  titleEx: "Subjunctive, Were, Be, Mandative",
  intro:
    "Bu bölümde **İleri Subjunctive** konusunda **\\Subjunctive\\**, **\\Were\\**, **\\Be\\** ve **\\Mandative\\** yapılarını kullanarak subjunctive ile öneri, istek ve resmî ifadeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "150-1",
        title: "İleri Subjunctive",
        titleEn: "Advanced Subjunctive Mood",
        paragraphs: [
          "**İleri Subjunctive** ****\\Subjunctive\\**, **\\Were\\**, **\\Be\\**, **\\Mandative\\**** resmî istek, öneri ve sabit kalıplarda kullanılır.",
          "**\\Subjunctive\\** özellikle **\\that\\** yan cümlesinde **yalın fiil** ister. **\\Were\\** ve **\\Be\\** hayali durumlarda görülür.",
          "**\\Suggest That He Be\\** / **\\Insist That She Go\\** mandative örnekleridir. **\\Fixed Subjunctive\\** deyimsel kalıplarda kalır.",
          "Toplantı notu yaz: bir **\\Subjunctive\\** önerisi ve bir **\\were\\** hayali cümle ekle.",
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
            en: "\\Subjunctive\\ — It is vital that every student be present.",
            tr: "Her öğrencinin hazır bulunması şarttır.",
            note: "Subjunctive",
          },
          {
            en: "\\Subjunctive\\ — They requested that the fee be reduced.",
            tr: "Ücretin düşürülmesini talep ettiler.",
            note: "Subjunctive",
          },
          {
            en: "\\Were\\ I in your place, I would decline.",
            tr: "Senin yerinde olsam reddederdim.",
            note: "Were",
          },
          {
            en: "If she \\were\\ here, she would agree.",
            tr: "Burada olsaydı kabul ederdi.",
            note: "Were",
          },
          {
            en: "It is essential that he \\be\\ informed immediately.",
            tr: "Derhal bilgilendirilmesi şarttır.",
            note: "Be",
          },
          {
            en: "The rules require that all guests \\be\\ escorted.",
            tr: "Kurallar tüm konukların refakat edilmesini gerektirir.",
            note: "Be",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "150-ex-150-1-1",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"İleri Subjunctive" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Subjunctive",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Subjunctive" başlığı altındadır.',
    },
    {
      id: "150-ex-150-1-2",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Subjunctive" için doğru yaklaşım hangisidir?',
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
      id: "150-tf-150-1-1",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"İleri Subjunctive" başlığı "İleri Subjunctive" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İleri Subjunctive" konusu altında işlenir.',
    },
    {
      id: "150-fb-150-1-1",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: '"İleri Subjunctive" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "150-match-1",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Subjunctive Mood",
          right: "İleri Subjunctive",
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
          left: "Quiz",
          right: "Quiz",
        },
      ],
    },
    {
      id: "150-cw-1",
      subtopicId: "150-1",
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
      id: "150-listen-01",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Subjunctive",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "subjunctive"],
    },
  ],
  quiz: [
    {
      id: "quiz-150-150-1-1",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"İleri Subjunctive" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "İleri Subjunctive",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation: 'Bu alt konu "İleri Subjunctive" başlığı altındadır.',
    },
    {
      id: "quiz-150-150-1-2",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Subjunctive" için doğru yaklaşım hangisidir?',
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
      id: "quiz-150-150-1-3",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"İleri Subjunctive" çalışırken hangisi doğrudur?',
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
      id: "quiz-150-level",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"İleri Subjunctive" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "C1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Subjunctive konusunu pekiştiren quiz. Başarılar.",
};
