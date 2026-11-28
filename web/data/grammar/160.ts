import type { TopicContent } from "@/data/grammar/types";

export const topicContent160: TopicContent = {
  topicId: "160",
  level: "C1",
  title: "Kısaltılmış Zarf Cümlecikleri",
  titleEng: "Reduced Adverbial Clauses",
  titleEx: "While Walking, If Asked, Reduced Adverbials",
  intro:
    "Bu bölümde **Kısaltılmış Zarf Cümlecikleri** konusunda **\\While Walking\\**, **\\If Asked\\**, **\\Reduced Adverbials\\** kullanarak zarf cümlecikleriyle neden–sonuç ve zamanı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "160-1",
        title: "Kısaltılmış Zarf Cümlecikleri",
        titleEn: "Reduced Adverbial Clauses",
        paragraphs: [
          "**Kısaltılmış Zarf Cümlecikleri** ****\\While Walking\\**, **\\If Asked\\**, **\\Reduced Adverbials\\**** zaman, neden, sonuç ve taviz ilişkisini yan cümlede gösterir.",
          "**\\While Walking\\** / **\\If Asked\\** kısaltılmış zarf cümlecikleridir. **\\Reduced Adverbials\\** bağlaç düşürür.",
          "**\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** farklı bağlaçlarla gelir; anlam kayması için biçime dikkat et.",
          "Ana cümleye iki zarf cümleciği ekle: biri **\\While Walking\\**, biri **\\Purpose\\**.",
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
            en: "\\While walking\\ home, I noticed the streetlights were out.",
            tr: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
            note: "While Walking",
          },
          {
            en: "She tripped \\while walking\\ on the icy pavement.",
            tr: "Buzlu kaldırımda yürürken tökezledi.",
            note: "While Walking",
          },
          {
            en: "\\If asked\\, I would support the new policy.",
            tr: "Sorulursa yeni politikayı desteklerdim.",
            note: "If Asked",
          },
          {
            en: "\\If asked\\ directly, most staff prefer flexible hours.",
            tr: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
            note: "If Asked",
          },
          {
            en: "\\Reduced Adverbials\\ — When finished, the report must be filed.",
            tr: "Bitince rapor arşivlenmeli.",
            note: "reduced when-clause",
          },
          {
            en: "\\Reduced Adverbials\\ — Though tired, she kept working.",
            tr: "Yorgun olmasına rağmen çalışmaya devam etti.",
            note: "Reduced Adverbials",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "160-ex-160-1-1",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltılmış Zarf Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Kısaltılmış Zarf Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Kısaltılmış Zarf Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "160-ex-160-1-2",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "Kısaltılmış Zarf Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "160-tf-160-1-1",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Kısaltılmış Zarf Cümlecikleri" başlığı "Kısaltılmış Zarf Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Kısaltılmış Zarf Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "160-fb-160-1-1",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        '"Kısaltılmış Zarf Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "160-match-1",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Reduced Adverbial Clauses",
          right: "Kısaltılmış Zarf Cümlecikleri",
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
      id: "160-cw-1",
      subtopicId: "160-1",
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
      id: "160-listen-01",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "While Walking",
      answer: "While Walking",
      acceptedAnswers: ["While Walking", "while walking"],
    },
  ],
  quiz: [
    {
      id: "quiz-160-160-1-1",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltılmış Zarf Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Hiçbiri",
        "Kısaltılmış Zarf Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "Kısaltılmış Zarf Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-160-160-1-2",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "Kısaltılmış Zarf Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-160-160-1-3",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt: '"Kısaltılmış Zarf Cümlecikleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-160-level",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt: '"Kısaltılmış Zarf Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "C1"],
      correctIndex: 3,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Kısaltılmış Zarf Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
