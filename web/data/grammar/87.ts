import type { TopicContent } from "@/data/grammar/types";

export const topicContent87: TopicContent = {
  topicId: "87",
  level: "B1",
  title: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
  titleEng: "Non-Defining Relative Clauses",
  titleEx: "Commas, Who, Which, Non-Defining",
  intro:
    "Bu bölümde **virgüllü**, ismi değiştirmeyen **tanımlayıcı olmayan ilgi cümleciklerini** öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "87-1",
        title: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
        titleEn: "Non-Defining Relative Clauses",
        paragraphs: [
          "Ek bilgi verir; ismi zaten bellidir, virgül zorunludur: **\\My brother, who lives in İzmir, is visiting.\\**",
          "Tanımlayıcı olmayanda **\\that\\** kullanılmaz; **\\who\\** / **\\which\\** tercih edilir.",
          "Tüm cümle ilgi cümleciği olabilir: **\\He passed the exam, which surprised everyone.\\**",
          "Aile üyesi veya şehir hakkında virgüllü ek bilgi içeren bir cümle yaz.",
        ],
        examplesTitle: "Tanımlayıcı olmayan ilgi",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "My sister, \\who is a nurse\\, works nights.",
            tr: "Hemşire olan kız kardeşim gece çalışıyor.",
            note: "virgül + who",
          },
          {
            en: "London, \\which\\ I love, is expensive.",
            tr: "Sevdiğim Londra pahalı.",
            note: "which",
          },
          {
            en: "He failed the test, \\which\\ was a shock.",
            tr: "Sınavı kaldı; bu şoktu.",
            note: "tüm cümle",
          },
          {
            en: "Our teacher, \\who\\ is very patient, helped us.",
            tr: "Çok sabırlı öğretmenimiz bize yardım etti.",
            note: "ek bilgi",
          },
          {
            en: "The Eiffel Tower, \\which\\ is in Paris, is famous.",
            tr: "Paris'teki Eyfel Kulesi ünlüdür.",
            note: "tekil isim",
          },
          {
            en: "She bought a new phone, \\which\\ \\cost\\ a lot.",
            tr: "Pahalıya mal olan yeni bir telefon aldı.",
            note: "which + fiil",
          }
        ],
      },
    ],
  },
  exercises: [
    {
      id: "87-ex-87-1-1",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Tanımlayıcı Olmayan İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tanımlayıcı Olmayan İlgi Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Tanımlayıcı Olmayan İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "87-ex-87-1-2",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Tanımlayıcı Olmayan İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "87-tf-87-1-1",
      subtopicId: "87-1",
      type: "true_false",
      prompt:
        '"Tanımlayıcı Olmayan İlgi Cümlecikleri" başlığı "Tanımlayıcı Olmayan İlgi Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Tanımlayıcı Olmayan İlgi Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "87-fb-87-1-1",
      subtopicId: "87-1",
      type: "fill_blank",
      prompt:
        '"Tanımlayıcı Olmayan İlgi Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "B1",
      explanation: "Bu konu B1 seviyesindedir.",
    },
    {
      id: "87-match-1",
      subtopicId: "87-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Non-Defining Relative Clauses",
          right: "Tanımlayıcı Olmayan İlgi Cümlecikleri",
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
      id: "87-cw-1",
      subtopicId: "87-1",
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
      id: "87-listen-01",
      subtopicId: "87-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Commas",
      answer: "Commas",
      acceptedAnswers: ["Commas", "commas"],
    },
  ],
  quiz: [
    {
      id: "quiz-87-87-1-1",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Tanımlayıcı Olmayan İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Tanımlayıcı Olmayan İlgi Cümlecikleri",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation:
        'Bu alt konu "Tanımlayıcı Olmayan İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-87-87-1-2",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        'B1 seviyesindeki "Tanımlayıcı Olmayan İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-87-87-1-3",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Tanımlayıcı Olmayan İlgi Cümlecikleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-87-level",
      subtopicId: "87-1",
      type: "multiple_choice",
      prompt:
        '"Tanımlayıcı Olmayan İlgi Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["B1", "Seviye yok", "Belirsiz", "Yanlış seviye"],
      correctIndex: 0,
      explanation: "Bu konu B1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Tanımlayıcı Olmayan İlgi Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
