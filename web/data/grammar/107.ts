import type { TopicContent } from "@/data/grammar/types";

export const topicContent107: TopicContent = {
  topicId: "107",
  level: "B2",
  title: "İleri Koşul Yapıları",
  titleEng: "Advanced Conditional Structures",
  titleEx: "Unless, Provided That, Supposing, Otherwise",
  intro:
    "Bu bölümde **\\unless\\**, **\\provided that\\**, **\\supposing\\**, **\\otherwise\\** ile ileri düzey koşul anlatımını öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "107-1",
        title: "İleri Koşul Yapıları",
        titleEn: "Advanced Conditional Structures",
        paragraphs: [
          "**\\Supposing (that)\\** «diyelim ki»: **\\Supposing you won, what would you do?\\**",
          "**\\Otherwise\\** «aksi hâlde»: **\\Hurry, otherwise you'll be late.\\**",
          "**\\Provided that\\** şartı netleştirir; resmi sözleşme dilinde yaygındır.",
          "Aynı uyarıyı **\\unless\\** ve **\\otherwise\\** ile iki biçimde yaz.",
        ],
        examplesTitle: "İleri koşul yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Supposing\\ you \\lost\\ your passport, what \\would you do\\?",
            tr: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
            note: "supposing",
          },
          {
            en: "Leave now, \\otherwise\\ you \\will miss\\ the train.",
            tr: "Hemen çık, yoksa treni kaçırırsın.",
            note: "otherwise",
          },
          {
            en: "I'll sign \\provided that\\ the terms \\are\\ fair.",
            tr: "Şartlar adilse imzalarım.",
            note: "provided that",
          },
          {
            en: "You \\can't enter\\ \\unless\\ you \\have\\ a ticket.",
            tr: "Biletin yoksa giremezsin.",
            note: "unless",
          },
          {
            en: "\\Suppose\\ it \\rains\\ — \\shall we cancel\\?",
            tr: "Yağmur yağarsa iptal edelim mi?",
            note: "suppose",
          },
          {
            en: "Save your work; \\otherwise\\ you \\might lose\\ it.",
            tr: "İşini kaydet; yoksa kaybedebilirsin.",
            note: "otherwise + might",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "107-mc-1",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Diyelim ki pasaportunu kaybettin, ne yapardın?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Leave now, otherwise you will miss the train.",
        "I'll sign provided that the terms are fair.",
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "107-mc-2",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Hemen çık, yoksa treni kaçırırsın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Leave now, otherwise you will miss the train.",
        "Supposing you lost your passport, what would you do?",
        "I'll sign provided that the terms are fair.",
        "You can't enter unless you have a ticket.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-mc-3",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Şartlar adilse imzalarım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Leave now, otherwise you will miss the train.",
        "I'll sign provided that the terms are fair.",
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: I'll sign provided that the terms are fair..",
    },
    {
      id: "107-mc-4",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Biletin yoksa giremezsin." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Leave now, otherwise you will miss the train.",
        "Supposing you lost your passport, what would you do?",
        "I'll sign provided that the terms are fair.",
        "You can't enter unless you have a ticket.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: You can't enter unless you have a ticket..",
    },
    {
      id: "107-mc-5",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağarsa iptal edelim mi?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Supposing you lost your passport, what would you do?",
        "Suppose it rains — shall we cancel?",
        "Leave now, otherwise you will miss the train.",
        "I'll sign provided that the terms are fair.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-mc-6",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"İşini kaydet; yoksa kaybedebilirsin." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Save your work; otherwise you might lose it.",
        "Supposing you lost your passport, what would you do?",
        "I'll sign provided that the terms are fair.",
        "Leave now, otherwise you will miss the train.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Save your work; otherwise you might lose it..",
    },
    {
      id: "107-mc-7",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Supposing you lost your passport, what would you do?" ne demektir?',
      options: [
        "Şartlar adilse imzalarım.",
        "Biletin yoksa giremezsin.",
        "Hemen çık, yoksa treni kaçırırsın.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
    {
      id: "107-mc-8",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Leave now, otherwise you will miss the train." ne demektir?',
      options: [
        "Şartlar adilse imzalarım.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Biletin yoksa giremezsin.",
        "Hemen çık, yoksa treni kaçırırsın.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Hemen çık, yoksa treni kaçırırsın..",
    },
    {
      id: "107-mc-9",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"I\'ll sign provided that the terms are fair." ne demektir?',
      options: [
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Şartlar adilse imzalarım.",
        "Biletin yoksa giremezsin.",
        "Hemen çık, yoksa treni kaçırırsın.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Şartlar adilse imzalarım..",
    },
    {
      id: "107-mc-10",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"You can\'t enter unless you have a ticket." ne demektir?',
      options: [
        "Biletin yoksa giremezsin.",
        "Hemen çık, yoksa treni kaçırırsın.",
        "Şartlar adilse imzalarım.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Biletin yoksa giremezsin..",
    },
    {
      id: "107-mc-11",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Suppose it rains — shall we cancel?" ne demektir?',
      options: [
        "Yağmur yağarsa iptal edelim mi?",
        "Şartlar adilse imzalarım.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Hemen çık, yoksa treni kaçırırsın.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Yağmur yağarsa iptal edelim mi?.",
    },
    {
      id: "107-mc-12",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Save your work; otherwise you might lose it." ne demektir?',
      options: [
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "İşini kaydet; yoksa kaybedebilirsin.",
        "Hemen çık, yoksa treni kaçırırsın.",
        "Şartlar adilse imzalarım.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: İşini kaydet; yoksa kaybedebilirsin..",
    },
    {
      id: "107-mc-13",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Diyelim ki pasaportunu kaybettin, ne yapardın?" için doğru İngilizce hangisi?',
      options: [
        "I'll sign provided that the terms are fair.",
        "Leave now, otherwise you will miss the train.",
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "107-mc-14",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Hemen çık, yoksa treni kaçırırsın." için doğru İngilizce hangisi?',
      options: [
        "Supposing you lost your passport, what would you do?",
        "I'll sign provided that the terms are fair.",
        "You can't enter unless you have a ticket.",
        "Leave now, otherwise you will miss the train.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-mc-15",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Şartlar adilse imzalarım." için doğru İngilizce hangisi?',
      options: [
        "I'll sign provided that the terms are fair.",
        "Leave now, otherwise you will miss the train.",
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: I'll sign provided that the terms are fair..",
    },
    {
      id: "107-mc-16",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Biletin yoksa giremezsin." için doğru İngilizce hangisi?',
      options: [
        "Supposing you lost your passport, what would you do?",
        "You can't enter unless you have a ticket.",
        "I'll sign provided that the terms are fair.",
        "Leave now, otherwise you will miss the train.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: You can't enter unless you have a ticket..",
    },
    {
      id: "107-mc-17",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Yağmur yağarsa iptal edelim mi?" için doğru İngilizce hangisi?',
      options: [
        "Suppose it rains — shall we cancel?",
        "Supposing you lost your passport, what would you do?",
        "Leave now, otherwise you will miss the train.",
        "I'll sign provided that the terms are fair.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-mc-18",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"İşini kaydet; yoksa kaybedebilirsin." için doğru İngilizce hangisi?',
      options: [
        "Supposing you lost your passport, what would you do?",
        "Leave now, otherwise you will miss the train.",
        "I'll sign provided that the terms are fair.",
        "Save your work; otherwise you might lose it.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Save your work; otherwise you might lose it..",
    },
    {
      id: "107-mc-19",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Supposing you lost your passport, what would you do?" için Türkçesi hangisidir?',
      options: [
        "Biletin yoksa giremezsin.",
        "Şartlar adilse imzalarım.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Hemen çık, yoksa treni kaçırırsın.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
    {
      id: "107-mc-20",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Leave now, otherwise you will miss the train." için Türkçesi hangisidir?',
      options: [
        "Hemen çık, yoksa treni kaçırırsın.",
        "Şartlar adilse imzalarım.",
        "Biletin yoksa giremezsin.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Hemen çık, yoksa treni kaçırırsın..",
    },
    {
      id: "107-mc-21",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"I\'ll sign provided that the terms are fair." için Türkçesi hangisidir?',
      options: [
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Hemen çık, yoksa treni kaçırırsın.",
        "Şartlar adilse imzalarım.",
        "Biletin yoksa giremezsin.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Şartlar adilse imzalarım..",
    },
    {
      id: "107-mc-22",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"You can\'t enter unless you have a ticket." için Türkçesi hangisidir?',
      options: [
        "Biletin yoksa giremezsin.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Şartlar adilse imzalarım.",
        "Hemen çık, yoksa treni kaçırırsın.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Biletin yoksa giremezsin..",
    },
    {
      id: "107-mc-23",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Suppose it rains — shall we cancel?" için Türkçesi hangisidir?',
      options: [
        "Hemen çık, yoksa treni kaçırırsın.",
        "Yağmur yağarsa iptal edelim mi?",
        "Şartlar adilse imzalarım.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Yağmur yağarsa iptal edelim mi?.",
    },
    {
      id: "107-mc-24",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Save your work; otherwise you might lose it." için Türkçesi hangisidir?',
      options: [
        "Hemen çık, yoksa treni kaçırırsın.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Şartlar adilse imzalarım.",
        "İşini kaydet; yoksa kaybedebilirsin.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: İşini kaydet; yoksa kaybedebilirsin..",
    },
    {
      id: "107-mc-25",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Diyelim ki pasaportunu kaybettin, ne yapardın?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Leave now, otherwise you will miss the train.",
        "Supposing you lost your passport, what would you do?",
        "You can't enter unless you have a ticket.",
        "I'll sign provided that the terms are fair.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Supposing you lost your passport, what would you do?.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "107-fb-1",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ (that)",
      answer: "Supposing",
      acceptedAnswers: ["Supposing", "SUPPOSING"],
      explanation: "Tam cümle: Supposing (that).",
    },
    {
      id: "107-fb-2",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Leave now, _____ you will miss the train.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-fb-3",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ that",
      answer: "Provided",
      acceptedAnswers: ["Provided", "PROVIDED"],
      explanation: "Tam cümle: Provided that.",
    },
    {
      id: "107-fb-4",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You can't enter unless you have a _____.",
      answer: "ticket",
      acceptedAnswers: ["ticket", "TICKET"],
      explanation: "Tam cümle: You can't enter unless you have a ticket..",
    },
    {
      id: "107-fb-5",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ it rains — shall we cancel?",
      answer: "Suppose",
      acceptedAnswers: ["Suppose"],
      explanation: "Tam cümle: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-fb-6",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Save your work; _____ you might lose it.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Save your work; otherwise you might lose it..",
    },
    {
      id: "107-fb-7",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ (that)",
      answer: "Supposing",
      acceptedAnswers: ["Supposing", "SUPPOSING"],
      explanation: "Tam cümle: Supposing (that).",
    },
    {
      id: "107-fb-8",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Leave now, _____ you will miss the train.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-fb-9",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ that",
      answer: "Provided",
      acceptedAnswers: ["Provided", "PROVIDED"],
      explanation: "Tam cümle: Provided that.",
    },
    {
      id: "107-fb-10",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You can't _____ unless you have a ticket.",
      answer: "enter",
      acceptedAnswers: ["enter"],
      explanation: "Tam cümle: You can't enter unless you have a ticket..",
    },
    {
      id: "107-fb-11",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ it rains — shall we cancel?",
      answer: "Suppose",
      acceptedAnswers: ["Suppose"],
      explanation: "Tam cümle: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-fb-12",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Save your work; _____ you might lose it.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Save your work; otherwise you might lose it..",
    },
    {
      id: "107-fb-13",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ (that)",
      answer: "Supposing",
      acceptedAnswers: ["Supposing", "SUPPOSING"],
      explanation: "Tam cümle: Supposing (that).",
    },
    {
      id: "107-fb-14",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Leave now, _____ you will miss the train.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-fb-15",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ that",
      answer: "Provided",
      acceptedAnswers: ["Provided", "PROVIDED"],
      explanation: "Tam cümle: Provided that.",
    },
    {
      id: "107-fb-16",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You can't enter unless you have a _____.",
      answer: "ticket",
      acceptedAnswers: ["ticket", "TICKET"],
      explanation: "Tam cümle: You can't enter unless you have a ticket..",
    },
    {
      id: "107-fb-17",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ it rains — shall we cancel?",
      answer: "Suppose",
      acceptedAnswers: ["Suppose"],
      explanation: "Tam cümle: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-fb-18",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Save your work; _____ you might lose it.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Save your work; otherwise you might lose it..",
    },
    {
      id: "107-fb-19",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ (that)",
      answer: "Supposing",
      acceptedAnswers: ["Supposing", "SUPPOSING"],
      explanation: "Tam cümle: Supposing (that).",
    },
    {
      id: "107-fb-20",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Leave now, _____ you will miss the train.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-fb-21",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ that",
      answer: "Provided",
      acceptedAnswers: ["Provided", "PROVIDED"],
      explanation: "Tam cümle: Provided that.",
    },
    {
      id: "107-fb-22",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You can't _____ unless you have a ticket.",
      answer: "enter",
      acceptedAnswers: ["enter"],
      explanation: "Tam cümle: You can't enter unless you have a ticket..",
    },
    {
      id: "107-fb-23",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ it rains — shall we cancel?",
      answer: "Suppose",
      acceptedAnswers: ["Suppose"],
      explanation: "Tam cümle: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-fb-24",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Save your work; _____ you might lose it.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Save your work; otherwise you might lose it..",
    },
    {
      id: "107-fb-25",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ (that)",
      answer: "Supposing",
      acceptedAnswers: ["Supposing", "SUPPOSING"],
      explanation: "Tam cümle: Supposing (that).",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "107-tf-1",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
    {
      id: "107-tf-2",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will miss the train." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hemen çık, yoksa treni kaçırırsın.".',
    },
    {
      id: "107-tf-3",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms are fair." ifadesinin Türkçesi "Şartlar adilse imzalarım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Şartlar adilse imzalarım..",
    },
    {
      id: "107-tf-4",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t enter unless you have a ticket." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Biletin yoksa giremezsin.".',
    },
    {
      id: "107-tf-5",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancel?" ifadesinin Türkçesi "Yağmur yağarsa iptal edelim mi?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yağmur yağarsa iptal edelim mi?.",
    },
    {
      id: "107-tf-6",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might lose it." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İşini kaydet; yoksa kaybedebilirsin.".',
    },
    {
      id: "107-tf-7",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
    {
      id: "107-tf-8",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will miss the train." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hemen çık, yoksa treni kaçırırsın.".',
    },
    {
      id: "107-tf-9",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms are fair." ifadesinin Türkçesi "Şartlar adilse imzalarım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Şartlar adilse imzalarım..",
    },
    {
      id: "107-tf-10",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t enter unless you have a ticket." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Biletin yoksa giremezsin.".',
    },
    {
      id: "107-tf-11",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancel?" ifadesinin Türkçesi "Yağmur yağarsa iptal edelim mi?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yağmur yağarsa iptal edelim mi?.",
    },
    {
      id: "107-tf-12",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might lose it." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İşini kaydet; yoksa kaybedebilirsin.".',
    },
    {
      id: "107-tf-13",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
    {
      id: "107-tf-14",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will miss the train." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hemen çık, yoksa treni kaçırırsın.".',
    },
    {
      id: "107-tf-15",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms are fair." ifadesinin Türkçesi "Şartlar adilse imzalarım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Şartlar adilse imzalarım..",
    },
    {
      id: "107-tf-16",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t enter unless you have a ticket." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Biletin yoksa giremezsin.".',
    },
    {
      id: "107-tf-17",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancel?" ifadesinin Türkçesi "Yağmur yağarsa iptal edelim mi?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yağmur yağarsa iptal edelim mi?.",
    },
    {
      id: "107-tf-18",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might lose it." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İşini kaydet; yoksa kaybedebilirsin.".',
    },
    {
      id: "107-tf-19",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
    {
      id: "107-tf-20",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will miss the train." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Hemen çık, yoksa treni kaçırırsın.".',
    },
    {
      id: "107-tf-21",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms are fair." ifadesinin Türkçesi "Şartlar adilse imzalarım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Şartlar adilse imzalarım..",
    },
    {
      id: "107-tf-22",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t enter unless you have a ticket." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Biletin yoksa giremezsin.".',
    },
    {
      id: "107-tf-23",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancel?" ifadesinin Türkçesi "Yağmur yağarsa iptal edelim mi?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yağmur yağarsa iptal edelim mi?.",
    },
    {
      id: "107-tf-24",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might lose it." ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İşini kaydet; yoksa kaybedebilirsin.".',
    },
    {
      id: "107-tf-25",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Diyelim ki pasaportunu kaybettin, ne yapardın?.",
    },
  ],
  exercisesMatching: [
    {
      id: "107-match-1",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "otherwise",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "can't enter",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-2",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
      ],
    },
    {
      id: "107-match-3",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "can't enter",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "otherwise",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
    {
      id: "107-match-4",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Supposing",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
      ],
    },
    {
      id: "107-match-5",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "otherwise",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
    {
      id: "107-match-6",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Supposing",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
    {
      id: "107-match-7",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "otherwise",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "can't enter",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-8",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
      ],
    },
    {
      id: "107-match-9",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "can't enter",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "otherwise",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
    {
      id: "107-match-10",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Supposing",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
      ],
    },
    {
      id: "107-match-11",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "otherwise",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
    {
      id: "107-match-12",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Supposing",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
    {
      id: "107-match-13",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "otherwise",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "can't enter",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-14",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "provided that",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
      ],
    },
    {
      id: "107-match-15",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "can't enter",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "otherwise",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "107-cw-1",
      subtopicId: "107-1",
      type: "crossword",
      rows: 15,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Diyelim ki pasaportunu kaybettin, ne yapardın?" karşılığındaki kelime',
          answer: "SUPPOSING",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Diyelim ki pasaportunu kaybettin, ne yapardın?" karşılığındaki kelime',
          answer: "LOST",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Diyelim ki pasaportunu kaybettin, ne yapardın?" karşılığındaki kelime',
          answer: "PASSPORT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Diyelim ki pasaportunu kaybettin, ne yapardın?" karşılığındaki kelime',
          answer: "WOULD",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Diyelim ki pasaportunu kaybettin, ne yapardın?" karşılığındaki kelime',
          answer: "DO",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Hemen çık, yoksa treni kaçırırsın." karşılığındaki kelime',
          answer: "LEAVE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Hemen çık, yoksa treni kaçırırsın." karşılığındaki kelime',
          answer: "NOW",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Hemen çık, yoksa treni kaçırırsın." karşılığındaki kelime',
          answer: "OTHERWISE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Hemen çık, yoksa treni kaçırırsın." karşılığındaki kelime',
          answer: "MISS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Hemen çık, yoksa treni kaçırırsın." karşılığındaki kelime',
          answer: "TRAIN",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Şartlar adilse imzalarım." karşılığındaki kelime',
          answer: "ILL",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Şartlar adilse imzalarım." karşılığındaki kelime',
          answer: "SIGN",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Şartlar adilse imzalarım." karşılığındaki kelime',
          answer: "PROVIDED",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Şartlar adilse imzalarım." karşılığındaki kelime',
          answer: "TERMS",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Şartlar adilse imzalarım." karşılığındaki kelime',
          answer: "FAIR",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "107-listen-1",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        "Duyulan ifade: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "107-listen-2",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Leave now, otherwise you will miss the train.",
      answer: "Leave now, otherwise you will miss the train.",
      acceptedAnswers: [
        "Leave now, otherwise you will miss the train.",
        "Leave now, otherwise you will miss the train",
      ],
      explanation:
        "Duyulan ifade: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-listen-3",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "provided that",
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation: "Duyulan ifade: provided that.",
    },
    {
      id: "107-listen-4",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You can't enter unless you have a ticket.",
      answer: "You can't enter unless you have a ticket.",
      acceptedAnswers: [
        "You can't enter unless you have a ticket.",
        "You can't enter unless you have a ticket",
      ],
      explanation: "Duyulan ifade: You can't enter unless you have a ticket..",
    },
    {
      id: "107-listen-5",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Suppose it rains — shall we cancel?",
      answer: "Suppose it rains — shall we cancel?",
      acceptedAnswers: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rains — shall we cancel",
      ],
      explanation: "Duyulan ifade: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-listen-6",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "otherwise",
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation: "Duyulan ifade: otherwise.",
    },
    {
      id: "107-listen-7",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        "Duyulan ifade: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "107-listen-8",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Leave now, otherwise you will miss the train.",
      answer: "Leave now, otherwise you will miss the train.",
      acceptedAnswers: [
        "Leave now, otherwise you will miss the train.",
        "Leave now, otherwise you will miss the train",
      ],
      explanation:
        "Duyulan ifade: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-listen-9",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "provided that",
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation: "Duyulan ifade: provided that.",
    },
    {
      id: "107-listen-10",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You can't enter unless you have a ticket.",
      answer: "You can't enter unless you have a ticket.",
      acceptedAnswers: [
        "You can't enter unless you have a ticket.",
        "You can't enter unless you have a ticket",
      ],
      explanation: "Duyulan ifade: You can't enter unless you have a ticket..",
    },
    {
      id: "107-listen-11",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Suppose it rains — shall we cancel?",
      answer: "Suppose it rains — shall we cancel?",
      acceptedAnswers: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rains — shall we cancel",
      ],
      explanation: "Duyulan ifade: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-listen-12",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "otherwise",
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation: "Duyulan ifade: otherwise.",
    },
    {
      id: "107-listen-13",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        "Duyulan ifade: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "107-listen-14",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Leave now, otherwise you will miss the train.",
      answer: "Leave now, otherwise you will miss the train.",
      acceptedAnswers: [
        "Leave now, otherwise you will miss the train.",
        "Leave now, otherwise you will miss the train",
      ],
      explanation:
        "Duyulan ifade: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-listen-15",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "provided that",
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation: "Duyulan ifade: provided that.",
    },
    {
      id: "107-listen-16",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You can't enter unless you have a ticket.",
      answer: "You can't enter unless you have a ticket.",
      acceptedAnswers: [
        "You can't enter unless you have a ticket.",
        "You can't enter unless you have a ticket",
      ],
      explanation: "Duyulan ifade: You can't enter unless you have a ticket..",
    },
    {
      id: "107-listen-17",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Suppose it rains — shall we cancel?",
      answer: "Suppose it rains — shall we cancel?",
      acceptedAnswers: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rains — shall we cancel",
      ],
      explanation: "Duyulan ifade: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-listen-18",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "otherwise",
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation: "Duyulan ifade: otherwise.",
    },
    {
      id: "107-listen-19",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        "Duyulan ifade: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "107-listen-20",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Leave now, otherwise you will miss the train.",
      answer: "Leave now, otherwise you will miss the train.",
      acceptedAnswers: [
        "Leave now, otherwise you will miss the train.",
        "Leave now, otherwise you will miss the train",
      ],
      explanation:
        "Duyulan ifade: Leave now, otherwise you will miss the train..",
    },
    {
      id: "107-listen-21",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "provided that",
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation: "Duyulan ifade: provided that.",
    },
    {
      id: "107-listen-22",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You can't enter unless you have a ticket.",
      answer: "You can't enter unless you have a ticket.",
      acceptedAnswers: [
        "You can't enter unless you have a ticket.",
        "You can't enter unless you have a ticket",
      ],
      explanation: "Duyulan ifade: You can't enter unless you have a ticket..",
    },
    {
      id: "107-listen-23",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Suppose it rains — shall we cancel?",
      answer: "Suppose it rains — shall we cancel?",
      acceptedAnswers: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rains — shall we cancel",
      ],
      explanation: "Duyulan ifade: Suppose it rains — shall we cancel?.",
    },
    {
      id: "107-listen-24",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "otherwise",
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation: "Duyulan ifade: otherwise.",
    },
    {
      id: "107-listen-25",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        "Duyulan ifade: Supposing you lost your passport, what would you do?.",
    },
  ],
  quiz: [
    {
      id: "quiz-107-mc-1",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Biletin yoksa giremezsin." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
        "Save your work; otherwise you might lose it.",
        "Suppose it rains — shall we cancel?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: You can't enter unless you have a ticket..",
    },
    {
      id: "quiz-107-mc-2",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağarsa iptal edelim mi?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
        "Save your work; otherwise you might lose it.",
        "Suppose it rains — shall we cancel?",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Suppose it rains — shall we cancel?.",
    },
    {
      id: "quiz-107-mc-3",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"İşini kaydet; yoksa kaybedebilirsin." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Save your work; otherwise you might lose it.",
        "Suppose it rains — shall we cancel?",
        "You can't enter unless you have a ticket.",
        "Supposing you lost your passport, what would you do?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Save your work; otherwise you might lose it..",
    },
    {
      id: "quiz-107-mc-4",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Diyelim ki pasaportunu kaybettin, ne yapardın?" ifadesinin İngilizcesi hangisidir?',
      options: [
        "You can't enter unless you have a ticket.",
        "Save your work; otherwise you might lose it.",
        "Supposing you lost your passport, what would you do?",
        "Suppose it rains — shall we cancel?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "quiz-107-mc-5",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Hemen çık, yoksa treni kaçırırsın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "You can't enter unless you have a ticket.",
        "Save your work; otherwise you might lose it.",
        "Suppose it rains — shall we cancel?",
        "Leave now, otherwise you will miss the train.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Leave now, otherwise you will miss the train..",
    },
    {
      id: "quiz-107-mc-6",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"Şartlar adilse imzalarım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I'll sign provided that the terms are fair.",
        "Suppose it rains — shall we cancel?",
        "You can't enter unless you have a ticket.",
        "Save your work; otherwise you might lose it.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: I'll sign provided that the terms are fair..",
    },
    {
      id: "quiz-107-mc-7",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt: '"You can\'t enter unless you have a ticket." ne demektir?',
      options: [
        "Biletin yoksa giremezsin.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Yağmur yağarsa iptal edelim mi?",
        "İşini kaydet; yoksa kaybedebilirsin.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Biletin yoksa giremezsin..",
    },
    {
      id: "quiz-107-fb-1",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: You _____ enter unless you have a ticket.",
      answer: "can't",
      acceptedAnswers: ["can't"],
      explanation: "Tam cümle: You can't enter unless you have a ticket..",
    },
    {
      id: "quiz-107-fb-2",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ it rains — shall we cancel?",
      answer: "Suppose",
      acceptedAnswers: ["Suppose"],
      explanation: "Tam cümle: Suppose it rains — shall we cancel?.",
    },
    {
      id: "quiz-107-fb-3",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Save your work; _____ you might lose it.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Save your work; otherwise you might lose it..",
    },
    {
      id: "quiz-107-fb-4",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ (that)",
      answer: "Supposing",
      acceptedAnswers: ["Supposing", "SUPPOSING"],
      explanation: "Tam cümle: Supposing (that).",
    },
    {
      id: "quiz-107-fb-5",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Leave now, _____ you will miss the train.",
      answer: "otherwise",
      acceptedAnswers: ["otherwise", "OTHERWISE"],
      explanation: "Tam cümle: Leave now, otherwise you will miss the train..",
    },
    {
      id: "quiz-107-fb-6",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ sign provided that the terms are fair.",
      answer: "I'll",
      acceptedAnswers: ["I'll", "i'll"],
      explanation: "Tam cümle: I'll sign provided that the terms are fair..",
    },
    {
      id: "quiz-107-tf-1",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t enter unless you have a ticket." ifadesinin Türkçesi "Biletin yoksa giremezsin.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Biletin yoksa giremezsin..",
    },
    {
      id: "quiz-107-tf-2",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancel?" ifadesinin Türkçesi "Biletin yoksa giremezsin.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yağmur yağarsa iptal edelim mi?".',
    },
    {
      id: "quiz-107-tf-3",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might lose it." ifadesinin Türkçesi "İşini kaydet; yoksa kaybedebilirsin.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İşini kaydet; yoksa kaybedebilirsin..",
    },
    {
      id: "quiz-107-tf-4",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi "Biletin yoksa giremezsin.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Diyelim ki pasaportunu kaybettin, ne yapardın?".',
    },
    {
      id: "quiz-107-tf-5",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will miss the train." ifadesinin Türkçesi "Hemen çık, yoksa treni kaçırırsın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Hemen çık, yoksa treni kaçırırsın..",
    },
    {
      id: "quiz-107-tf-6",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms are fair." ifadesinin Türkçesi "Biletin yoksa giremezsin.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Şartlar adilse imzalarım.".',
    },
    {
      id: "quiz-107-listen-1",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "You can't enter unless you have a ticket.",
      answer: "You can't enter unless you have a ticket.",
      acceptedAnswers: [
        "You can't enter unless you have a ticket.",
        "You can't enter unless you have a ticket",
      ],
      explanation: "Duyulan ifade: You can't enter unless you have a ticket..",
    },
    {
      id: "quiz-107-listen-2",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Suppose it rains — shall we cancel?",
      answer: "Suppose it rains — shall we cancel?",
      acceptedAnswers: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rains — shall we cancel",
      ],
      explanation: "Duyulan ifade: Suppose it rains — shall we cancel?.",
    },
    {
      id: "quiz-107-listen-3",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "otherwise",
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation: "Duyulan ifade: otherwise.",
    },
    {
      id: "quiz-107-listen-4",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        "Duyulan ifade: Supposing you lost your passport, what would you do?.",
    },
    {
      id: "quiz-107-listen-5",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Leave now, otherwise you will miss the train.",
      answer: "Leave now, otherwise you will miss the train.",
      acceptedAnswers: [
        "Leave now, otherwise you will miss the train.",
        "Leave now, otherwise you will miss the train",
      ],
      explanation:
        "Duyulan ifade: Leave now, otherwise you will miss the train..",
    },
    {
      id: "quiz-107-listen-6",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "provided that",
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation: "Duyulan ifade: provided that.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Koşul Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
