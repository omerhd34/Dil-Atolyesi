import type { TopicContent } from "@/data/grammar/types";

export const topicContent190: TopicContent = {
  topicId: "190",
  level: "C2",
  title: "İç İçe Geçmiş Cümlecikler",
  titleEng: "Complex Embedded Clauses",
  titleEx: "Embedded, Nested Clauses",
  intro:
    "Bu bölümde **İç İçe Geçmiş Cümlecikler** bölümünde **\\Embedded\\**, **\\Nested Clauses\\** kullanarak iç içe cümlecikleri katmanlı biçimde öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "190-1",
        title: "İç İçe Geçmiş Cümlecikler",
        titleEn: "Complex Embedded Clauses",
        paragraphs: [
          "**İç İçe Geçmiş Cümlecikler** ****\\Embedded\\**, **\\Nested Clauses\\**** cümle içine birden fazla yan bilgi katmanı ekler.",
          "**\\Embedded\\** / **\\Nested Clauses\\** okuma yükünü artırır. **\\Sentence Structure\\** ve **\\Complexity\\** denge ister.",
          "**\\Syntax\\** ve **\\Density\\** metnin hedef kitlesine göre ayarlanır.",
          "Basit cümleyi iki kez genişlet: her seferinde bir **\\Embedded\\** katman ekle.",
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
            en: "\\Embedded\\ clauses nest inside noun phrases.",
            tr: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
            note: "Embedded",
          },
          {
            en: "Too many \\embedded\\ layers confuse readers.",
            tr: "Fazla gömme okuyucuyu şaşırtır.",
            note: "Embedded",
          },
          {
            en: "\\Nested clauses\\ require careful comma use.",
            tr: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
            note: "Nested Clauses",
          },
          {
            en: "\\Nested Clauses\\ — Unnest clauses when clarity drops.",
            tr: "Netlik düşünce cümlecikleri sadeleştir.",
            note: "Nested Clauses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "190-mc-1",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Embedded clauses nest inside noun phrases.",
        "Nested clauses require careful comma use.",
        "Too many embedded layers confuse readers.",
        "Nested Clauses — Unnest clauses when clarity drops.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-mc-2",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Fazla gömme okuyucuyu şaşırtır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Too many embedded layers confuse readers.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Too many embedded layers confuse readers..",
    },
    {
      id: "190-mc-3",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"İç içe cümlecikler dikkatli virgül kullanımı ister." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Embedded clauses nest inside noun phrases.",
        "Too many embedded layers confuse readers.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Nested clauses require careful comma use..",
    },
    {
      id: "190-mc-4",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Netlik düşünce cümlecikleri sadeleştir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Too many embedded layers confuse readers.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-mc-5",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Embedded clauses nest inside noun phrases." ne demektir?',
      options: [
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-mc-6",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Too many embedded layers confuse readers." ne demektir?',
      options: [
        "Netlik düşünce cümlecikleri sadeleştir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Fazla gömme okuyucuyu şaşırtır..",
    },
    {
      id: "190-mc-7",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Nested clauses require careful comma use." ne demektir?',
      options: [
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-mc-8",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ne demektir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Netlik düşünce cümlecikleri sadeleştir..",
    },
    {
      id: "190-mc-9",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." için doğru İngilizce hangisi?',
      options: [
        "Nested clauses require careful comma use.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Embedded clauses nest inside noun phrases.",
        "Too many embedded layers confuse readers.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-mc-10",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Fazla gömme okuyucuyu şaşırtır." için doğru İngilizce hangisi?',
      options: [
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested clauses require careful comma use.",
        "Too many embedded layers confuse readers.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Too many embedded layers confuse readers..",
    },
    {
      id: "190-mc-11",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"İç içe cümlecikler dikkatli virgül kullanımı ister." için doğru İngilizce hangisi?',
      options: [
        "Nested clauses require careful comma use.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Embedded clauses nest inside noun phrases.",
        "Too many embedded layers confuse readers.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Nested clauses require careful comma use..",
    },
    {
      id: "190-mc-12",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Netlik düşünce cümlecikleri sadeleştir." için doğru İngilizce hangisi?',
      options: [
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Too many embedded layers confuse readers.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-mc-13",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Embedded clauses nest inside noun phrases." için Türkçesi hangisidir?',
      options: [
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Netlik düşünce cümlecikleri sadeleştir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-mc-14",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Too many embedded layers confuse readers." için Türkçesi hangisidir?',
      options: [
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Fazla gömme okuyucuyu şaşırtır.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Fazla gömme okuyucuyu şaşırtır..",
    },
    {
      id: "190-mc-15",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Nested clauses require careful comma use." için Türkçesi hangisidir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-mc-16",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." için Türkçesi hangisidir?',
      options: [
        "Netlik düşünce cümlecikleri sadeleştir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Fazla gömme okuyucuyu şaşırtır.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Netlik düşünce cümlecikleri sadeleştir..",
    },
    {
      id: "190-mc-17",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Too many embedded layers confuse readers.",
        "Embedded clauses nest inside noun phrases.",
        "Nested clauses require careful comma use.",
        "Nested Clauses — Unnest clauses when clarity drops.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-mc-18",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Fazla gömme okuyucuyu şaşırtır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Embedded clauses nest inside noun phrases.",
        "Nested clauses require careful comma use.",
        "Too many embedded layers confuse readers.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Too many embedded layers confuse readers..",
    },
    {
      id: "190-mc-19",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"İç içe cümlecikler dikkatli virgül kullanımı ister." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Embedded clauses nest inside noun phrases.",
        "Too many embedded layers confuse readers.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Nested clauses require careful comma use..",
    },
    {
      id: "190-mc-20",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Netlik düşünce cümlecikleri sadeleştir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Too many embedded layers confuse readers.",
        "Nested clauses require careful comma use.",
        "Embedded clauses nest inside noun phrases.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-mc-21",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Embedded clauses nest inside noun phrases." ne demektir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Netlik düşünce cümlecikleri sadeleştir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-mc-22",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Too many embedded layers confuse readers." ne demektir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Fazla gömme okuyucuyu şaşırtır..",
    },
    {
      id: "190-mc-23",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Nested clauses require careful comma use." ne demektir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-mc-24",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ne demektir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Netlik düşünce cümlecikleri sadeleştir.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Netlik düşünce cümlecikleri sadeleştir..",
    },
    {
      id: "190-mc-25",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." için doğru İngilizce hangisi?',
      options: [
        "Too many embedded layers confuse readers.",
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Embedded clauses nest inside noun phrases..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "190-fb-1",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-fb-2",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "190-fb-3",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested Clauses — _____ clauses when clarity drops.",
      answer: "Unnest",
      acceptedAnswers: ["Unnest"],
      explanation:
        "Tam cümle: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-fb-4",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Nested _____",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation: "Tam cümle: Nested Clauses.",
    },
    {
      id: "190-fb-5",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-fb-6",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "190-fb-7",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Clauses",
      answer: "Nested",
      acceptedAnswers: ["Nested"],
      explanation: "Tam cümle: Nested Clauses.",
    },
    {
      id: "190-fb-8",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested _____ require careful comma use.",
      answer: "clauses",
      acceptedAnswers: ["clauses"],
      explanation: "Tam cümle: Nested clauses require careful comma use..",
    },
    {
      id: "190-fb-9",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-fb-10",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "190-fb-11",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested clauses require careful _____ use.",
      answer: "comma",
      acceptedAnswers: ["comma"],
      explanation: "Tam cümle: Nested clauses require careful comma use..",
    },
    {
      id: "190-fb-12",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested Clauses — Unnest clauses when clarity _____.",
      answer: "drops",
      acceptedAnswers: ["drops"],
      explanation:
        "Tam cümle: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-fb-13",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-fb-14",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "190-fb-15",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested Clauses — _____ clauses when clarity drops.",
      answer: "Unnest",
      acceptedAnswers: ["Unnest"],
      explanation:
        "Tam cümle: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-fb-16",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Nested _____",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation: "Tam cümle: Nested Clauses.",
    },
    {
      id: "190-fb-17",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-fb-18",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "190-fb-19",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Clauses",
      answer: "Nested",
      acceptedAnswers: ["Nested"],
      explanation: "Tam cümle: Nested Clauses.",
    },
    {
      id: "190-fb-20",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested _____ require careful comma use.",
      answer: "clauses",
      acceptedAnswers: ["clauses"],
      explanation: "Tam cümle: Nested clauses require careful comma use..",
    },
    {
      id: "190-fb-21",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-fb-22",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "190-fb-23",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested clauses require careful _____ use.",
      answer: "comma",
      acceptedAnswers: ["comma"],
      explanation: "Tam cümle: Nested clauses require careful comma use..",
    },
    {
      id: "190-fb-24",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested Clauses — Unnest clauses when clarity _____.",
      answer: "drops",
      acceptedAnswers: ["drops"],
      explanation:
        "Tam cümle: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-fb-25",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "190-tf-1",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-tf-2",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fazla gömme okuyucuyu şaşırtır.".',
    },
    {
      id: "190-tf-3",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-tf-4",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Netlik düşünce cümlecikleri sadeleştir.".',
    },
    {
      id: "190-tf-5",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-tf-6",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fazla gömme okuyucuyu şaşırtır.".',
    },
    {
      id: "190-tf-7",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-tf-8",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Netlik düşünce cümlecikleri sadeleştir.".',
    },
    {
      id: "190-tf-9",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-tf-10",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fazla gömme okuyucuyu şaşırtır.".',
    },
    {
      id: "190-tf-11",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-tf-12",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Netlik düşünce cümlecikleri sadeleştir.".',
    },
    {
      id: "190-tf-13",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-tf-14",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fazla gömme okuyucuyu şaşırtır.".',
    },
    {
      id: "190-tf-15",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-tf-16",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Netlik düşünce cümlecikleri sadeleştir.".',
    },
    {
      id: "190-tf-17",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-tf-18",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fazla gömme okuyucuyu şaşırtır.".',
    },
    {
      id: "190-tf-19",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-tf-20",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Netlik düşünce cümlecikleri sadeleştir.".',
    },
    {
      id: "190-tf-21",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "190-tf-22",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fazla gömme okuyucuyu şaşırtır.".',
    },
    {
      id: "190-tf-23",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İç içe cümlecikler dikkatli virgül kullanımı ister..",
    },
    {
      id: "190-tf-24",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Netlik düşünce cümlecikleri sadeleştir.".',
    },
    {
      id: "190-tf-25",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
  ],
  exercisesMatching: [
    {
      id: "190-match-1",
      subtopicId: "190-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
      ],
    },
    {
      id: "190-match-2",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
      ],
    },
    {
      id: "190-match-3",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
      ],
    },
    {
      id: "190-match-4",
      subtopicId: "190-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
      ],
    },
    {
      id: "190-match-5",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
      ],
    },
    {
      id: "190-match-6",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
      ],
    },
    {
      id: "190-match-7",
      subtopicId: "190-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
      ],
    },
    {
      id: "190-match-8",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
      ],
    },
    {
      id: "190-match-9",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
      ],
    },
    {
      id: "190-match-10",
      subtopicId: "190-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
      ],
    },
    {
      id: "190-match-11",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
      ],
    },
    {
      id: "190-match-12",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
      ],
    },
    {
      id: "190-match-13",
      subtopicId: "190-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
      ],
    },
    {
      id: "190-match-14",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Too many embedded layers confuse readers.",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
        {
          left: "Nested clauses",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses — Unnest clauses when clarity drops.",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
      ],
    },
    {
      id: "190-match-15",
      subtopicId: "190-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Nested clauses require careful comma use.",
          right: "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        },
        {
          left: "Nested Clauses",
          right: "Netlik düşünce cümlecikleri sadeleştir.",
        },
        {
          left: "Embedded clauses nest inside noun phrases.",
          right: "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        },
        {
          left: "embedded",
          right: "Fazla gömme okuyucuyu şaşırtır.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "190-cw-1",
      subtopicId: "190-1",
      type: "crossword",
      rows: 15,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." karşılığındaki kelime',
          answer: "EMBEDDED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." karşılığındaki kelime',
          answer: "CLAUSES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." karşılığındaki kelime',
          answer: "NEST",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." karşılığındaki kelime',
          answer: "INSIDE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." karşılığındaki kelime',
          answer: "NOUN",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." karşılığındaki kelime',
          answer: "PHRASES",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Fazla gömme okuyucuyu şaşırtır." karşılığındaki kelime',
          answer: "TOO",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Fazla gömme okuyucuyu şaşırtır." karşılığındaki kelime',
          answer: "MANY",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Fazla gömme okuyucuyu şaşırtır." karşılığındaki kelime',
          answer: "LAYERS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Fazla gömme okuyucuyu şaşırtır." karşılığındaki kelime',
          answer: "CONFUSE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Fazla gömme okuyucuyu şaşırtır." karşılığındaki kelime',
          answer: "READERS",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"İç içe cümlecikler dikkatli virgül kullanımı ister." karşılığındaki kelime',
          answer: "NESTED",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"İç içe cümlecikler dikkatli virgül kullanımı ister." karşılığındaki kelime',
          answer: "REQUIRE",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"İç içe cümlecikler dikkatli virgül kullanımı ister." karşılığındaki kelime',
          answer: "CAREFUL",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"İç içe cümlecikler dikkatli virgül kullanımı ister." karşılığındaki kelime',
          answer: "COMMA",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "190-listen-1",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation: "Duyulan ifade: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-listen-2",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Too many embedded layers confuse readers.",
      answer: "Too many embedded layers confuse readers.",
      acceptedAnswers: [
        "Too many embedded layers confuse readers.",
        "Too many embedded layers confuse readers",
      ],
      explanation: "Duyulan ifade: Too many embedded layers confuse readers..",
    },
    {
      id: "190-listen-3",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nested clauses",
      answer: "Nested clauses",
      acceptedAnswers: ["Nested clauses"],
      explanation: "Duyulan ifade: Nested clauses.",
    },
    {
      id: "190-listen-4",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Nested Clauses — Unnest clauses when clarity drops.",
      answer: "Nested Clauses — Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested Clauses — Unnest clauses when clarity drops",
      ],
      explanation:
        "Duyulan ifade: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-listen-5",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation: "Duyulan ifade: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-listen-6",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "embedded",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Duyulan ifade: embedded.",
    },
    {
      id: "190-listen-7",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Nested clauses require careful comma use.",
      answer: "Nested clauses require careful comma use.",
      acceptedAnswers: [
        "Nested clauses require careful comma use.",
        "Nested clauses require careful comma use",
      ],
      explanation: "Duyulan ifade: Nested clauses require careful comma use..",
    },
    {
      id: "190-listen-8",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Nested Clauses — Unnest clauses when clarity drops.",
      answer: "Nested Clauses — Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested Clauses — Unnest clauses when clarity drops",
      ],
      explanation:
        "Duyulan ifade: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-listen-9",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Embedded",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Duyulan ifade: Embedded.",
    },
    {
      id: "190-listen-10",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Too many embedded layers confuse readers.",
      answer: "Too many embedded layers confuse readers.",
      acceptedAnswers: [
        "Too many embedded layers confuse readers.",
        "Too many embedded layers confuse readers",
      ],
      explanation: "Duyulan ifade: Too many embedded layers confuse readers..",
    },
    {
      id: "190-listen-11",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Nested clauses require careful comma use.",
      answer: "Nested clauses require careful comma use.",
      acceptedAnswers: [
        "Nested clauses require careful comma use.",
        "Nested clauses require careful comma use",
      ],
      explanation: "Duyulan ifade: Nested clauses require careful comma use..",
    },
    {
      id: "190-listen-12",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nested Clauses",
      answer: "Nested Clauses",
      acceptedAnswers: ["Nested Clauses"],
      explanation: "Duyulan ifade: Nested Clauses.",
    },
    {
      id: "190-listen-13",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation: "Duyulan ifade: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-listen-14",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Too many embedded layers confuse readers.",
      answer: "Too many embedded layers confuse readers.",
      acceptedAnswers: [
        "Too many embedded layers confuse readers.",
        "Too many embedded layers confuse readers",
      ],
      explanation: "Duyulan ifade: Too many embedded layers confuse readers..",
    },
    {
      id: "190-listen-15",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nested clauses",
      answer: "Nested clauses",
      acceptedAnswers: ["Nested clauses"],
      explanation: "Duyulan ifade: Nested clauses.",
    },
    {
      id: "190-listen-16",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Nested Clauses — Unnest clauses when clarity drops.",
      answer: "Nested Clauses — Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested Clauses — Unnest clauses when clarity drops",
      ],
      explanation:
        "Duyulan ifade: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-listen-17",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation: "Duyulan ifade: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "190-listen-18",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "embedded",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Duyulan ifade: embedded.",
    },
    {
      id: "190-listen-19",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Nested clauses require careful comma use.",
      answer: "Nested clauses require careful comma use.",
      acceptedAnswers: [
        "Nested clauses require careful comma use.",
        "Nested clauses require careful comma use",
      ],
      explanation: "Duyulan ifade: Nested clauses require careful comma use..",
    },
    {
      id: "190-listen-20",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Nested Clauses — Unnest clauses when clarity drops.",
      answer: "Nested Clauses — Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested Clauses — Unnest clauses when clarity drops",
      ],
      explanation:
        "Duyulan ifade: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "190-listen-21",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Embedded",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Duyulan ifade: Embedded.",
    },
    {
      id: "190-listen-22",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Too many embedded layers confuse readers.",
      answer: "Too many embedded layers confuse readers.",
      acceptedAnswers: [
        "Too many embedded layers confuse readers.",
        "Too many embedded layers confuse readers",
      ],
      explanation: "Duyulan ifade: Too many embedded layers confuse readers..",
    },
    {
      id: "190-listen-23",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Nested clauses require careful comma use.",
      answer: "Nested clauses require careful comma use.",
      acceptedAnswers: [
        "Nested clauses require careful comma use.",
        "Nested clauses require careful comma use",
      ],
      explanation: "Duyulan ifade: Nested clauses require careful comma use..",
    },
    {
      id: "190-listen-24",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nested Clauses",
      answer: "Nested Clauses",
      acceptedAnswers: ["Nested Clauses"],
      explanation: "Duyulan ifade: Nested Clauses.",
    },
    {
      id: "190-listen-25",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation: "Duyulan ifade: Embedded clauses nest inside noun phrases..",
    },
  ],
  quiz: [
    {
      id: "quiz-190-mc-1",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Netlik düşünce cümlecikleri sadeleştir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Nested clauses require careful comma use.",
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Too many embedded layers confuse readers.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "quiz-190-mc-2",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Gömülü cümlecikler isim öbeklerinin içine yerleşir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Nested clauses require careful comma use.",
        "Too many embedded layers confuse readers.",
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "quiz-190-mc-3",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Fazla gömme okuyucuyu şaşırtır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Nested clauses require careful comma use.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Embedded clauses nest inside noun phrases.",
        "Too many embedded layers confuse readers.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Too many embedded layers confuse readers..",
    },
    {
      id: "quiz-190-mc-4",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"İç içe cümlecikler dikkatli virgül kullanımı ister." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Too many embedded layers confuse readers.",
        "Embedded clauses nest inside noun phrases.",
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested clauses require careful comma use.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Nested clauses require careful comma use..",
    },
    {
      id: "quiz-190-mc-5",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ne demektir?',
      options: [
        "Fazla gömme okuyucuyu şaşırtır.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Netlik düşünce cümlecikleri sadeleştir..",
    },
    {
      id: "quiz-190-mc-6",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Embedded clauses nest inside noun phrases." ne demektir?',
      options: [
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Netlik düşünce cümlecikleri sadeleştir.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Fazla gömme okuyucuyu şaşırtır.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Gömülü cümlecikler isim öbeklerinin içine yerleşir..",
    },
    {
      id: "quiz-190-mc-7",
      subtopicId: "190-1",
      type: "multiple_choice",
      prompt: '"Too many embedded layers confuse readers." ne demektir?',
      options: [
        "İç içe cümlecikler dikkatli virgül kullanımı ister.",
        "Fazla gömme okuyucuyu şaşırtır.",
        "Gömülü cümlecikler isim öbeklerinin içine yerleşir.",
        "Netlik düşünce cümlecikleri sadeleştir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Fazla gömme okuyucuyu şaşırtır..",
    },
    {
      id: "quiz-190-fb-1",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Clauses",
      answer: "Nested",
      acceptedAnswers: ["Nested"],
      explanation: "Tam cümle: Nested Clauses.",
    },
    {
      id: "quiz-190-fb-2",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "quiz-190-fb-3",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ clauses nest inside noun phrases.",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Tam cümle: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "quiz-190-fb-4",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Nested _____",
      answer: "Clauses",
      acceptedAnswers: ["Clauses"],
      explanation: "Tam cümle: Nested Clauses.",
    },
    {
      id: "quiz-190-fb-5",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Nested clauses require careful _____ use.",
      answer: "comma",
      acceptedAnswers: ["comma"],
      explanation: "Tam cümle: Nested clauses require careful comma use..",
    },
    {
      id: "quiz-190-fb-6",
      subtopicId: "190-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Too many _____ layers confuse readers.",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Tam cümle: Too many embedded layers confuse readers..",
    },
    {
      id: "quiz-190-tf-1",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Netlik düşünce cümlecikleri sadeleştir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Netlik düşünce cümlecikleri sadeleştir..",
    },
    {
      id: "quiz-190-tf-2",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Netlik düşünce cümlecikleri sadeleştir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
    },
    {
      id: "quiz-190-tf-3",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Too many embedded layers confuse readers." ifadesinin Türkçesi "Fazla gömme okuyucuyu şaşırtır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Fazla gömme okuyucuyu şaşırtır..",
    },
    {
      id: "quiz-190-tf-4",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested clauses require careful comma use." ifadesinin Türkçesi "Netlik düşünce cümlecikleri sadeleştir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İç içe cümlecikler dikkatli virgül kullanımı ister.".',
    },
    {
      id: "quiz-190-tf-5",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Nested Clauses — Unnest clauses when clarity drops." ifadesinin Türkçesi "Netlik düşünce cümlecikleri sadeleştir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Netlik düşünce cümlecikleri sadeleştir..",
    },
    {
      id: "quiz-190-tf-6",
      subtopicId: "190-1",
      type: "true_false",
      prompt:
        '"Embedded clauses nest inside noun phrases." ifadesinin Türkçesi "Netlik düşünce cümlecikleri sadeleştir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Gömülü cümlecikler isim öbeklerinin içine yerleşir.".',
    },
    {
      id: "quiz-190-listen-1",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Nested Clauses — Unnest clauses when clarity drops.",
      answer: "Nested Clauses — Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested Clauses — Unnest clauses when clarity drops",
      ],
      explanation:
        "Duyulan ifade: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "quiz-190-listen-2",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Embedded clauses nest inside noun phrases.",
      answer: "Embedded clauses nest inside noun phrases.",
      acceptedAnswers: [
        "Embedded clauses nest inside noun phrases.",
        "Embedded clauses nest inside noun phrases",
      ],
      explanation: "Duyulan ifade: Embedded clauses nest inside noun phrases..",
    },
    {
      id: "quiz-190-listen-3",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "embedded",
      answer: "embedded",
      acceptedAnswers: ["embedded"],
      explanation: "Duyulan ifade: embedded.",
    },
    {
      id: "quiz-190-listen-4",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Nested clauses require careful comma use.",
      answer: "Nested clauses require careful comma use.",
      acceptedAnswers: [
        "Nested clauses require careful comma use.",
        "Nested clauses require careful comma use",
      ],
      explanation: "Duyulan ifade: Nested clauses require careful comma use..",
    },
    {
      id: "quiz-190-listen-5",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Nested Clauses — Unnest clauses when clarity drops.",
      answer: "Nested Clauses — Unnest clauses when clarity drops.",
      acceptedAnswers: [
        "Nested Clauses — Unnest clauses when clarity drops.",
        "Nested Clauses — Unnest clauses when clarity drops",
      ],
      explanation:
        "Duyulan ifade: Nested Clauses — Unnest clauses when clarity drops..",
    },
    {
      id: "quiz-190-listen-6",
      subtopicId: "190-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Embedded",
      answer: "Embedded",
      acceptedAnswers: ["Embedded"],
      explanation: "Duyulan ifade: Embedded.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İç İçe Geçmiş Cümlecikler bölümünü pekiştiren quiz. Başarılar.",
};
