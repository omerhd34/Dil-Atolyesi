import type { TopicContent } from "@/data/grammar/types";

export const topicContent131: TopicContent = {
  topicId: "131",
  level: "B2",
  title: "İkame Yapıları",
  titleEng: "Substitution",
  titleEx: "Do So, One / Ones, Such, Substitution",
  intro:
    "Bu bölümde **İkame Yapıları** konusunda **\\Do So\\**, **\\One / Ones\\**, **\\Such\\** ve **\\Substitution\\** yapılarını kullanarak tekrarları ikame sözcüklerle yer değiştirmeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "131-1",
        title: "İkame Yapıları",
        titleEn: "Substitution",
        paragraphs: [
          "**İkame Yapıları** B2 düzeyinde ****\\Do So\\**, **\\One / Ones\\**, **\\Such\\**, **\\Substitution\\**** ile isim ve fiil tekrarını ikame eder.",
          "**\\Do So\\** önceki eylemi yerine koyar; **\\One / Ones\\** tekil/çoğul isimleri ikame eder. **\\Such\\** güçlü vurgu taşır.",
          "**\\Substitution\\** yardımcı fiille kısa yanıt verir: **\\He passed and she did too.\\** Türkçede fiil tekrarı sık olduğu için İngilizce kısalığı özellikle fark et.",
          "Bir olumlu, bir olumsuz cümle kur; ikincide **\\Substitution\\** ile ilkini tekrar etmeden anlat.",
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
            en: "I'll call her, and you should \\do so\\ too.",
            tr: "Onu arayacağım; sen de öyle yapmalısın.",
            note: "do so = önceki fiili yerine koyar",
          },
          {
            en: "I need a pen. Do you have \\one\\?",
            tr: "Kaleme ihtiyacım var. Sende var mı?",
            note: "one = tekil isim yerine",
          },
          {
            en: "These shoes are nicer than the \\ones\\ I bought.",
            tr: "Bu ayakkabılar aldığımlardan daha güzel.",
            note: "ones = çoğul isim yerine",
          },
          {
            en: "I've never seen \\such\\ a beautiful sunset.",
            tr: "Hiç bu kadar güzel bir gün batımı görmedim.",
            note: "such + a + sıfat + isim",
          },
          {
            en: "He didn't pass, but she \\did\\.",
            tr: "O geçemedi ama o (geçti).",
            note: "did = passed yerine",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "131-ex-131-1-1",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt: '"İkame Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "İkame Yapıları",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "İkame Yapıları" başlığı altındadır.',
    },
    {
      id: "131-ex-131-1-2",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İkame Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "131-tf-131-1-1",
      subtopicId: "131-1",
      type: "true_false",
      prompt:
        '"İkame Yapıları" başlığı "İkame Yapıları" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: 'Bu alt başlık "İkame Yapıları" konusu altında işlenir.',
    },
    {
      id: "131-fb-131-1-1",
      subtopicId: "131-1",
      type: "fill_blank",
      prompt: '"İkame Yapıları" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "131-match-1",
      subtopicId: "131-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Substitution",
          right: "İkame Yapıları",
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
      id: "131-cw-1",
      subtopicId: "131-1",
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
      id: "131-listen-01",
      subtopicId: "131-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Do So",
      answer: "Do So",
      acceptedAnswers: ["Do So", "do so"],
    },
  ],
  quiz: [
    {
      id: "quiz-131-131-1-1",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt: '"İkame Yapıları" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Hiçbiri",
        "Sadece kelime listesi",
        "İkame Yapıları",
      ],
      correctIndex: 3,
      explanation: 'Bu alt konu "İkame Yapıları" başlığı altındadır.',
    },
    {
      id: "quiz-131-131-1-2",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "İkame Yapıları" için doğru yaklaşım hangisidir?',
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
      id: "quiz-131-131-1-3",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt: '"İkame Yapıları" çalışırken hangisi doğrudur?',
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
      id: "quiz-131-level",
      subtopicId: "131-1",
      type: "multiple_choice",
      prompt: '"İkame Yapıları" konusu hangi seviyeye aittir?',
      options: ["Seviye yok", "B2", "Yanlış seviye", "Belirsiz"],
      correctIndex: 1,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İkame Yapıları konusunu pekiştiren quiz. Başarılar.",
};
