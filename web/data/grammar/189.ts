import type { TopicContent } from "@/data/grammar/types";

export const topicContent189: TopicContent = {
  topicId: "189",
  level: "C2",
  title: "İleri Vurgu Cümleleri",
  titleEng: "Advanced Cleft Constructions",
  titleEx: "Cleft, Pseudo-Cleft, Emphasis",
  intro:
    "Bu bölümde **İleri Vurgu Cümleleri** konusunda **\\Cleft\\**, **\\Pseudo-Cleft\\**, **\\Emphasis\\** kullanarak cleft ve pseudo-cleft ile odak vurgusunu öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "189-1",
        title: "İleri Vurgu Cümleleri",
        titleEn: "Advanced Cleft Constructions",
        paragraphs: [
          "**İleri Vurgu Cümleleri** ****\\Cleft\\**, **\\Pseudo-Cleft\\**, **\\Emphasis\\**** cümlede vurgulanacak ögeyi ayırır.",
          "**\\It-Cleft\\**: **\\It was John who called.\\** **\\Wh-Cleft\\** / **\\What I Need Is\\** konuşmada vurguludur.",
          "**\\Pseudo-Cleft\\** «ne … o» yapısına yakındır. **\\Emphasis\\** için ton ve odak birlikte kullanılır.",
          "Olayı anlat, ardından aynı bilgiyi **\\Cleft\\** ile yeniden vurgula.",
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
            en: "\\Cleft\\ sentences highlight one constituent.",
            tr: "Cleft cümleler tek bir ögeyi vurgular.",
            note: "Cleft",
          },
          {
            en: "It was the budget that \\cleft\\ the committee.",
            tr: "Bütçü komiteyi ikiye böldü.",
            note: "wordplay",
          },
          {
            en: "\\Pseudo-Cleft\\ — What I hate is waiting without explanation.",
            tr: "Nefret ettiğim şey açıklama olmadan beklemektir.",
            note: "Pseudo-Cleft",
          },
          {
            en: "\\Pseudo-Cleft\\ — What she did was call the supplier.",
            tr: "Yaptığı şey tedarikçiyi aramaktı.",
            note: "Pseudo-Cleft",
          },
          {
            en: "I do want to help, \\emphasis\\ on do.",
            tr: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
            note: "Emphasis",
          },
          {
            en: "What we need is \\emphasis\\ on clarity, not length.",
            tr: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
            note: "Emphasis",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "189-ex-189-1-1",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"İleri Vurgu Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Vurgu Cümleleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Vurgu Cümleleri" başlığı altındadır.',
    },
    {
      id: "189-ex-189-1-2",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Vurgu Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "189-tf-189-1-1",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"İleri Vurgu Cümleleri" başlığı "İleri Vurgu Cümleleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "İleri Vurgu Cümleleri" konusu altında işlenir.',
    },
    {
      id: "189-fb-189-1-1",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt: '"İleri Vurgu Cümleleri" konusu _____ seviyesine uygundur.',
      answer: "C2",
      explanation: "Bu konu C2 seviyesindedir.",
    },
    {
      id: "189-match-1",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Advanced Cleft Constructions",
          right: "İleri Vurgu Cümleleri",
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
      id: "189-cw-1",
      subtopicId: "189-1",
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
      id: "189-listen-01",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Cleft",
      answer: "Cleft",
      acceptedAnswers: ["Cleft", "cleft"],
    },
  ],
  quiz: [
    {
      id: "quiz-189-189-1-1",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"İleri Vurgu Cümleleri" alt konusu hangi ana konuya aittir?',
      options: [
        "İleri Vurgu Cümleleri",
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İleri Vurgu Cümleleri" başlığı altındadır.',
    },
    {
      id: "quiz-189-189-1-2",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        'C2 seviyesindeki "İleri Vurgu Cümleleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-189-189-1-3",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"İleri Vurgu Cümleleri" çalışırken hangisi doğrudur?',
      options: [
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
      ],
      correctIndex: 2,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-189-level",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"İleri Vurgu Cümleleri" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "C2", "Belirsiz"],
      correctIndex: 2,
      explanation: "Bu konu C2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Vurgu Cümleleri konusunu pekiştiren quiz. Başarılar.",
};
