import type { TopicContent } from "@/data/grammar/types";

export const topicContent30: TopicContent = {
  topicId: "30",
  level: "A2",
  title: "Di'li Geçmiş Zaman",
  titleEng: "Past Simple",
  titleEx: "Past Simple, Did, V2, Yesterday, Last Year",
  intro:
    "Bu bölümde **geçmiş zaman (Past Simple)** yapısını; **V2** fiil biçimi, **\\did\\** ile olumsuz ve soru, **\\yesterday\\**, **\\last year\\** gibi zaman ifadeleriyle tamamlanmış eylemleri anlatmayı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "30-1",
        title: "Di'li Geçmiş Zaman",
        titleEn: "Past Simple",
        paragraphs: [
          "**Past Simple** geçmişte **bitmiş** eylemleri anlatır. Olumlu: **özne + V2**: **\\I visited Paris last year.\\** Düzenli fiillerde **\\-ed\\**; düzensizde V2 ezberlenir.",
          "Olumsuz ve soruda **\\did\\** yardımcı fiil gelir; asıl fiil **V1** kalır: **\\I didn't go.\\** **\\Did you see him?\\** — **\\Yes, I did.\\** **\\To be\\** geçmişi ayrı: **\\was / were\\**.",
          "Zaman ifadeleri: **\\yesterday\\**, **\\last week / month / year\\**, **\\two days ago\\**. Bunlar geçmiş zamanı işaret eder; şimdiki veya perfect ile karıştırma.",
          "Dünkü gününü beş cümleyle anlat; her cümlede V2 veya **\\did\\** yapısını kullan.",
        ],
        examplesTitle: "Past Simple",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\visited\\ my grandparents \\yesterday\\.",
            tr: "Dün büyükanne ve büyükbabamı ziyaret ettim.",
            note: "V2 + yesterday",
          },
          {
            en: "She \\didn't\\ \\call\\ me.",
            tr: "Beni aramadı.",
            note: "didn't + V1",
          },
          {
            en: "\\Did\\ they \\finish\\ the homework?",
            tr: "Ödevi bitirdiler mi?",
            note: "Did … V1?",
          },
          {
            en: "We \\were\\ at home \\last night\\.",
            tr: "Dün gece evdeydik.",
            note: "was/were",
          },
          {
            en: "He \\moved\\ here \\last year\\.",
            tr: "Geçen yıl buraya taşındı.",
            note: "last year",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "30-ex-30-1-1",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: "'Di'li Geçmiş Zaman' alt konusu hangi ana konuya aittir?",
      options: [
        "Di'li Geçmiş Zaman",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Di\'li Geçmiş Zaman" başlığı altındadır.',
    },
    {
      id: "30-ex-30-1-2",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Di\'li Geçmiş Zaman" için doğru yaklaşım hangisidir?',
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
      id: "30-tf-30-1-1",
      subtopicId: "30-1",
      type: "true_false",
      prompt:
        '"Di\'li Geçmiş Zaman" başlığı "Di\'li Geçmiş Zaman" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Di\'li Geçmiş Zaman" konusu altında işlenir.',
    },
    {
      id: "30-fb-30-1-1",
      subtopicId: "30-1",
      type: "fill_blank",
      prompt: '"Di\'li Geçmiş Zaman" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "30-match-1",
      subtopicId: "30-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Simple",
          right: "Di'li Geçmiş Zaman",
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
      id: "30-cw-1",
      subtopicId: "30-1",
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
      id: "30-listen-01",
      subtopicId: "30-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Past Simple",
      answer: "Past Simple",
      acceptedAnswers: ["Past Simple", "past simple"],
    },
  ],
  quiz: [
    {
      id: "quiz-30-30-1-1",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Di\'li Geçmiş Zaman" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Di'li Geçmiş Zaman",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "Di\'li Geçmiş Zaman" başlığı altındadır.',
    },
    {
      id: "quiz-30-30-1-2",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Di\'li Geçmiş Zaman" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Hiç alıştırma çözmemek",
        "Örnekleri okuyup kısa pratik yapmak",
        "Konuyu tamamen atlamak",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-30-30-1-3",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Di\'li Geçmiş Zaman" çalışırken hangisi doğrudur?',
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
      id: "quiz-30-level",
      subtopicId: "30-1",
      type: "multiple_choice",
      prompt: '"Di\'li Geçmiş Zaman" konusu hangi seviyeye aittir?',
      options: ["A2", "Belirsiz", "Seviye yok", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Di'li Geçmiş Zaman konusunu pekiştiren quiz. Başarılar.",
};
