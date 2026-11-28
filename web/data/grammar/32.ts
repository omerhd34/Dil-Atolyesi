import type { TopicContent } from "@/data/grammar/types";

export const topicContent32: TopicContent = {
  topicId: "32",
  level: "A2",
  title: "Düzenli & Düzensiz Fiiller",
  titleEng: "Regular and Irregular Verbs",
  titleEx: "Regular Verbs, Irregular Verbs, -ed, V2",
  intro:
    "Bu bölümde **Past Simple** için **V2** (geçmiş biçim) oluşturmayı öğrenirsin: düzenli fiillerde **\\-ed\\**, düzensiz fiillerde değişen kök ve yaygın **V1 → V2** çiftleri.",
  lesson: {
    parts: [
      {
        id: "32-1",
        title: "Düzenli & Düzensiz Fiiller",
        titleEn: "Regular and Irregular Verbs",
        paragraphs: [
          "**Düzenli fiiller** geçmişte çoğunlukla **\\-ed\\** alır: **\\work → worked\\**, **\\play → played\\**. Yazımda sessiz **\\-e\\** ile bitenlere yalnızca **\\-d\\** eklenir (**\\live → lived\\**). **\\-y\\** sonrası **\\-ied\\** olabilir (**\\study → studied\\**).",
          "**Düzensiz fiillerde** kök değişir; kural ezberlenmez, liste çalışılır. **\\go → went\\**, **\\see → saw\\**, **\\buy → bought\\** gibi çiftler günlük metinlerde sık geçer.",
          "Olumlu cümlede asıl fiil **V2** olur; **\\did\\** gelince fiil tekrar **V1**e döner (**\\I didn't go.\\**). Bu yüzden **V2** biçimini tek başına iyi tanımak gerekir.",
          "Beş fiil seç: üçü düzenli (**\\-ed\\**), ikisi düzensiz; her biri için **V1 → V2** satırı yaz ve kısa bir Türkçe anlam ekle.",
        ],
        examplesTitle: "V1 → V2",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "V1",
          tr: "V2",
        },
        examples: [
          {
            en: "walk",
            tr: "walked",
            note: "düzenli (-ed)",
            note2: "Yürüdü",
            note3: "Yürümek",
          },
          {
            en: "watch",
            tr: "watched",
            note: "düzenli (-ed)",
            note2: "İzledi",
            note3: "İzlemek",
          },
          {
            en: "study",
            tr: "studied",
            note: "düzenli (-ied)",
            note2: "Çalıştı",
            note3: "Çalışmak",
          },
          {
            en: "go",
            tr: "went",
            note: "düzensiz",
            note2: "Gitti",
            note3: "Gitmek",
          },
          {
            en: "eat",
            tr: "ate",
            note: "düzensiz",
            note2: "Yedi",
            note3: "Yemek",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "32-ex-32-1-1",
      subtopicId: "32-1",
      type: "multiple_choice",
      prompt:
        '"Düzenli ve Düzensiz Fiiller" alt konusu hangi ana konuya aittir?',
      options: [
        "Düzenli & Düzensiz Fiiller",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Düzenli ve Düzensiz Fiiller" başlığı altındadır.',
    },
    {
      id: "32-ex-32-1-2",
      subtopicId: "32-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Düzenli ve Düzensiz Fiiller" için doğru yaklaşım hangisidir?',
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
      id: "32-tf-32-1-1",
      subtopicId: "32-1",
      type: "true_false",
      prompt:
        '"Düzenli ve Düzensiz Fiiller" başlığı "Düzenli ve Düzensiz Fiiller" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Düzenli ve Düzensiz Fiiller" konusu altında işlenir.',
    },
    {
      id: "32-fb-32-1-1",
      subtopicId: "32-1",
      type: "fill_blank",
      prompt: '"Düzenli ve Düzensiz Fiiller" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "32-match-1",
      subtopicId: "32-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Regular and Irregular Verbs",
          right: "Düzenli & Düzensiz Fiiller",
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
      id: "32-cw-1",
      subtopicId: "32-1",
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
      id: "32-listen-01",
      subtopicId: "32-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Regular Verbs",
      answer: "Regular Verbs",
      acceptedAnswers: ["Regular Verbs", "regular verbs"],
    },
  ],
  quiz: [
    {
      id: "quiz-32-32-1-1",
      subtopicId: "32-1",
      type: "multiple_choice",
      prompt:
        '"Düzenli ve Düzensiz Fiiller" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Düzenli & Düzensiz Fiiller",
        "Sadece kelime listesi",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Düzenli ve Düzensiz Fiiller" başlığı altındadır.',
    },
    {
      id: "quiz-32-32-1-2",
      subtopicId: "32-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Düzenli ve Düzensiz Fiiller" için doğru yaklaşım hangisidir?',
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
      id: "quiz-32-32-1-3",
      subtopicId: "32-1",
      type: "multiple_choice",
      prompt: '"Düzenli ve Düzensiz Fiiller" çalışırken hangisi doğrudur?',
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
      id: "quiz-32-level",
      subtopicId: "32-1",
      type: "multiple_choice",
      prompt: '"Düzenli ve Düzensiz Fiiller" konusu hangi seviyeye aittir?',
      options: ["A2", "Belirsiz", "Yanlış seviye", "Seviye yok"],
      correctIndex: 0,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Düzenli ve Düzensiz Fiiller konusunu pekiştiren quiz. Başarılar.",
};
