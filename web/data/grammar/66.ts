import type { TopicContent } from "@/data/grammar/types";

export const topicContent66: TopicContent = {
  topicId: "66",
  level: "B1",
  title: "Present Perfect Simple vs Continuous",
  titleEng: "Present Perfect Simple vs Continuous",
  titleEx: "Have Done, Have Been Doing, How Long",
  intro:
    "Bu bölümde **\\Present Perfect Simple\\** ile **\\Present Perfect Continuous\\** arasındaki anlam farkını ve **\\how long\\** sorularında doğru seçimi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "66-1",
        title: "Present Perfect Simple vs Continuous",
        titleEn: "Present Perfect Simple vs Continuous",
        paragraphs: [
          "**\\Simple\\** (*have done*) tamamlanan iş veya sayılabilir sonuç: **\\I have written five emails.\\** **\\Continuous\\** (*have been doing*) süreci veya geçen süreyi vurgular: **\\I have been writing emails all morning.\\**",
          "**\\How long\\** çoğu zaman **\\Continuous\\** ile gelir: **\\How long have you been living here?\\** Tekrarlanan veya kalıcı durumda bazen **\\Simple\\** de mümkündür: **\\I have lived here for ten years.\\**",
          "Aynı fiille iki zamanı karşılaştır: bitmiş iş → **\\Simple\\**; devam eden veya yorucu süreç → **\\Continuous\\**.",
          "«Ne kadar süredir…?» anlamında iki soru kur: biri **\\Simple\\**, biri **\\Continuous\\**; cevaplarını yaz.",
        ],
        examplesTitle: "Simple vs Continuous",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\have read\\ the whole book.",
            tr: "Kitabın tamamını okudum.",
            note: "tamamlanan iş",
          },
          {
            en: "I \\have been reading\\ all day.",
            tr: "Bütün gün okuyorum.",
            note: "süren süreç",
          },
          {
            en: "She \\has painted\\ three rooms.",
            tr: "Üç odayı boyadı.",
            note: "sayılabilir sonuç",
          },
          {
            en: "She \\has been painting\\ the kitchen.",
            tr: "Mutfağı boyuyor (bir süredir).",
            note: "devam eden iş",
          },
          {
            en: "\\How long have you known\\ Tom?",
            tr: "Tom'u ne kadar zamandır tanıyorsun?",
            note: "Simple + know",
          },
          {
            en: "\\How long have you been studying\\?",
            tr: "Ne kadar süredir ders çalışıyorsun?",
            note: "Continuous",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "66-ex-66-1-1",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"Present Perfect Simple vs Continuous" alt konusu hangi ana konuya aittir?',
      options: [
        "Present Perfect Simple vs Continuous",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Present Perfect Simple vs Continuous" başlığı altındadır.',
    },
    {
      id: "66-ex-66-1-2",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Present Perfect Simple vs Continuous" için doğru yaklaşım hangisidir?',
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
      id: "66-tf-66-1-1",
      subtopicId: "66-1",
      type: "true_false",
      prompt:
        '"Present Perfect Simple vs Continuous" başlığı "Present Perfect Simple vs Continuous" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Present Perfect Simple vs Continuous" konusu altında işlenir.',
    },
    {
      id: "66-fb-66-1-1",
      subtopicId: "66-1",
      type: "fill_blank",
      prompt:
        '"Present Perfect Simple vs Continuous" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "66-match-1",
      subtopicId: "66-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Present Perfect Simple vs Continuous",
          right: "Present Perfect Simple vs Continuous",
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
      id: "66-cw-1",
      subtopicId: "66-1",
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
      id: "66-listen-01",
      subtopicId: "66-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Have Done",
      answer: "Have Done",
      acceptedAnswers: ["Have Done", "have done"],
    },
  ],
  quiz: [
    {
      id: "quiz-66-66-1-1",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"Present Perfect Simple vs Continuous" alt konusu hangi ana konuya aittir?',
      options: [
        "Present Perfect Simple vs Continuous",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Present Perfect Simple vs Continuous" başlığı altındadır.',
    },
    {
      id: "quiz-66-66-1-2",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Present Perfect Simple vs Continuous" için doğru yaklaşım hangisidir?',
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
      id: "quiz-66-66-1-3",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"Present Perfect Simple vs Continuous" çalışırken hangisi doğrudur?',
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
      id: "quiz-66-level",
      subtopicId: "66-1",
      type: "multiple_choice",
      prompt:
        '"Present Perfect Simple vs Continuous" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "B1"],
      correctIndex: 3,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Present Perfect Simple vs Continuous konusunu pekiştiren quiz. Başarılar.",
};
