import type { TopicContent } from "@/data/grammar/types";

export const topicContent120: TopicContent = {
  topicId: "120",
  level: "B2",
  title: "Kısaltılmış İlgi Cümlecikleri",
  titleEng: "Reduced Relative Clauses",
  titleEx: "V-ing, V3, Standing, Written",
  intro:
    "Bu bölümde **\\-ing\\** ve **\\V3\\** ile kısaltılmış **ilgi cümleciklerini** (**\\reduced relative clauses\\**) öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "120-1",
        title: "Kısaltılmış İlgi Cümlecikleri",
        titleEn: "Reduced Relative Clauses",
        paragraphs: [
          "Tam ilgi: **\\The man who is standing there…\\** Kısaltma: **\\The man standing there…\\** (= **\\who is\\** atılır)",
          "Pasif: **\\The letter written in French…\\** (= **\\which was written\\**)",
          "**\\Having finished\\** önce tamamlanan eylem: **\\Having finished dinner, we left.\\**",
          "Tam ve kısaltılmış ilgi cümlecik çifti yaz.",
        ],
        examplesTitle: "Kısaltılmış ilgi cümlecikleri",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "The woman \\standing\\ by the door is my aunt.",
            tr: "Kapıda duran kadın teyzem.",
            note: "V-ing (aktif)",
          },
          {
            en: "The documents \\written\\ in 1990 are lost.",
            tr: "1990'da yazılan belgeler kayıp.",
            note: "V3 (pasif)",
          },
          {
            en: "Anyone \\wanting\\ more information should call.",
            tr: "Daha fazla bilgi isteyen aramalı.",
            note: "wanting",
          },
          {
            en: "\\Having signed\\ the contract, they celebrated.",
            tr: "Sözleşmeyi imzaladıktan sonra kutladılar.",
            note: "Having + V3",
          },
          {
            en: "The cake \\made\\ yesterday was delicious.",
            tr: "Dün yapılan kek lezzetliydi.",
            note: "pasif kısaltma",
          },
          {
            en: "Students \\studying\\ abroad need visas.",
            tr: "Yurtdışında okuyan öğrencilerin vizesi gerekir.",
            note: "studying",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "120-ex-120-1-1",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltılmış İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Kısaltılmış İlgi Cümlecikleri",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Kısaltılmış İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "120-ex-120-1-2",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Kısaltılmış İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "120-tf-120-1-1",
      subtopicId: "120-1",
      type: "true_false",
      prompt:
        '"Kısaltılmış İlgi Cümlecikleri" başlığı "Kısaltılmış İlgi Cümlecikleri" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Kısaltılmış İlgi Cümlecikleri" konusu altında işlenir.',
    },
    {
      id: "120-fb-120-1-1",
      subtopicId: "120-1",
      type: "fill_blank",
      prompt:
        '"Kısaltılmış İlgi Cümlecikleri" konusu _____ seviyesine uygundur.',
      answer: "B2",
      explanation: "Bu konu B2 seviyesindedir.",
    },
    {
      id: "120-match-1",
      subtopicId: "120-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Reduced Relative Clauses",
          right: "Kısaltılmış İlgi Cümlecikleri",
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
      id: "120-cw-1",
      subtopicId: "120-1",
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
      id: "120-listen-01",
      subtopicId: "120-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "V-ing",
      answer: "V-ing",
      acceptedAnswers: ["V-ing", "v-ing"],
    },
  ],
  quiz: [
    {
      id: "quiz-120-120-1-1",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        '"Kısaltılmış İlgi Cümlecikleri" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Kısaltılmış İlgi Cümlecikleri",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Kısaltılmış İlgi Cümlecikleri" başlığı altındadır.',
    },
    {
      id: "quiz-120-120-1-2",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt:
        'B2 seviyesindeki "Kısaltılmış İlgi Cümlecikleri" için doğru yaklaşım hangisidir?',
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
      id: "quiz-120-120-1-3",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt: '"Kısaltılmış İlgi Cümlecikleri" çalışırken hangisi doğrudur?',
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
      id: "quiz-120-level",
      subtopicId: "120-1",
      type: "multiple_choice",
      prompt: '"Kısaltılmış İlgi Cümlecikleri" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "B2"],
      correctIndex: 3,
      explanation: "Bu konu B2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Kısaltılmış İlgi Cümlecikleri konusunu pekiştiren quiz. Başarılar.",
};
