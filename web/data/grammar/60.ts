import type { TopicContent } from "@/data/grammar/types";

export const topicContent60: TopicContent = {
  topicId: "60",
  level: "A2",
  title: "Katılma & Benzerlik Bildirme",
  titleEng: "Expressing Agreement and Similarity",
  titleEx: "So / Neither",
  intro:
    "Bu bölümde **\\so\\** ve **\\neither\\** ile başkasının cümlesine **aynı şekilde katılmayı** (olumlu ve olumsuz) öğrenirsin.",
  lesson: {
    parts: [
      {
        id: "60-1",
        title: "Katılma & Benzerlik Bildirme",
        titleEn: "Expressing Agreement and Similarity",
        paragraphs: [
          "Olumlu katılma: **\\So + yardımcı + özne\\**: **\\I like jazz. — So do I.\\**",
          "Olumsuz katılma: **\\Neither + yardımcı + özne\\**: **\\I don't drink coffee. — Neither do I.\\**",
          "Yardımcı fiil önceki cümleyle aynı türden olmalı (**\\do\\**, **\\can\\**, **\\will\\**, **\\have\\**).",
          "Arkadaşınla diyalog kur: dört cümle, iki **so**, iki **neither**.",
        ],
        examplesTitle: "So / neither",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\love\\ this song. — \\So do\\ I.",
            tr: "Bu şarkıyı seviyorum. — Ben de.",
            note: "so do I",
          },
          {
            en: "She \\can\\ swim. — \\So can\\ he.",
            tr: "O yüzebilir. — O da.",
            note: "so can he",
          },
          {
            en: "I \\don't\\ eat meat. — \\Neither do\\ I.",
            tr: "Et yemem. — Ben de yemem.",
            note: "neither do I",
          },
          {
            en: "He \\wasn't\\ happy. — \\Neither was\\ she.",
            tr: "Mutlu değildi. — O da değildi.",
            note: "neither was",
          },
        ],
      },
    ],
  },
  exercises: [
    {
      id: "60-ex-60-1-1",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"Katılma ve Benzerlik Bildirme" alt konusu hangi ana konuya aittir?',
      options: [
        "Katılma & Benzerlik Bildirme",
        "Tamamen farklı bir konu",
        "Sadece kelime listesi",
        "Hiçbiri",
      ],
      correctIndex: 0,
      explanation:
        'Bu alt konu "Katılma ve Benzerlik Bildirme" başlığı altındadır.',
    },
    {
      id: "60-ex-60-1-2",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Katılma ve Benzerlik Bildirme" için doğru yaklaşım hangisidir?',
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
      id: "60-tf-60-1-1",
      subtopicId: "60-1",
      type: "true_false",
      prompt:
        '"Katılma ve Benzerlik Bildirme" başlığı "Katılma ve Benzerlik Bildirme" konusunun bir parçasıdır.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        'Bu alt başlık "Katılma ve Benzerlik Bildirme" konusu altında işlenir.',
    },
    {
      id: "60-fb-60-1-1",
      subtopicId: "60-1",
      type: "fill_blank",
      prompt:
        '"Katılma ve Benzerlik Bildirme" konusu _____ seviyesine uygundur.',
      answer: "A2",
      explanation: "Bu konu A2 seviyesindedir.",
    },
    {
      id: "60-match-1",
      subtopicId: "60-1",
      type: "matching",
      prompt: "İngilizce ifadeleri Türkçe karşılıklarıyla eşleştir.",
      pairs: [
        {
          left: "Expressing Agreement and Similarity",
          right: "Katılma & Benzerlik Bildirme",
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
      id: "60-cw-1",
      subtopicId: "60-1",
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
      id: "60-listen-01",
      subtopicId: "60-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce olarak yaz.",
      speakText: "So / Neither",
      answer: "So / Neither",
      acceptedAnswers: ["So / Neither", "so / neither"],
    },
  ],
  quiz: [
    {
      id: "quiz-60-60-1-1",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        '"Katılma ve Benzerlik Bildirme" alt konusu hangi ana konuya aittir?',
      options: [
        "Sadece kelime listesi",
        "Tamamen farklı bir konu",
        "Katılma & Benzerlik Bildirme",
        "Hiçbiri",
      ],
      correctIndex: 2,
      explanation:
        'Bu alt konu "Katılma ve Benzerlik Bildirme" başlığı altındadır.',
    },
    {
      id: "quiz-60-60-1-2",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt:
        'A2 seviyesindeki "Katılma ve Benzerlik Bildirme" için doğru yaklaşım hangisidir?',
      options: [
        "Örnekleri okuyup kısa pratik yapmak",
        "Sadece çeviri yapmadan ezberlemek",
        "Konuyu tamamen atlamak",
        "Hiç alıştırma çözmemek",
      ],
      correctIndex: 0,
      explanation: "Örnek + kısa pratik, kalıcı öğrenmeye yardımcı olur.",
    },
    {
      id: "quiz-60-60-1-3",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt: '"Katılma ve Benzerlik Bildirme" çalışırken hangisi doğrudur?',
      options: [
        "Anlamadığın örneği işaretleyip tekrar etmek",
        "Hiç örnek okumamak",
        "Konuyu tamamen atlamak",
        "Sadece dinleyip bırakmak",
      ],
      correctIndex: 0,
      explanation: "Tekrar ve işaretleme öğrenmeyi güçlendirir.",
    },
    {
      id: "quiz-60-level",
      subtopicId: "60-1",
      type: "multiple_choice",
      prompt: '"Katılma ve Benzerlik Bildirme" konusu hangi seviyeye aittir?',
      options: ["Belirsiz", "Seviye yok", "Yanlış seviye", "A2"],
      correctIndex: 3,
      explanation: "Bu konu A2 seviyesindedir.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "Katılma ve Benzerlik Bildirme konusunu pekiştiren quiz. Başarılar.",
};
