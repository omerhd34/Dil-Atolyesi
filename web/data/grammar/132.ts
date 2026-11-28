import type { TopicContent } from "@/data/grammar/types";

export const topicContent132: TopicContent = {
  topicId: "132",
  level: "B2",
  title: "İleri Soru Eklentileri",
  titleEng: "Advanced Question Tags",
  titleEx: "Question Tags, Aren't I, I Am Aren't I",
  intro:
    "Bu bölümde **İleri Soru Eklentileri** konusunda **\\Question Tags\\**, **\\Aren't I\\**, **\\I Am Aren't I\\** kullanarak soru eklentileriyle onay ve ton yönetimini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "132-1",
        title: "İleri Soru Eklentileri",
        titleEn: "Advanced Question Tags",
        paragraphs: [
          "**İleri Soru Eklentileri** ****\\Question Tags\\**, **\\Aren't I\\**, **\\I Am Aren't I\\**** ile konuşma tonunu yumuşatır veya onay ister; yardımcı fiil ve özne ilgili ana cümleden alınır.",
          "Olumlu cümlede olumsuz tag gelir: **\\You're coming, aren't you?\\** Olumsuzda tag olumludur. **\\Question Tags\\** zaman ve kişi uyumunu korur.",
          "**\\Aren't I\\** ve **\\I Am Aren't I\\** **\\I\\** öznesi için standart tag formudur; **\\amn't I\\** doğal değildir.",
          "Dört kısa cümle yaz: ikisinde **\\Question Tags\\**, ikisinde **\\Aren't I\\** kullan; tonun (eminlik / sorma) değişimini dinle.",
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
            en: "You're tired, \\aren't you\\?",
            tr: "Yorgunsun, değil mi?",
            note: "olumlu cümle → olumsuz tag",
          },
          {
            en: "She doesn't smoke, \\does she\\?",
            tr: "Sigara içmiyor, değil mi?",
            note: "olumsuz → olumlu tag",
          },
          {
            en: "\\I'm\\ next, \\aren't I\\?",
            tr: "Sırada benim, değil mi?",
            note: "I am → aren't I (standart tag)",
          },
          {
            en: "\\I'm\\ right, \\aren't I\\?",
            tr: "Haklıyım, değil mi?",
            note: "informal ama yaygın",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "132-ex-132-1-1",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt: '"İleri Soru Eklentileri" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Soru Eklentileri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Soru Eklentileri" başlığı altındadır.',
    },
    {
      id: "132-ex-132-1-2",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Soru Eklentileri" için doğru yaklaşım hangisidir?',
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
      id: "132-tf-132-1-1",
      subtopicId: "132-1",
      type: "true_false",
      prompt:
        '"İleri Soru Eklentileri" başlığı "İleri Soru Eklentileri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Soru Eklentileri" konusu altında işlenir.',
    },
    {
      id: "132-fb-132-1-1",
      subtopicId: "132-1",
      type: "fill_blank",
      prompt: '"İleri Soru Eklentileri" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "132-match-1",
      subtopicId: "132-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Question Tags",
          right: "İleri Soru Eklentileri",
        },
        {
          left: "B2 level",
          right: "B2 seviyesi",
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
      id: "132-cw-1",
      subtopicId: "132-1",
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
      id: "132-listen-01",
      subtopicId: "132-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Question Tags",
      answer: "Question Tags",
      acceptedAnswers: ["Question Tags", "question tags"],
    },
  ],
  quiz: [
    {
      id: "quiz-132-132-1-1",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt: '"İleri Soru Eklentileri" alt konusu hangi ana konuya aittir?',
      options: [
        "Hiçbiri",
        "İleri Soru Eklentileri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "İleri Soru Eklentileri" başlığı altındadır.',
    },
    {
      id: "quiz-132-132-1-2",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Soru Eklentileri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-132-132-1-3",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt: '"İleri Soru Eklentileri" çalışırken hangisi doğrudur?',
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
      id: "quiz-132-level",
      subtopicId: "132-1",
      type: "multiple_choice",
      prompt: '"İleri Soru Eklentileri" konusu hangi seviyeye aittir?',
      options: ["B2", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Soru Eklentileri konusunu pekiştiren quiz. Başarılar.",
};
