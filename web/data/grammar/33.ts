import type { TopicContent } from "@/data/grammar/types";

export const topicContent33: TopicContent = {
  topicId: "33",
  level: "A2",
  title: "Geçmiş Zaman İfadeleri",
  titleEng: "Past Time Expressions",
  titleEx: "Yesterday, Last Week, Ago, In 2020, When I Was",
  intro:
    "Bu bölümde **Past Simple** ve **\\was / were\\** cümlelerini tamamlayan **geçmiş zaman ifadelerini** (**\\yesterday\\**, **\\last week\\**, **\\ago\\**, **\\in 2020\\**) doğru yere yerleştirmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "33-1",
        title: "Geçmiş Zaman İfadeleri",
        titleEn: "Past Time Expressions",
        paragraphs: [
          "**\\Yesterday\\**, **\\the day before yesterday\\** ve **\\last night\\** tek bir geçmiş günü veya geceyi işaret eder; fiilden önce veya cümlenin sonunda durabilir. **\\I called you yesterday.\\**",
          "**\\Last\\** + zaman birimi (**\\last week\\**, **\\last year\\**, **\\last Monday\\**) takvimde **bir önceki** dönemi gösterir. **\\ago\\** sayıdan **sonra** gelir ve geriye sayar: **\\two hours ago\\**, **\\three years ago\\**.",
          "**\\In + yıl\\** (**\\in 2020\\**) belirli bir geçmiş yılı anlatırken kullanılır. **\\When I was 10\\** gibi yapılar çocukluk veya eski bir dönemi çerçevelemek için **\\was\\** ile birlikte sık görülür.",
          "Geçmişte yaptığın beş şeyi yaz; her cümlede farklı bir zaman ifadesi kullan (**\\yesterday\\**, **\\ago\\**, **\\last…\\**).",
        ],
        examplesTitle: "Zaman ifadeleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I met him \\yesterday\\.",
            tr: "Onunla dün tanıştım.",
            note: "yesterday",
          },
          {
            en: "Vildan moved \\last year\\.",
            tr: "Geçen yıl taşındı.",
            note: "last year",
          },
          {
            en: "We talked \\two days ago\\.",
            tr: "İki gün önce konuştuk.",
            note: "… ago",
          },
          {
            en: "Omer was born \\in 1998\\.",
            tr: "Omer 1998'de doğdu.",
            note: "in + year",
          },
          {
            en: "\\When I was\\ young, I played football.",
            tr: "Küçükken futbol oynardım.",
            note: "when I was …",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "33-ex-33-1-1",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"Geçmiş Zaman İfadeleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Geçmiş Zaman İfadeleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Geçmiş Zaman İfadeleri" başlığı altındadır.',
    },
    {
      id: "33-ex-33-1-2",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Geçmiş Zaman İfadeleri" için doğru yaklaşım hangisidir?',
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
      id: "33-tf-33-1-1",
      subtopicId: "33-1",
      type: "true_false",
      prompt:
        '"Geçmiş Zaman İfadeleri" başlığı "Geçmiş Zaman İfadeleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Geçmiş Zaman İfadeleri" konusu altında işlenir.',
    },
    {
      id: "33-fb-33-1-1",
      subtopicId: "33-1",
      type: "fill_blank",
      prompt: '"Geçmiş Zaman İfadeleri" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "33-match-1",
      subtopicId: "33-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Past Time Expressions",
          right: "Geçmiş Zaman İfadeleri",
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
      id: "33-cw-1",
      subtopicId: "33-1",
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
      id: "33-listen-01",
      subtopicId: "33-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Yesterday",
      answer: "Yesterday",
      acceptedAnswers: ["Yesterday", "yesterday"],
    },
  ],
  quiz: [
    {
      id: "quiz-33-33-1-1",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"Geçmiş Zaman İfadeleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Hiçbiri",
        "Tamamen farklı bir konu",
        "Geçmiş Zaman İfadeleri",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "Geçmiş Zaman İfadeleri" başlığı altındadır.',
    },
    {
      id: "quiz-33-33-1-2",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Geçmiş Zaman İfadeleri" için doğru yaklaşım hangisidir?',
      options: [
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Örnekleri okuyup kısa pratik yapmak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 2,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-33-33-1-3",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"Geçmiş Zaman İfadeleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-33-level",
      subtopicId: "33-1",
      type: "multiple_choice",
      prompt: '"Geçmiş Zaman İfadeleri" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "A2"],
      correctIndex: 3,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Geçmiş Zaman İfadeleri konusunu pekiştiren quiz. Başarılar.",
};
