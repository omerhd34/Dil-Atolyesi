import type { TopicContent } from "@/data/grammar/types";

export const topicContent172: TopicContent = {
  topicId: "172",
  level: "C1",
  title: "İleri Zarf Cümlecikleri",
  titleEng: "Advanced Adverbial Clauses",
  titleEx: "Concession, Purpose, Result Clauses",
  intro:
    "Bu bölümde **İleri Zarf Cümlecikleri** konusunda **\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** kullanarak zarf cümlecikleriyle neden–sonuç ve zamanı öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "172-1",
        title: "İleri Zarf Cümlecikleri",
        titleEn: "Advanced Adverbial Clauses",
        paragraphs: [
          "**İleri Zarf Cümlecikleri** ****\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\**** zaman, neden, sonuç ve taviz ilişkisini yan cümlede gösterir.",
          "**\\While Walking\\** / **\\If Asked\\** kısaltılmış zarf cümlecikleridir. **\\Reduced Adverbials\\** bağlaç düşürür.",
          "**\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** farklı bağlaçlarla gelir; anlam kayması için biçime dikkat et.",
          "Ana cümleye iki zarf cümleciği ekle: biri **\\Concession\\**, biri **\\Purpose\\**.",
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
            en: "\\Concession\\ — Although tired, she finished the shift.",
            tr: "Yorgun olmasına rağmen vardiyasını bitirdi.",
            note: "Concession",
          },
          {
            en: "\\Concession\\ — While I respect him, I disagree.",
            tr: "Ona saygım var ama katılmıyorum.",
            note: "Concession",
          },
          {
            en: "\\Purpose\\ — She left early in order to catch the train.",
            tr: "Treni yakalamak için erken ayrıldı.",
            note: "Purpose",
          },
          {
            en: "\\Purpose\\ — We met so that everyone could ask questions.",
            tr: "Herkesin soru sorabilmesi için toplandık.",
            note: "Purpose",
          },
          {
            en: "\\Result Clauses\\ — It was so cold that the pipes froze.",
            tr: "Boruların donduğu kadar soğuktu.",
            note: "Result Clauses",
          },
          {
            en: "\\Result Clauses\\ — He spoke loudly enough that everyone heard.",
            tr: "Herkesin duyduğu kadar yüksek konuştu.",
            note: "Result Clauses",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "172-ex-172-1-1",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt: '"İleri Zarf Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Zarf Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Zarf Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "172-ex-172-1-2",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Zarf Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "172-tf-172-1-1",
      subtopicId: "172-1",
      type: "true_false",
      prompt:
        '"İleri Zarf Cümlecikleri" başlığı "İleri Zarf Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Zarf Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "172-fb-172-1-1",
      subtopicId: "172-1",
      type: "fill_blank",
      prompt: '"İleri Zarf Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "172-match-1",
      subtopicId: "172-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Adverbial Clauses",
          right: "İleri Zarf Cümlecikleri",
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
      id: "172-cw-1",
      subtopicId: "172-1",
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
      id: "172-listen-01",
      subtopicId: "172-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Concession",
      answer: "Concession",
      acceptedAnswers: ["Concession", "concession"],
    },
  ],
  quiz: [
    {
      id: "quiz-172-172-1-1",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt: '"İleri Zarf Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
        "İleri Zarf Cümlecikleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "İleri Zarf Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-172-172-1-2",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "İleri Zarf Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-172-172-1-3",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt: '"İleri Zarf Cümlecikleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-172-level",
      subtopicId: "172-1",
      type: "multiple_choice",
      prompt: '"İleri Zarf Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Yanlış seviye", "C1", "Seviye yok"],
      correctIndex: 2,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Zarf Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
