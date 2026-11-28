import type { TopicContent } from "@/data/grammar/types";

export const topicContent121: TopicContent = {
  topicId: "121",
  level: "B2",
  title: "Participle Cümlecikleri",
  titleEng: "Participle Clauses",
  titleEx: "-ing Clause, V3 Clause, While Doing",
  intro:
    "Bu bölümde **Participle Cümlecikleri** konusunda **\\-ing Clause\\**, **\\V3 Clause\\**, **\\While Doing\\** kullanarak yan cümlecikleri kısaltmayı ve zaman–özne ilişkisini netleştirmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "121-1",
        title: "Participle Cümlecikleri",
        titleEn: "Participle Clauses",
        paragraphs: [
          "**Participle Cümlecikleri** (Participle Clauses) B2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\-ing Clause\\**, **\\V3 Clause\\**, **\\While Doing\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\While Doing\\** ile eşzamanlı eylem netleşir.",
          "**\\While Doing\\** ile eşzamanlı eylemi **\\-ing\\** biçimiyle yan yana kurarsın. **\\V3\\** cümlecikleri çoğu zaman pasif veya tamamlanmış durum taşır; anlamı ana cümleyle test et.",
          "Önce iki örneği sesli oku; ardından aynı **\\-ing Clause\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Walking\\ down the street, she noticed a familiar face.",
            tr: "Sokakta yürürken tanıdık bir yüz fark etti.",
            note: "present participle (aynı özne)",
          },
          {
            en: "\\Not knowing\\ the answer, he stayed quiet.",
            tr: "Cevabı bilmediği için sessiz kaldı.",
            note: "olumsuz -ing clause",
          },
          {
            en: "\\Built\\ in 1900, the museum attracts tourists.",
            tr: "1900'de inşa edilen müze turist çeker.",
            note: "past participle (pasif anlam)",
          },
          {
            en: "\\Exhausted\\ by the journey, we went straight to bed.",
            tr: "Yolculuktan bitkin düştüğümüz için doğruca yattık.",
            note: "durum bildiren V3",
          },
          {
            en: "\\While waiting\\ for the bus, I read the news.",
            tr: "Otobüsü beklerken haberleri okudum.",
            note: "while + -ing",
          },
          {
            en: "She called me \\while cooking\\ dinner.",
            tr: "Akşam yemeği pişirirken beni aradı.",
            note: "eşzamanlı iki eylem",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "121-ex-121-1-1",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"Participle Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Participle Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Participle Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "121-ex-121-1-2",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Participle Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "121-tf-121-1-1",
      subtopicId: "121-1",
      type: "true_false",
      prompt:
        '"Participle Cümlecikleri" başlığı "Participle Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Participle Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "121-fb-121-1-1",
      subtopicId: "121-1",
      type: "fill_blank",
      prompt: '"Participle Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "121-match-1",
      subtopicId: "121-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Participle Clauses",
          right: "Participle Cümlecikleri",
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
      id: "121-cw-1",
      subtopicId: "121-1",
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
      id: "121-listen-01",
      subtopicId: "121-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "-ing Clause",
      answer: "-ing Clause",
      acceptedAnswers: ["-ing Clause", "-ing clause"],
    },
  ],
  quiz: [
    {
      id: "quiz-121-121-1-1",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"Participle Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
        "Participle Cümlecikleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Participle Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-121-121-1-2",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Participle Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-121-121-1-3",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"Participle Cümlecikleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-121-level",
      subtopicId: "121-1",
      type: "multiple_choice",
      prompt: '"Participle Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["B2", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Participle Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
