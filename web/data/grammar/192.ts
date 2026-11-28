import type { TopicContent } from "@/data/grammar/types";

export const topicContent192: TopicContent = {
  topicId: "192",
  level: "C2",
  title: "Karmaşık Participle Yapıları",
  titleEng: "Complex Participle Constructions",
  titleEx: "Complex Participle, Stacked Modifiers",
  intro:
    "Bu bölümde **Karmaşık Participle Yapıları** konusunda **\\Complex Participle\\**, **\\Stacked Modifiers\\** kullanarak yan cümlecikleri kısaltmayı ve zaman–özne ilişkisini netleştirmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "192-1",
        title: "Karmaşık Participle Yapıları",
        titleEn: "Complex Participle Constructions",
        paragraphs: [
          "**Karmaşık Participle Yapıları** (Complex Participle Constructions) C2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\Complex Participle\\**, **\\Stacked Modifiers\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\While Doing\\** ile eşzamanlı eylem netleşir.",
          "Perfect participle (**\\Complex Participle\\**, **\\Stacked Modifiers\\**) önce tamamlanan eylemi ana cümleden önce gösterir; sırada önce–sonra ilişkisini Türkçe «-dıktan sonra» ile karşılaştır.",
          "Önce iki örneği sesli oku; ardından aynı **\\Complex Participle\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "\\Complex participle\\ strings modify one noun.",
            tr: "Karmaşık participle dizileri tek bir ismi niteler.",
            note: "Complex Participle",
          },
          {
            en: "Avoid \\complex participle\\ piles without commas.",
            tr: "Virgülsüz karmaşık participle yığınından kaçın.",
            note: "Complex Participle",
          },
          {
            en: "\\Stacked modifiers\\ before a noun need fixed order.",
            tr: "İsimden önceki üst üste niteleyiciler sabit sıra ister.",
            note: "Stacked Modifiers",
          },
          {
            en: "Read \\stacked modifiers\\ aloud to test rhythm.",
            tr: "Ritmi denemek için üst üste niteleyicileri sesli oku.",
            note: "Stacked Modifiers",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "192-ex-192-1-1",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        '"Karmaşık Participle Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Karmaşık Participle Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Karmaşık Participle Yapıları" başlığı altındadır.',
    },
    {
      id: "192-ex-192-1-2",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "Karmaşık Participle Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "192-tf-192-1-1",
      subtopicId: "192-1",
      type: "true_false",
      prompt:
        '"Karmaşık Participle Yapıları" başlığı "Karmaşık Participle Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Karmaşık Participle Yapıları" konusu altında işlenir.',
    },
    {
      id: "192-fb-192-1-1",
      subtopicId: "192-1",
      type: "fill_blank",
      prompt:
        '"Karmaşık Participle Yapıları" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "192-match-1",
      subtopicId: "192-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Complex Participle Constructions",
          right: "Karmaşık Participle Yapıları",
        },
        {
          left: "C2 level",
          right: "C2 seviyesi",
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
      id: "192-cw-1",
      subtopicId: "192-1",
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
      id: "192-listen-01",
      subtopicId: "192-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Complex Participle",
      answer: "Complex Participle",
      acceptedAnswers: ["Complex Participle", "complex participle"],
    },
  ],
  quiz: [
    {
      id: "quiz-192-192-1-1",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        '"Karmaşık Participle Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Karmaşık Participle Yapıları",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Karmaşık Participle Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-192-192-1-2",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "Karmaşık Participle Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-192-192-1-3",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt: '"Karmaşık Participle Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-192-level",
      subtopicId: "192-1",
      type: "multiple_choice",
      prompt: '"Karmaşık Participle Yapıları" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "C2", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Karmaşık Participle Yapıları konusunu pekiştiren quiz. Başarılar.",
};
