import type { TopicContent } from "@/data/grammar/types";

export const topicContent151: TopicContent = {
  topicId: "151",
  level: "C1",
  title: "Mandative Subjunctive",
  titleEng: "Mandative Subjunctive",
  titleEx: "Suggest That He Be, Insist That She Go",
  intro:
    "Bu bölümde **Mandative Subjunctive** konusunda **\\Suggest That He Be\\**, **\\Insist That She Go\\** kullanarak subjunctive ile öneri, istek ve resmî ifadeyi öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "151-1",
        title: "Mandative Subjunctive",
        titleEn: "Mandative Subjunctive",
        paragraphs: [
          "**Mandative Subjunctive** ****\\Suggest That He Be\\**, **\\Insist That She Go\\**** resmî istek, öneri ve sabit kalıplarda kullanılır.",
          "**\\Subjunctive\\** özellikle **\\that\\** yan cümlesinde **yalın fiil** ister. **\\Were\\** ve **\\Be\\** hayali durumlarda görülür.",
          "**\\Suggest That He Be\\** / **\\Insist That She Go\\** mandative örnekleridir. **\\Fixed Subjunctive\\** deyimsel kalıplarda kalır.",
          "Toplantı notu yaz: bir **\\Suggest That He Be\\** önerisi ve bir **\\were\\** hayali cümle ekle.",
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
            en: "I \\suggest that he be\\ included in the meeting.",
            tr: "Toplantıya dahil edilmesini öneririm.",
            note: "Suggest That He Be",
          },
          {
            en: "\\Suggest That He Be\\ — They suggested that he be transferred to the Madrid office.",
            tr: "Madrid ofisine atanmasını önerdiler.",
            note: "Suggest That He Be",
          },
          {
            en: "\\Insist That She Go\\ — The doctor insisted that she go home and rest.",
            tr: "Doktor eve gidip dinlenmesi konusunda ısrar etti.",
            note: "Insist That She Go",
          },
          {
            en: "We \\insist that she go\\ with a colleague.",
            tr: "Bir meslektaşıyla gitmesinde ısrar ediyoruz.",
            note: "Insist That She Go",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "151-ex-151-1-1",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt: '"Mandative Subjunctive" alt konusu hangi ana konuya aittir?',
      options: [
        "Mandative Subjunctive",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation: 'Bu alt konu "Mandative Subjunctive" başlığı altındadır.',
    },
    {
      id: "151-ex-151-1-2",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "Mandative Subjunctive" için doğru yaklaşım hangisidir?',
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
      id: "151-tf-151-1-1",
      subtopicId: "151-1",
      type: "true_false",
      prompt:
        '"Mandative Subjunctive" başlığı "Mandative Subjunctive" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Mandative Subjunctive" konusu altında işlenir.',
    },
    {
      id: "151-fb-151-1-1",
      subtopicId: "151-1",
      type: "fill_blank",
      prompt: '"Mandative Subjunctive" konusu _____ seviyesine uygundur.',
      answer: "C1",
      explanation: "Bu konu C1 seviyesindedir.",
    },
    {
      id: "151-match-1",
      subtopicId: "151-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Mandative Subjunctive",
          right: "Mandative Subjunctive",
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
      id: "151-cw-1",
      subtopicId: "151-1",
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
      id: "151-listen-01",
      subtopicId: "151-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "Suggest That He Be",
      answer: "Suggest That He Be",
      acceptedAnswers: ["Suggest That He Be", "suggest that he be"],
    },
  ],
  quiz: [
    {
      id: "quiz-151-151-1-1",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt: '"Mandative Subjunctive" alt konusu hangi ana konuya aittir?',
      options: [
        "Tamamen farklı bir konu",
        "Mandative Subjunctive",
        "Hiçbiri",
        "Sadece kelime listesi",
      ],
      correctIndex: 1,
      explanation: 'Bu alt konu "Mandative Subjunctive" başlığı altındadır.',
    },
    {
      id: "quiz-151-151-1-2",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt:
        'C1 seviyesindeki "Mandative Subjunctive" için doğru yaklaşım hangisidir?',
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
      id: "quiz-151-151-1-3",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt: '"Mandative Subjunctive" çalışırken hangisi doğrudur?',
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
      id: "quiz-151-level",
      subtopicId: "151-1",
      type: "multiple_choice",
      prompt: '"Mandative Subjunctive" konusu hangi seviyeye aittir?',
      options: ["Yanlış seviye", "Seviye yok", "Belirsiz", "C1"],
      correctIndex: 3,
      explanation: "Bu konu C1 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Mandative Subjunctive konusunu pekiştiren quiz. Başarılar.",
};
