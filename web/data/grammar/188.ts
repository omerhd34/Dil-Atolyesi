import type { TopicContent } from "@/data/grammar/types";

export const topicContent188: TopicContent = {
  topicId: "188",
  level: "C2",
  title: "Öne Taşıma ve Odaklama",
  titleEng: "Advanced Fronting and Focus",
  titleEx: "Focus, End-Focus, Prominence",
  intro:
    "Bu bölümde **Öne Taşıma ve Odaklama** bölümünde **\\Focus\\**, **\\End-Focus\\**, **\\Prominence\\** kullanarak verilen–yeni bilgi ve odak düzenini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "188-1",
        title: "Öne Taşıma ve Odaklama",
        titleEn: "Advanced Fronting and Focus",
        paragraphs: [
          "**Öne Taşıma ve Odaklama** ****\\Focus\\**, **\\End-Focus\\**, **\\Prominence\\**** dinleyicinin bildiği ve yeni bilgiyi ayırır.",
          "**\\Given\\** ve **\\New\\** bilgi sırası cümle sonunda yeni bilgiyle biter ( **\\End-Focus\\** ). **\\Focus\\** ve **\\Prominence\\** vurgu araçlarıyla birleşir.",
          "**\\Theme\\** cümle başında konuyu sabitler; Türkçe SOV akışıyla karşılaştır.",
          "Aynı olayı iki cümleyle ver: birinde **\\Focus\\** önce, diğerinde **\\new\\** bilgi sonda.",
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
            en: "The \\focus\\ of the meeting was safety.",
            tr: "Toplantının odağı güvenlikti.",
            note: "Focus",
          },
          {
            en: "Place \\focus\\ on verbs, not only nouns.",
            tr: "Yalnızca isimlere değil fiillere odaklan.",
            note: "Focus",
          },
          {
            en: "\\End-focus\\ places new information at the sentence end.",
            tr: "Son odak yeni bilgiyi cümle sonuna koyar.",
            note: "End-Focus",
          },
          {
            en: "\\End-focus\\ explains why passive is common in reports.",
            tr: "Son odak raporlarda pasifi yaygınlaştırır.",
            note: "End-Focus",
          },
          {
            en: "\\Prominence\\ can be achieved through cleft sentences.",
            tr: "Öne çıkarma cleft cümlelerle sağlanabilir.",
            note: "Prominence",
          },
          {
            en: "Give \\prominence\\ to the result, not every detail.",
            tr: "Her ayrıntıya değil sonuca öne çıkarma ver.",
            note: "Prominence",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "188-mc-1",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Toplantının odağı güvenlikti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "End-focus places new information at the sentence end.",
        "Place focus on verbs, not only nouns.",
        "The focus of the meeting was safety.",
        "End-focus explains why passive is common in reports.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: The focus of the meeting was safety..",
    },
    {
      id: "188-mc-2",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Yalnızca isimlere değil fiillere odaklan." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The focus of the meeting was safety.",
        "End-focus explains why passive is common in reports.",
        "Place focus on verbs, not only nouns.",
        "End-focus places new information at the sentence end.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-mc-3",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Son odak yeni bilgiyi cümle sonuna koyar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "End-focus explains why passive is common in reports.",
        "The focus of the meeting was safety.",
        "Place focus on verbs, not only nouns.",
        "End-focus places new information at the sentence end.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: End-focus places new information at the sentence end..",
    },
    {
      id: "188-mc-4",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Son odak raporlarda pasifi yaygınlaştırır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Place focus on verbs, not only nouns.",
        "End-focus places new information at the sentence end.",
        "The focus of the meeting was safety.",
        "End-focus explains why passive is common in reports.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-mc-5",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Öne çıkarma cleft cümlelerle sağlanabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Prominence can be achieved through cleft sentences.",
        "Place focus on verbs, not only nouns.",
        "The focus of the meeting was safety.",
        "End-focus places new information at the sentence end.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-mc-6",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Her ayrıntıya değil sonuca öne çıkarma ver." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The focus of the meeting was safety.",
        "Place focus on verbs, not only nouns.",
        "Give prominence to the result, not every detail.",
        "End-focus places new information at the sentence end.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Give prominence to the result, not every detail..",
    },
    {
      id: "188-mc-7",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"The focus of the meeting was safety." ne demektir?',
      options: [
        "Toplantının odağı güvenlikti.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Yalnızca isimlere değil fiillere odaklan.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Toplantının odağı güvenlikti..",
    },
    {
      id: "188-mc-8",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Place focus on verbs, not only nouns." ne demektir?',
      options: [
        "Toplantının odağı güvenlikti.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Yalnızca isimlere değil fiillere odaklan.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yalnızca isimlere değil fiillere odaklan..",
    },
    {
      id: "188-mc-9",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus places new information at the sentence end." ne demektir?',
      options: [
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Yalnızca isimlere değil fiillere odaklan.",
        "Toplantının odağı güvenlikti.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Son odak yeni bilgiyi cümle sonuna koyar..",
    },
    {
      id: "188-mc-10",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus explains why passive is common in reports." ne demektir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Toplantının odağı güvenlikti.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Son odak raporlarda pasifi yaygınlaştırır..",
    },
    {
      id: "188-mc-11",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Prominence can be achieved through cleft sentences." ne demektir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Toplantının odağı güvenlikti.",
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Öne çıkarma cleft cümlelerle sağlanabilir..",
    },
    {
      id: "188-mc-12",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Give prominence to the result, not every detail." ne demektir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Toplantının odağı güvenlikti.",
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Her ayrıntıya değil sonuca öne çıkarma ver..",
    },
    {
      id: "188-mc-13",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt: '"Toplantının odağı güvenlikti." için doğru İngilizce hangisi?',
      options: [
        "The focus of the meeting was safety.",
        "End-focus explains why passive is common in reports.",
        "End-focus places new information at the sentence end.",
        "Place focus on verbs, not only nouns.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: The focus of the meeting was safety..",
    },
    {
      id: "188-mc-14",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Yalnızca isimlere değil fiillere odaklan." için doğru İngilizce hangisi?',
      options: [
        "The focus of the meeting was safety.",
        "Place focus on verbs, not only nouns.",
        "End-focus explains why passive is common in reports.",
        "End-focus places new information at the sentence end.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-mc-15",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Son odak yeni bilgiyi cümle sonuna koyar." için doğru İngilizce hangisi?',
      options: [
        "End-focus explains why passive is common in reports.",
        "Place focus on verbs, not only nouns.",
        "The focus of the meeting was safety.",
        "End-focus places new information at the sentence end.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: End-focus places new information at the sentence end..",
    },
    {
      id: "188-mc-16",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Son odak raporlarda pasifi yaygınlaştırır." için doğru İngilizce hangisi?',
      options: [
        "Place focus on verbs, not only nouns.",
        "End-focus explains why passive is common in reports.",
        "End-focus places new information at the sentence end.",
        "The focus of the meeting was safety.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-mc-17",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Öne çıkarma cleft cümlelerle sağlanabilir." için doğru İngilizce hangisi?',
      options: [
        "Prominence can be achieved through cleft sentences.",
        "End-focus places new information at the sentence end.",
        "Place focus on verbs, not only nouns.",
        "The focus of the meeting was safety.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-mc-18",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Her ayrıntıya değil sonuca öne çıkarma ver." için doğru İngilizce hangisi?',
      options: [
        "The focus of the meeting was safety.",
        "End-focus places new information at the sentence end.",
        "Give prominence to the result, not every detail.",
        "Place focus on verbs, not only nouns.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Give prominence to the result, not every detail..",
    },
    {
      id: "188-mc-19",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"The focus of the meeting was safety." için Türkçesi hangisidir?',
      options: [
        "Toplantının odağı güvenlikti.",
        "Yalnızca isimlere değil fiillere odaklan.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Toplantının odağı güvenlikti..",
    },
    {
      id: "188-mc-20",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Place focus on verbs, not only nouns." için Türkçesi hangisidir?',
      options: [
        "Toplantının odağı güvenlikti.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Yalnızca isimlere değil fiillere odaklan.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yalnızca isimlere değil fiillere odaklan..",
    },
    {
      id: "188-mc-21",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus places new information at the sentence end." için Türkçesi hangisidir?',
      options: [
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Toplantının odağı güvenlikti.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Yalnızca isimlere değil fiillere odaklan.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Son odak yeni bilgiyi cümle sonuna koyar..",
    },
    {
      id: "188-mc-22",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus explains why passive is common in reports." için Türkçesi hangisidir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
        "Toplantının odağı güvenlikti.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Son odak raporlarda pasifi yaygınlaştırır..",
    },
    {
      id: "188-mc-23",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Prominence can be achieved through cleft sentences." için Türkçesi hangisidir?',
      options: [
        "Son odak yeni bilgiyi cümle sonuna koyar.",
        "Toplantının odağı güvenlikti.",
        "Yalnızca isimlere değil fiillere odaklan.",
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Öne çıkarma cleft cümlelerle sağlanabilir..",
    },
    {
      id: "188-mc-24",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Give prominence to the result, not every detail." için Türkçesi hangisidir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
        "Toplantının odağı güvenlikti.",
        "Son odak yeni bilgiyi cümle sonuna koyar.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Her ayrıntıya değil sonuca öne çıkarma ver..",
    },
    {
      id: "188-mc-25",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Toplantının odağı güvenlikti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "End-focus places new information at the sentence end.",
        "The focus of the meeting was safety.",
        "Place focus on verbs, not only nouns.",
        "End-focus explains why passive is common in reports.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: The focus of the meeting was safety..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "188-fb-1",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The _____ of the meeting was safety.",
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation: "Tam cümle: The focus of the meeting was safety..",
    },
    {
      id: "188-fb-2",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ on verbs, not only nouns.",
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation: "Tam cümle: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-fb-3",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "188-fb-4",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ explains why passive is common in reports.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-fb-5",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can be achieved through cleft sentences.",
      answer: "Prominence",
      acceptedAnswers: ["Prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-fb-6",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Give _____ to the result, not every detail.",
      answer: "prominence",
      acceptedAnswers: ["prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Give prominence to the result, not every detail..",
    },
    {
      id: "188-fb-7",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "188-fb-8",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: End-focus explains why _____ is common in reports.",
      answer: "passive",
      acceptedAnswers: ["passive", "PASSIVE"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-fb-9",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "188-fb-10",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ explains why passive is common in reports.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-fb-11",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can be achieved through cleft sentences.",
      answer: "Prominence",
      acceptedAnswers: ["Prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-fb-12",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Give _____ to the result, not every detail.",
      answer: "prominence",
      acceptedAnswers: ["prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Give prominence to the result, not every detail..",
    },
    {
      id: "188-fb-13",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The _____ of the meeting was safety.",
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation: "Tam cümle: The focus of the meeting was safety..",
    },
    {
      id: "188-fb-14",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ on verbs, not only nouns.",
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation: "Tam cümle: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-fb-15",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "188-fb-16",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ explains why passive is common in reports.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-fb-17",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can be achieved through cleft sentences.",
      answer: "Prominence",
      acceptedAnswers: ["Prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-fb-18",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Give _____ to the result, not every detail.",
      answer: "prominence",
      acceptedAnswers: ["prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Give prominence to the result, not every detail..",
    },
    {
      id: "188-fb-19",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "188-fb-20",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: End-focus explains why passive is common in _____.",
      answer: "reports",
      acceptedAnswers: ["reports"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-fb-21",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "188-fb-22",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ explains why passive is common in reports.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-fb-23",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can be achieved through cleft sentences.",
      answer: "Prominence",
      acceptedAnswers: ["Prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-fb-24",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Give _____ to the result, not every detail.",
      answer: "prominence",
      acceptedAnswers: ["prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Give prominence to the result, not every detail..",
    },
    {
      id: "188-fb-25",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The _____ of the meeting was safety.",
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation: "Tam cümle: The focus of the meeting was safety..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "188-tf-1",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Toplantının odağı güvenlikti..",
    },
    {
      id: "188-tf-2",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yalnızca isimlere değil fiillere odaklan.".',
    },
    {
      id: "188-tf-3",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus places new information at the sentence end." ifadesinin Türkçesi "Son odak yeni bilgiyi cümle sonuna koyar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Son odak yeni bilgiyi cümle sonuna koyar..",
    },
    {
      id: "188-tf-4",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus explains why passive is common in reports." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son odak raporlarda pasifi yaygınlaştırır.".',
    },
    {
      id: "188-tf-5",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Prominence can be achieved through cleft sentences." ifadesinin Türkçesi "Öne çıkarma cleft cümlelerle sağlanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öne çıkarma cleft cümlelerle sağlanabilir..",
    },
    {
      id: "188-tf-6",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Give prominence to the result, not every detail." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her ayrıntıya değil sonuca öne çıkarma ver.".',
    },
    {
      id: "188-tf-7",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Toplantının odağı güvenlikti..",
    },
    {
      id: "188-tf-8",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yalnızca isimlere değil fiillere odaklan.".',
    },
    {
      id: "188-tf-9",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus places new information at the sentence end." ifadesinin Türkçesi "Son odak yeni bilgiyi cümle sonuna koyar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Son odak yeni bilgiyi cümle sonuna koyar..",
    },
    {
      id: "188-tf-10",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus explains why passive is common in reports." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son odak raporlarda pasifi yaygınlaştırır.".',
    },
    {
      id: "188-tf-11",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Prominence can be achieved through cleft sentences." ifadesinin Türkçesi "Öne çıkarma cleft cümlelerle sağlanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öne çıkarma cleft cümlelerle sağlanabilir..",
    },
    {
      id: "188-tf-12",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Give prominence to the result, not every detail." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her ayrıntıya değil sonuca öne çıkarma ver.".',
    },
    {
      id: "188-tf-13",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Toplantının odağı güvenlikti..",
    },
    {
      id: "188-tf-14",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yalnızca isimlere değil fiillere odaklan.".',
    },
    {
      id: "188-tf-15",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus places new information at the sentence end." ifadesinin Türkçesi "Son odak yeni bilgiyi cümle sonuna koyar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Son odak yeni bilgiyi cümle sonuna koyar..",
    },
    {
      id: "188-tf-16",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus explains why passive is common in reports." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son odak raporlarda pasifi yaygınlaştırır.".',
    },
    {
      id: "188-tf-17",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Prominence can be achieved through cleft sentences." ifadesinin Türkçesi "Öne çıkarma cleft cümlelerle sağlanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öne çıkarma cleft cümlelerle sağlanabilir..",
    },
    {
      id: "188-tf-18",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Give prominence to the result, not every detail." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her ayrıntıya değil sonuca öne çıkarma ver.".',
    },
    {
      id: "188-tf-19",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Toplantının odağı güvenlikti..",
    },
    {
      id: "188-tf-20",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yalnızca isimlere değil fiillere odaklan.".',
    },
    {
      id: "188-tf-21",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus places new information at the sentence end." ifadesinin Türkçesi "Son odak yeni bilgiyi cümle sonuna koyar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Son odak yeni bilgiyi cümle sonuna koyar..",
    },
    {
      id: "188-tf-22",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus explains why passive is common in reports." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son odak raporlarda pasifi yaygınlaştırır.".',
    },
    {
      id: "188-tf-23",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Prominence can be achieved through cleft sentences." ifadesinin Türkçesi "Öne çıkarma cleft cümlelerle sağlanabilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öne çıkarma cleft cümlelerle sağlanabilir..",
    },
    {
      id: "188-tf-24",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Give prominence to the result, not every detail." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her ayrıntıya değil sonuca öne çıkarma ver.".',
    },
    {
      id: "188-tf-25",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi "Toplantının odağı güvenlikti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Toplantının odağı güvenlikti..",
    },
  ],
  exercisesMatching: [
    {
      id: "188-match-1",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "focus",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
      ],
    },
    {
      id: "188-match-2",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-3",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "prominence",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
      ],
    },
    {
      id: "188-match-4",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "focus",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "188-match-5",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "prominence",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "focus",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "188-match-6",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "focus",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
      ],
    },
    {
      id: "188-match-7",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "focus",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
      ],
    },
    {
      id: "188-match-8",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-9",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "prominence",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
      ],
    },
    {
      id: "188-match-10",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "focus",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "188-match-11",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "prominence",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "focus",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "188-match-12",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Give prominence to the result, not every detail.",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
        {
          left: "focus",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
      ],
    },
    {
      id: "188-match-13",
      subtopicId: "188-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "focus",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
      ],
    },
    {
      id: "188-match-14",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "End-focus",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus explains why passive is common in reports.",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
      ],
    },
    {
      id: "188-match-15",
      subtopicId: "188-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "End-focus places new information at the sentence end.",
          right: "Son odak yeni bilgiyi cümle sonuna koyar.",
        },
        {
          left: "End-focus",
          right: "Son odak raporlarda pasifi yaygınlaştırır.",
        },
        {
          left: "Prominence can be achieved through cleft sentences.",
          right: "Öne çıkarma cleft cümlelerle sağlanabilir.",
        },
        {
          left: "prominence",
          right: "Her ayrıntıya değil sonuca öne çıkarma ver.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "188-cw-1",
      subtopicId: "188-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Toplantının odağı güvenlikti." karşılığındaki kelime',
          answer: "FOCUS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Toplantının odağı güvenlikti." karşılığındaki kelime',
          answer: "MEETING",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Toplantının odağı güvenlikti." karşılığındaki kelime',
          answer: "SAFETY",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Yalnızca isimlere değil fiillere odaklan." karşılığındaki kelime',
          answer: "PLACE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Yalnızca isimlere değil fiillere odaklan." karşılığındaki kelime',
          answer: "VERBS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yalnızca isimlere değil fiillere odaklan." karşılığındaki kelime',
          answer: "ONLY",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yalnızca isimlere değil fiillere odaklan." karşılığındaki kelime',
          answer: "NOUNS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Son odak yeni bilgiyi cümle sonuna koyar." karşılığındaki kelime',
          answer: "ENDFOCUS",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Son odak yeni bilgiyi cümle sonuna koyar." karşılığındaki kelime',
          answer: "PLACES",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Son odak yeni bilgiyi cümle sonuna koyar." karşılığındaki kelime',
          answer: "NEW",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Son odak yeni bilgiyi cümle sonuna koyar." karşılığındaki kelime',
          answer: "INFORMATION",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Son odak yeni bilgiyi cümle sonuna koyar." karşılığındaki kelime',
          answer: "SENTENCE",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Son odak yeni bilgiyi cümle sonuna koyar." karşılığındaki kelime',
          answer: "END",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Son odak raporlarda pasifi yaygınlaştırır." karşılığındaki kelime',
          answer: "EXPLAINS",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Son odak raporlarda pasifi yaygınlaştırır." karşılığındaki kelime',
          answer: "PASSIVE",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "188-listen-1",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation: "Duyulan ifade: The focus of the meeting was safety..",
    },
    {
      id: "188-listen-2",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation: "Duyulan ifade: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-listen-3",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "End-focus",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation: "Duyulan ifade: End-focus.",
    },
    {
      id: "188-listen-4",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "End-focus explains why passive is common in reports.",
      answer: "End-focus explains why passive is common in reports.",
      acceptedAnswers: [
        "End-focus explains why passive is common in reports.",
        "End-focus explains why passive is common in reports",
      ],
      explanation:
        "Duyulan ifade: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-listen-5",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Prominence can be achieved through cleft sentences.",
      answer: "Prominence can be achieved through cleft sentences.",
      acceptedAnswers: [
        "Prominence can be achieved through cleft sentences.",
        "Prominence can be achieved through cleft sentences",
      ],
      explanation:
        "Duyulan ifade: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-listen-6",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "prominence",
      answer: "prominence",
      acceptedAnswers: ["prominence"],
      explanation: "Duyulan ifade: prominence.",
    },
    {
      id: "188-listen-7",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation: "Duyulan ifade: The focus of the meeting was safety..",
    },
    {
      id: "188-listen-8",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation: "Duyulan ifade: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-listen-9",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "End-focus",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation: "Duyulan ifade: End-focus.",
    },
    {
      id: "188-listen-10",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "End-focus explains why passive is common in reports.",
      answer: "End-focus explains why passive is common in reports.",
      acceptedAnswers: [
        "End-focus explains why passive is common in reports.",
        "End-focus explains why passive is common in reports",
      ],
      explanation:
        "Duyulan ifade: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-listen-11",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Prominence can be achieved through cleft sentences.",
      answer: "Prominence can be achieved through cleft sentences.",
      acceptedAnswers: [
        "Prominence can be achieved through cleft sentences.",
        "Prominence can be achieved through cleft sentences",
      ],
      explanation:
        "Duyulan ifade: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-listen-12",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "prominence",
      answer: "prominence",
      acceptedAnswers: ["prominence"],
      explanation: "Duyulan ifade: prominence.",
    },
    {
      id: "188-listen-13",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation: "Duyulan ifade: The focus of the meeting was safety..",
    },
    {
      id: "188-listen-14",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation: "Duyulan ifade: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-listen-15",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "End-focus",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation: "Duyulan ifade: End-focus.",
    },
    {
      id: "188-listen-16",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "End-focus explains why passive is common in reports.",
      answer: "End-focus explains why passive is common in reports.",
      acceptedAnswers: [
        "End-focus explains why passive is common in reports.",
        "End-focus explains why passive is common in reports",
      ],
      explanation:
        "Duyulan ifade: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-listen-17",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Prominence can be achieved through cleft sentences.",
      answer: "Prominence can be achieved through cleft sentences.",
      acceptedAnswers: [
        "Prominence can be achieved through cleft sentences.",
        "Prominence can be achieved through cleft sentences",
      ],
      explanation:
        "Duyulan ifade: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-listen-18",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "prominence",
      answer: "prominence",
      acceptedAnswers: ["prominence"],
      explanation: "Duyulan ifade: prominence.",
    },
    {
      id: "188-listen-19",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation: "Duyulan ifade: The focus of the meeting was safety..",
    },
    {
      id: "188-listen-20",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation: "Duyulan ifade: Place focus on verbs, not only nouns..",
    },
    {
      id: "188-listen-21",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "End-focus",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation: "Duyulan ifade: End-focus.",
    },
    {
      id: "188-listen-22",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "End-focus explains why passive is common in reports.",
      answer: "End-focus explains why passive is common in reports.",
      acceptedAnswers: [
        "End-focus explains why passive is common in reports.",
        "End-focus explains why passive is common in reports",
      ],
      explanation:
        "Duyulan ifade: End-focus explains why passive is common in reports..",
    },
    {
      id: "188-listen-23",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Prominence can be achieved through cleft sentences.",
      answer: "Prominence can be achieved through cleft sentences.",
      acceptedAnswers: [
        "Prominence can be achieved through cleft sentences.",
        "Prominence can be achieved through cleft sentences",
      ],
      explanation:
        "Duyulan ifade: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "188-listen-24",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "prominence",
      answer: "prominence",
      acceptedAnswers: ["prominence"],
      explanation: "Duyulan ifade: prominence.",
    },
    {
      id: "188-listen-25",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation: "Duyulan ifade: The focus of the meeting was safety..",
    },
  ],
  quiz: [
    {
      id: "quiz-188-mc-1",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Son odak raporlarda pasifi yaygınlaştırır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "End-focus explains why passive is common in reports.",
        "Prominence can be achieved through cleft sentences.",
        "Give prominence to the result, not every detail.",
        "The focus of the meeting was safety.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: End-focus explains why passive is common in reports..",
    },
    {
      id: "quiz-188-mc-2",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Öne çıkarma cleft cümlelerle sağlanabilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The focus of the meeting was safety.",
        "Prominence can be achieved through cleft sentences.",
        "End-focus explains why passive is common in reports.",
        "Give prominence to the result, not every detail.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "quiz-188-mc-3",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Her ayrıntıya değil sonuca öne çıkarma ver." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Prominence can be achieved through cleft sentences.",
        "The focus of the meeting was safety.",
        "Give prominence to the result, not every detail.",
        "End-focus explains why passive is common in reports.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Give prominence to the result, not every detail..",
    },
    {
      id: "quiz-188-mc-4",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Toplantının odağı güvenlikti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "End-focus explains why passive is common in reports.",
        "Give prominence to the result, not every detail.",
        "Prominence can be achieved through cleft sentences.",
        "The focus of the meeting was safety.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: The focus of the meeting was safety..",
    },
    {
      id: "quiz-188-mc-5",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Yalnızca isimlere değil fiillere odaklan." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Place focus on verbs, not only nouns.",
        "Give prominence to the result, not every detail.",
        "End-focus explains why passive is common in reports.",
        "Prominence can be achieved through cleft sentences.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Place focus on verbs, not only nouns..",
    },
    {
      id: "quiz-188-mc-6",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"Son odak yeni bilgiyi cümle sonuna koyar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Prominence can be achieved through cleft sentences.",
        "End-focus places new information at the sentence end.",
        "Give prominence to the result, not every detail.",
        "End-focus explains why passive is common in reports.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: End-focus places new information at the sentence end..",
    },
    {
      id: "quiz-188-mc-7",
      subtopicId: "188-1",
      type: "multiple_choice",
      prompt:
        '"End-focus explains why passive is common in reports." ne demektir?',
      options: [
        "Her ayrıntıya değil sonuca öne çıkarma ver.",
        "Öne çıkarma cleft cümlelerle sağlanabilir.",
        "Toplantının odağı güvenlikti.",
        "Son odak raporlarda pasifi yaygınlaştırır.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Son odak raporlarda pasifi yaygınlaştırır..",
    },
    {
      id: "quiz-188-fb-1",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ places new information at the sentence end.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus places new information at the sentence end..",
    },
    {
      id: "quiz-188-fb-2",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Give _____ to the result, not every detail.",
      answer: "prominence",
      acceptedAnswers: ["prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Give prominence to the result, not every detail..",
    },
    {
      id: "quiz-188-fb-3",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ can be achieved through cleft sentences.",
      answer: "Prominence",
      acceptedAnswers: ["Prominence", "PROMINENCE"],
      explanation:
        "Tam cümle: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "quiz-188-fb-4",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: End-focus explains why passive is _____ in reports.",
      answer: "common",
      acceptedAnswers: ["common"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "quiz-188-fb-5",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: The _____ of the meeting was safety.",
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation: "Tam cümle: The focus of the meeting was safety..",
    },
    {
      id: "quiz-188-fb-6",
      subtopicId: "188-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ explains why passive is common in reports.",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation:
        "Tam cümle: End-focus explains why passive is common in reports..",
    },
    {
      id: "quiz-188-tf-1",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus explains why passive is common in reports." ifadesinin Türkçesi "Son odak raporlarda pasifi yaygınlaştırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Son odak raporlarda pasifi yaygınlaştırır..",
    },
    {
      id: "quiz-188-tf-2",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Prominence can be achieved through cleft sentences." ifadesinin Türkçesi "Son odak raporlarda pasifi yaygınlaştırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Öne çıkarma cleft cümlelerle sağlanabilir.".',
    },
    {
      id: "quiz-188-tf-3",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Give prominence to the result, not every detail." ifadesinin Türkçesi "Her ayrıntıya değil sonuca öne çıkarma ver.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Her ayrıntıya değil sonuca öne çıkarma ver..",
    },
    {
      id: "quiz-188-tf-4",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi "Son odak raporlarda pasifi yaygınlaştırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Toplantının odağı güvenlikti.".',
    },
    {
      id: "quiz-188-tf-5",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi "Yalnızca isimlere değil fiillere odaklan.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yalnızca isimlere değil fiillere odaklan..",
    },
    {
      id: "quiz-188-tf-6",
      subtopicId: "188-1",
      type: "true_false",
      prompt:
        '"End-focus places new information at the sentence end." ifadesinin Türkçesi "Son odak raporlarda pasifi yaygınlaştırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son odak yeni bilgiyi cümle sonuna koyar.".',
    },
    {
      id: "quiz-188-listen-1",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "End-focus explains why passive is common in reports.",
      answer: "End-focus explains why passive is common in reports.",
      acceptedAnswers: [
        "End-focus explains why passive is common in reports.",
        "End-focus explains why passive is common in reports",
      ],
      explanation:
        "Duyulan ifade: End-focus explains why passive is common in reports..",
    },
    {
      id: "quiz-188-listen-2",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Prominence can be achieved through cleft sentences.",
      answer: "Prominence can be achieved through cleft sentences.",
      acceptedAnswers: [
        "Prominence can be achieved through cleft sentences.",
        "Prominence can be achieved through cleft sentences",
      ],
      explanation:
        "Duyulan ifade: Prominence can be achieved through cleft sentences..",
    },
    {
      id: "quiz-188-listen-3",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "prominence",
      answer: "prominence",
      acceptedAnswers: ["prominence"],
      explanation: "Duyulan ifade: prominence.",
    },
    {
      id: "quiz-188-listen-4",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation: "Duyulan ifade: The focus of the meeting was safety..",
    },
    {
      id: "quiz-188-listen-5",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation: "Duyulan ifade: Place focus on verbs, not only nouns..",
    },
    {
      id: "quiz-188-listen-6",
      subtopicId: "188-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "End-focus",
      answer: "End-focus",
      acceptedAnswers: ["End-focus"],
      explanation: "Duyulan ifade: End-focus.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Öne Taşıma ve Odaklama bölümünü pekiştiren quiz. Başarılar.",
};
