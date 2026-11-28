import type { TopicContent } from "@/data/grammar/types";

export const topicContent136: TopicContent = {
  topicId: "136",
  level: "B2",
  title: "İleri Miktar Belirteçleri",
  titleEng: "Advanced Quantifiers",
  titleEx: "All Of, None Of, Most Of, Few, Little",
  intro:
    "Bu bölümde **İleri Miktar Belirteçleri** konusunda **\\All Of\\**, **\\None Of\\**, **\\Most Of\\** ve **\\Few\\**, **\\Little\\** yapılarını kullanarak belirleyici ve miktar ifadelerini öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "136-1",
        title: "İleri Miktar Belirteçleri",
        titleEn: "Advanced Quantifiers",
        paragraphs: [
          "**İleri Miktar Belirteçleri** ****\\All Of\\**, **\\None Of\\**, **\\Most Of\\**, **\\Few\\**** miktar ve kapsam belirtir; tekil/çoğul isim seçimiyle birlikte düşünülür.",
          "**\\All\\** / **\\Every\\** / **\\Each\\** farklı kapsam verir: all toplam, every tekil dağılım, each tekil vurgu. **\\Both\\** ve **\\Either\\** ikili seçimde kullanılır.",
          "**\\All Of\\**, **\\None Of\\**, **\\Most Of\\** belirli grubu işaret eder; **\\Few\\** ve **\\Little\\** olumsuz ton taşıyabilir.",
          "Aynı isimle dört cümle kur; her birinde farklı **\\All Of\\** türevi kullan.",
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
            en: "\\All of\\ the tickets were sold.",
            tr: "Biletlerin hepsi satıldı.",
            note: "all of + belirli grup",
          },
          {
            en: "\\None of\\ us knew the answer.",
            tr: "Hiçbirimiz cevabı bilmiyordu.",
            note: "none of + çoğul",
          },
          {
            en: "\\Most of\\ the work is done.",
            tr: "İşin çoğu bitti.",
            note: "çoğunluk",
          },
          {
            en: "\\Few\\ people understand quantum physics.",
            tr: "Çok az insan kuantum fiziğini anlar.",
            note: "few = olumsuz ton (az sayıda)",
          },
          {
            en: "There is \\little\\ hope left.",
            tr: "Umut kalmadı neredeyse.",
            note: "little + sayılamayan",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "136-ex-136-1-1",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"İleri Miktar Belirteçleri" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Miktar Belirteçleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "İleri Miktar Belirteçleri" başlığı altındadır.',
    },
    {
      id: "136-ex-136-1-2",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Miktar Belirteçleri" için doğru yaklaşım hangisidir?',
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
      id: "136-tf-136-1-1",
      subtopicId: "136-1",
      type: "true_false",
      prompt:
        '"İleri Miktar Belirteçleri" başlığı "İleri Miktar Belirteçleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Miktar Belirteçleri" konusu altında işlenir.',
    },
    {
      id: "136-fb-136-1-1",
      subtopicId: "136-1",
      type: "fill_blank",
      prompt: '"İleri Miktar Belirteçleri" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "136-match-1",
      subtopicId: "136-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Quantifiers",
          right: "İleri Miktar Belirteçleri",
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
      id: "136-cw-1",
      subtopicId: "136-1",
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
      id: "136-listen-01",
      subtopicId: "136-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "All Of",
      answer: "All Of",
      acceptedAnswers: ["All Of", "all of"],
    },
  ],
  quiz: [
    {
      id: "quiz-136-136-1-1",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"İleri Miktar Belirteçleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "İleri Miktar Belirteçleri",
        "Tamamen farklı bir konu",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "İleri Miktar Belirteçleri" başlığı altındadır.',
    },
    {
      id: "quiz-136-136-1-2",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İleri Miktar Belirteçleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-136-136-1-3",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"İleri Miktar Belirteçleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-136-level",
      subtopicId: "136-1",
      type: "multiple_choice",
      prompt: '"İleri Miktar Belirteçleri" konusu hangi seviyeye aittir?',
      options: ["B2", "Yanlış seviye", "Belirsiz", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Miktar Belirteçleri konusunu pekiştiren quiz. Başarılar.",
};
