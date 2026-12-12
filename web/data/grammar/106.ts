import type { TopicContent } from "@/data/grammar/types";

export const topicContent106: TopicContent = {
  topicId: "106",
  level: "B2",
  title: "Karma Koşul Cümleleri",
  titleEng: "Mixed Conditionals",
  titleEx: "If I Had, I Would Be, Mixed Types",
  intro:
    "Bu bölümde farklı koşul türlerinin karıştığı **karma koşul cümlelerini** öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "106-1",
        title: "Karma Koşul Cümleleri",
        titleEn: "Mixed Conditionals",
        paragraphs: [
          "Klasik karma: geçmiş koşul + şimdiki sonuç **\\If I had studied medicine, I would be a doctor now.\\**",
          "Tersi: şimdiki koşul + geçmiş sonuç **\\If I were braver, I would have asked her out.\\**",
          "Zaman çizgisi karışık olsa da anlam net olmalı.",
          "Bir karma koşul cümlesi yaz ve Türkçe karşılığını kontrol et.",
        ],
        examplesTitle: "Karma koşullar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\If I had taken\\ the job, I \\would be\\ richer now.",
            tr: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
            note: "past → present",
          },
          {
            en: "\\If I were\\ better at maths, I \\would have passed\\.",
            tr: "Matematikte daha iyi olsaydım geçerdin.",
            note: "present → past",
          },
          {
            en: "\\If she hadn't missed\\ the train, she \\would be\\ here.",
            tr: "Treni kaçırmasaydı burada olurdu.",
            note: "karma",
          },
          {
            en: "\\If I spoke\\ French, I \\would have understood\\.",
            tr: "Fransızca konuşsaydım anlardım.",
            note: "second + third sonuç",
          },
          {
            en: "\\If he had saved\\ money, he \\could buy\\ a car now.",
            tr: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
            note: "could",
          },
          {
            en: "\\If they were\\ more careful, they \\wouldn't have lost\\ it.",
            tr: "Daha dikkatli olsalardı kaybetmezlerdi.",
            note: "karma zıtlık",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "106-mc-1",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I spoke French, I would have understood.",
        "If she hadn't missed the train, she would be here.",
        "If I were better at maths, I would have passed.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-mc-2",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Matematikte daha iyi olsaydım geçerdin." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I had taken the job, I would be richer now.",
        "If she hadn't missed the train, she would be here.",
        "If I were better at maths, I would have passed.",
        "If I spoke French, I would have understood.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: If I were better at maths, I would have passed..",
    },
    {
      id: "106-mc-3",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Treni kaçırmasaydı burada olurdu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If she hadn't missed the train, she would be here.",
        "If I spoke French, I would have understood.",
        "If I were better at maths, I would have passed.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If she hadn't missed the train, she would be here..",
    },
    {
      id: "106-mc-4",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Fransızca konuşsaydım anlardım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I were better at maths, I would have passed.",
        "If I spoke French, I would have understood.",
        "If she hadn't missed the train, she would be here.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If I spoke French, I would have understood..",
    },
    {
      id: "106-mc-5",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Para biriktirmiş olsaydı şimdi araba alabilirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If she hadn't missed the train, she would be here.",
        "If I were better at maths, I would have passed.",
        "If I had taken the job, I would be richer now.",
        "If he had saved money, he could buy a car now.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-mc-6",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Daha dikkatli olsalardı kaybetmezlerdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I were better at maths, I would have passed.",
        "If she hadn't missed the train, she would be here.",
        "If I had taken the job, I would be richer now.",
        "If they were more careful, they wouldn't have lost it.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "106-mc-7",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"If I had taken the job, I would be richer now." ne demektir?',
      options: [
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Matematikte daha iyi olsaydım geçerdin.",
        "Fransızca konuşsaydım anlardım.",
        "Treni kaçırmasaydı burada olurdu.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
    {
      id: "106-mc-8",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"If I were better at maths, I would have passed." ne demektir?',
      options: [
        "Fransızca konuşsaydım anlardım.",
        "Matematikte daha iyi olsaydım geçerdin.",
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Matematikte daha iyi olsaydım geçerdin..",
    },
    {
      id: "106-mc-9",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ne demektir?',
      options: [
        "Treni kaçırmasaydı burada olurdu.",
        "Fransızca konuşsaydım anlardım.",
        "Matematikte daha iyi olsaydım geçerdin.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Treni kaçırmasaydı burada olurdu..",
    },
    {
      id: "106-mc-10",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"If I spoke French, I would have understood." ne demektir?',
      options: [
        "Matematikte daha iyi olsaydım geçerdin.",
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Fransızca konuşsaydım anlardım.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Fransızca konuşsaydım anlardım..",
    },
    {
      id: "106-mc-11",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"If he had saved money, he could buy a car now." ne demektir?',
      options: [
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Treni kaçırmasaydı burada olurdu.",
        "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        "Matematikte daha iyi olsaydım geçerdin.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Para biriktirmiş olsaydı şimdi araba alabilirdi..",
    },
    {
      id: "106-mc-12",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ne demektir?',
      options: [
        "Matematikte daha iyi olsaydım geçerdin.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
        "Treni kaçırmasaydı burada olurdu.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Daha dikkatli olsalardı kaybetmezlerdi..",
    },
    {
      id: "106-mc-13",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." için doğru İngilizce hangisi?',
      options: [
        "If she hadn't missed the train, she would be here.",
        "If I had taken the job, I would be richer now.",
        "If I were better at maths, I would have passed.",
        "If I spoke French, I would have understood.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-mc-14",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Matematikte daha iyi olsaydım geçerdin." için doğru İngilizce hangisi?',
      options: [
        "If I spoke French, I would have understood.",
        "If she hadn't missed the train, she would be here.",
        "If I had taken the job, I would be richer now.",
        "If I were better at maths, I would have passed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If I were better at maths, I would have passed..",
    },
    {
      id: "106-mc-15",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Treni kaçırmasaydı burada olurdu." için doğru İngilizce hangisi?',
      options: [
        "If I had taken the job, I would be richer now.",
        "If I spoke French, I would have understood.",
        "If she hadn't missed the train, she would be here.",
        "If I were better at maths, I would have passed.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: If she hadn't missed the train, she would be here..",
    },
    {
      id: "106-mc-16",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"Fransızca konuşsaydım anlardım." için doğru İngilizce hangisi?',
      options: [
        "If I spoke French, I would have understood.",
        "If I were better at maths, I would have passed.",
        "If I had taken the job, I would be richer now.",
        "If she hadn't missed the train, she would be here.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If I spoke French, I would have understood..",
    },
    {
      id: "106-mc-17",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Para biriktirmiş olsaydı şimdi araba alabilirdi." için doğru İngilizce hangisi?',
      options: [
        "If I were better at maths, I would have passed.",
        "If she hadn't missed the train, she would be here.",
        "If I had taken the job, I would be richer now.",
        "If he had saved money, he could buy a car now.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-mc-18",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Daha dikkatli olsalardı kaybetmezlerdi." için doğru İngilizce hangisi?',
      options: [
        "If they were more careful, they wouldn't have lost it.",
        "If she hadn't missed the train, she would be here.",
        "If I were better at maths, I would have passed.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "106-mc-19",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If I had taken the job, I would be richer now." için Türkçesi hangisidir?',
      options: [
        "Matematikte daha iyi olsaydım geçerdin.",
        "Fransızca konuşsaydım anlardım.",
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
    {
      id: "106-mc-20",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If I were better at maths, I would have passed." için Türkçesi hangisidir?',
      options: [
        "Fransızca konuşsaydım anlardım.",
        "Matematikte daha iyi olsaydım geçerdin.",
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Matematikte daha iyi olsaydım geçerdin..",
    },
    {
      id: "106-mc-21",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If she hadn\'t missed the train, she would be here." için Türkçesi hangisidir?',
      options: [
        "Treni kaçırmasaydı burada olurdu.",
        "Matematikte daha iyi olsaydım geçerdin.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Fransızca konuşsaydım anlardım.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Treni kaçırmasaydı burada olurdu..",
    },
    {
      id: "106-mc-22",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If I spoke French, I would have understood." için Türkçesi hangisidir?',
      options: [
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Treni kaçırmasaydı burada olurdu.",
        "Fransızca konuşsaydım anlardım.",
        "Matematikte daha iyi olsaydım geçerdin.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Fransızca konuşsaydım anlardım..",
    },
    {
      id: "106-mc-23",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If he had saved money, he could buy a car now." için Türkçesi hangisidir?',
      options: [
        "Treni kaçırmasaydı burada olurdu.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Matematikte daha iyi olsaydım geçerdin.",
        "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Para biriktirmiş olsaydı şimdi araba alabilirdi..",
    },
    {
      id: "106-mc-24",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." için Türkçesi hangisidir?',
      options: [
        "Matematikte daha iyi olsaydım geçerdin.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Treni kaçırmasaydı burada olurdu.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Daha dikkatli olsalardı kaybetmezlerdi..",
    },
    {
      id: "106-mc-25",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I had taken the job, I would be richer now.",
        "If she hadn't missed the train, she would be here.",
        "If I were better at maths, I would have passed.",
        "If I spoke French, I would have understood.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If I had taken the job, I would be richer now..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "106-fb-1",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had taken the job, I would be richer now.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-fb-2",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I were _____ at maths, I would have passed.",
      answer: "better",
      acceptedAnswers: ["better"],
      explanation:
        "Tam cümle: If I were better at maths, I would have passed..",
    },
    {
      id: "106-fb-3",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If she hadn't _____ the train, she would be here.",
      answer: "missed",
      acceptedAnswers: ["missed", "MISSED"],
      explanation:
        "Tam cümle: If she hadn't missed the train, she would be here..",
    },
    {
      id: "106-fb-4",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I spoke French, I _____ have understood.",
      answer: "would",
      acceptedAnswers: ["would"],
      explanation: "Tam cümle: If I spoke French, I would have understood..",
    },
    {
      id: "106-fb-5",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had saved money, he could _____ a car now.",
      answer: "buy",
      acceptedAnswers: ["buy"],
      explanation: "Tam cümle: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-fb-6",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ they were more careful, they wouldn't have lost it.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation:
        "Tam cümle: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "106-fb-7",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had taken the job, I would be richer now.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-fb-8",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I were better at _____, I would have passed.",
      answer: "maths",
      acceptedAnswers: ["maths"],
      explanation:
        "Tam cümle: If I were better at maths, I would have passed..",
    },
    {
      id: "106-fb-9",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If she hadn't _____ the train, she would be here.",
      answer: "missed",
      acceptedAnswers: ["missed", "MISSED"],
      explanation:
        "Tam cümle: If she hadn't missed the train, she would be here..",
    },
    {
      id: "106-fb-10",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I spoke French, I would have _____.",
      answer: "understood",
      acceptedAnswers: ["understood"],
      explanation: "Tam cümle: If I spoke French, I would have understood..",
    },
    {
      id: "106-fb-11",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had saved money, he _____ buy a car now.",
      answer: "could",
      acceptedAnswers: ["could"],
      explanation: "Tam cümle: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-fb-12",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they were _____ careful, they wouldn't have lost it.",
      answer: "more",
      acceptedAnswers: ["more"],
      explanation:
        "Tam cümle: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "106-fb-13",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had taken the job, I would be richer now.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-fb-14",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I were better at maths, I _____ have passed.",
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Tam cümle: If I were better at maths, I would have passed..",
    },
    {
      id: "106-fb-15",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If she hadn't _____ the train, she would be here.",
      answer: "missed",
      acceptedAnswers: ["missed", "MISSED"],
      explanation:
        "Tam cümle: If she hadn't missed the train, she would be here..",
    },
    {
      id: "106-fb-16",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I spoke French, I would have understood.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I spoke French, I would have understood..",
    },
    {
      id: "106-fb-17",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had saved _____, he could buy a car now.",
      answer: "money",
      acceptedAnswers: ["money"],
      explanation: "Tam cümle: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-fb-18",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they were more _____, they wouldn't have lost it.",
      answer: "careful",
      acceptedAnswers: ["careful"],
      explanation:
        "Tam cümle: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "106-fb-19",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had taken the job, I would be richer now.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-fb-20",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I were better at maths, I would have _____.",
      answer: "passed",
      acceptedAnswers: ["passed"],
      explanation:
        "Tam cümle: If I were better at maths, I would have passed..",
    },
    {
      id: "106-fb-21",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If she hadn't _____ the train, she would be here.",
      answer: "missed",
      acceptedAnswers: ["missed", "MISSED"],
      explanation:
        "Tam cümle: If she hadn't missed the train, she would be here..",
    },
    {
      id: "106-fb-22",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I _____ French, I would have understood.",
      answer: "spoke",
      acceptedAnswers: ["spoke"],
      explanation: "Tam cümle: If I spoke French, I would have understood..",
    },
    {
      id: "106-fb-23",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had _____ money, he could buy a car now.",
      answer: "saved",
      acceptedAnswers: ["saved"],
      explanation: "Tam cümle: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-fb-24",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they were more careful, they _____ have lost it.",
      answer: "wouldn't",
      acceptedAnswers: ["wouldn't"],
      explanation:
        "Tam cümle: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "106-fb-25",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I had taken the job, I would be richer now.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I had taken the job, I would be richer now..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "106-tf-1",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
    {
      id: "106-tf-2",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I were better at maths, I would have passed." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Matematikte daha iyi olsaydım geçerdin.".',
    },
    {
      id: "106-tf-3",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ifadesinin Türkçesi "Treni kaçırmasaydı burada olurdu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni kaçırmasaydı burada olurdu..",
    },
    {
      id: "106-tf-4",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understood." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fransızca konuşsaydım anlardım.".',
    },
    {
      id: "106-tf-5",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could buy a car now." ifadesinin Türkçesi "Para biriktirmiş olsaydı şimdi araba alabilirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Para biriktirmiş olsaydı şimdi araba alabilirdi..",
    },
    {
      id: "106-tf-6",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha dikkatli olsalardı kaybetmezlerdi.".',
    },
    {
      id: "106-tf-7",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
    {
      id: "106-tf-8",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I were better at maths, I would have passed." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Matematikte daha iyi olsaydım geçerdin.".',
    },
    {
      id: "106-tf-9",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ifadesinin Türkçesi "Treni kaçırmasaydı burada olurdu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni kaçırmasaydı burada olurdu..",
    },
    {
      id: "106-tf-10",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understood." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fransızca konuşsaydım anlardım.".',
    },
    {
      id: "106-tf-11",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could buy a car now." ifadesinin Türkçesi "Para biriktirmiş olsaydı şimdi araba alabilirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Para biriktirmiş olsaydı şimdi araba alabilirdi..",
    },
    {
      id: "106-tf-12",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha dikkatli olsalardı kaybetmezlerdi.".',
    },
    {
      id: "106-tf-13",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
    {
      id: "106-tf-14",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I were better at maths, I would have passed." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Matematikte daha iyi olsaydım geçerdin.".',
    },
    {
      id: "106-tf-15",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ifadesinin Türkçesi "Treni kaçırmasaydı burada olurdu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni kaçırmasaydı burada olurdu..",
    },
    {
      id: "106-tf-16",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understood." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fransızca konuşsaydım anlardım.".',
    },
    {
      id: "106-tf-17",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could buy a car now." ifadesinin Türkçesi "Para biriktirmiş olsaydı şimdi araba alabilirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Para biriktirmiş olsaydı şimdi araba alabilirdi..",
    },
    {
      id: "106-tf-18",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha dikkatli olsalardı kaybetmezlerdi.".',
    },
    {
      id: "106-tf-19",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
    {
      id: "106-tf-20",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I were better at maths, I would have passed." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Matematikte daha iyi olsaydım geçerdin.".',
    },
    {
      id: "106-tf-21",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ifadesinin Türkçesi "Treni kaçırmasaydı burada olurdu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Treni kaçırmasaydı burada olurdu..",
    },
    {
      id: "106-tf-22",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understood." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Fransızca konuşsaydım anlardım.".',
    },
    {
      id: "106-tf-23",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could buy a car now." ifadesinin Türkçesi "Para biriktirmiş olsaydı şimdi araba alabilirdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Para biriktirmiş olsaydı şimdi araba alabilirdi..",
    },
    {
      id: "106-tf-24",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Daha dikkatli olsalardı kaybetmezlerdi.".',
    },
    {
      id: "106-tf-25",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İşi kabul etmiş olsaydım şimdi daha zengin olurdum..",
    },
  ],
  exercisesMatching: [
    {
      id: "106-match-1",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke",
          right: "Fransızca konuşsaydım anlardım.",
        },
      ],
    },
    {
      id: "106-match-2",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-3",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
      ],
    },
    {
      id: "106-match-4",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I had taken",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
      ],
    },
    {
      id: "106-match-5",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
      ],
    },
    {
      id: "106-match-6",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I had taken",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
      ],
    },
    {
      id: "106-match-7",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke",
          right: "Fransızca konuşsaydım anlardım.",
        },
      ],
    },
    {
      id: "106-match-8",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-9",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
      ],
    },
    {
      id: "106-match-10",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I had taken",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
      ],
    },
    {
      id: "106-match-11",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
      ],
    },
    {
      id: "106-match-12",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If they were more careful, they wouldn't have lost it.",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
        {
          left: "If I had taken",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
      ],
    },
    {
      id: "106-match-13",
      subtopicId: "106-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If I had taken the job, I would be richer now.",
          right: "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        },
        {
          left: "If I were",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke",
          right: "Fransızca konuşsaydım anlardım.",
        },
      ],
    },
    {
      id: "106-match-14",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "If I were better at maths, I would have passed.",
          right: "Matematikte daha iyi olsaydım geçerdin.",
        },
        {
          left: "If she hadn't missed",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke French, I would have understood.",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
      ],
    },
    {
      id: "106-match-15",
      subtopicId: "106-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If she hadn't missed the train, she would be here.",
          right: "Treni kaçırmasaydı burada olurdu.",
        },
        {
          left: "If I spoke",
          right: "Fransızca konuşsaydım anlardım.",
        },
        {
          left: "If he had saved money, he could buy a car now.",
          right: "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        },
        {
          left: "If they were",
          right: "Daha dikkatli olsalardı kaybetmezlerdi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "106-cw-1",
      subtopicId: "106-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "IF",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "TAKEN",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "JOB",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "WOULD",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "RICHER",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "NOW",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." karşılığındaki kelime',
          answer: "IFIHADTAKEN",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Matematikte daha iyi olsaydım geçerdin." karşılığındaki kelime',
          answer: "BETTER",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Matematikte daha iyi olsaydım geçerdin." karşılığındaki kelime',
          answer: "MATHS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Matematikte daha iyi olsaydım geçerdin." karşılığındaki kelime',
          answer: "PASSED",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Matematikte daha iyi olsaydım geçerdin." karşılığındaki kelime',
          answer: "IFIWERE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Treni kaçırmasaydı burada olurdu." karşılığındaki kelime',
          answer: "HADNT",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Treni kaçırmasaydı burada olurdu." karşılığındaki kelime',
          answer: "MISSED",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Treni kaçırmasaydı burada olurdu." karşılığındaki kelime',
          answer: "TRAIN",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Treni kaçırmasaydı burada olurdu." karşılığındaki kelime',
          answer: "HERE",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "106-listen-1",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "if i had taken the job, i would be richer now.",
        "If I had taken the job, I would be richer now",
      ],
      explanation:
        "Duyulan ifade: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-listen-2",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If I were better at maths, I would have passed.",
      answer: "If I were better at maths, I would have passed.",
      acceptedAnswers: [
        "If I were better at maths, I would have passed.",
        "if i were better at maths, i would have passed.",
        "If I were better at maths, I would have passed",
      ],
      explanation:
        "Duyulan ifade: If I were better at maths, I would have passed..",
    },
    {
      id: "106-listen-3",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If she hadn't missed",
      answer: "If she hadn't missed",
      acceptedAnswers: ["If she hadn't missed", "if she hadn't missed"],
      explanation: "Duyulan ifade: If she hadn't missed.",
    },
    {
      id: "106-listen-4",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I spoke French, I would have understood.",
      answer: "If I spoke French, I would have understood.",
      acceptedAnswers: [
        "If I spoke French, I would have understood.",
        "if i spoke french, i would have understood.",
        "If I spoke French, I would have understood",
      ],
      explanation:
        "Duyulan ifade: If I spoke French, I would have understood..",
    },
    {
      id: "106-listen-5",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had saved money, he could buy a car now.",
      answer: "If he had saved money, he could buy a car now.",
      acceptedAnswers: [
        "If he had saved money, he could buy a car now.",
        "if he had saved money, he could buy a car now.",
        "If he had saved money, he could buy a car now",
      ],
      explanation:
        "Duyulan ifade: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-listen-6",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they were",
      answer: "If they were",
      acceptedAnswers: ["If they were", "if they were"],
      explanation: "Duyulan ifade: If they were.",
    },
    {
      id: "106-listen-7",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "if i had taken the job, i would be richer now.",
        "If I had taken the job, I would be richer now",
      ],
      explanation:
        "Duyulan ifade: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-listen-8",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If I were better at maths, I would have passed.",
      answer: "If I were better at maths, I would have passed.",
      acceptedAnswers: [
        "If I were better at maths, I would have passed.",
        "if i were better at maths, i would have passed.",
        "If I were better at maths, I would have passed",
      ],
      explanation:
        "Duyulan ifade: If I were better at maths, I would have passed..",
    },
    {
      id: "106-listen-9",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If she hadn't missed",
      answer: "If she hadn't missed",
      acceptedAnswers: ["If she hadn't missed", "if she hadn't missed"],
      explanation: "Duyulan ifade: If she hadn't missed.",
    },
    {
      id: "106-listen-10",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I spoke French, I would have understood.",
      answer: "If I spoke French, I would have understood.",
      acceptedAnswers: [
        "If I spoke French, I would have understood.",
        "if i spoke french, i would have understood.",
        "If I spoke French, I would have understood",
      ],
      explanation:
        "Duyulan ifade: If I spoke French, I would have understood..",
    },
    {
      id: "106-listen-11",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had saved money, he could buy a car now.",
      answer: "If he had saved money, he could buy a car now.",
      acceptedAnswers: [
        "If he had saved money, he could buy a car now.",
        "if he had saved money, he could buy a car now.",
        "If he had saved money, he could buy a car now",
      ],
      explanation:
        "Duyulan ifade: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-listen-12",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they were",
      answer: "If they were",
      acceptedAnswers: ["If they were", "if they were"],
      explanation: "Duyulan ifade: If they were.",
    },
    {
      id: "106-listen-13",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "if i had taken the job, i would be richer now.",
        "If I had taken the job, I would be richer now",
      ],
      explanation:
        "Duyulan ifade: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-listen-14",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If I were better at maths, I would have passed.",
      answer: "If I were better at maths, I would have passed.",
      acceptedAnswers: [
        "If I were better at maths, I would have passed.",
        "if i were better at maths, i would have passed.",
        "If I were better at maths, I would have passed",
      ],
      explanation:
        "Duyulan ifade: If I were better at maths, I would have passed..",
    },
    {
      id: "106-listen-15",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If she hadn't missed",
      answer: "If she hadn't missed",
      acceptedAnswers: ["If she hadn't missed", "if she hadn't missed"],
      explanation: "Duyulan ifade: If she hadn't missed.",
    },
    {
      id: "106-listen-16",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I spoke French, I would have understood.",
      answer: "If I spoke French, I would have understood.",
      acceptedAnswers: [
        "If I spoke French, I would have understood.",
        "if i spoke french, i would have understood.",
        "If I spoke French, I would have understood",
      ],
      explanation:
        "Duyulan ifade: If I spoke French, I would have understood..",
    },
    {
      id: "106-listen-17",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had saved money, he could buy a car now.",
      answer: "If he had saved money, he could buy a car now.",
      acceptedAnswers: [
        "If he had saved money, he could buy a car now.",
        "if he had saved money, he could buy a car now.",
        "If he had saved money, he could buy a car now",
      ],
      explanation:
        "Duyulan ifade: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-listen-18",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they were",
      answer: "If they were",
      acceptedAnswers: ["If they were", "if they were"],
      explanation: "Duyulan ifade: If they were.",
    },
    {
      id: "106-listen-19",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "if i had taken the job, i would be richer now.",
        "If I had taken the job, I would be richer now",
      ],
      explanation:
        "Duyulan ifade: If I had taken the job, I would be richer now..",
    },
    {
      id: "106-listen-20",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If I were better at maths, I would have passed.",
      answer: "If I were better at maths, I would have passed.",
      acceptedAnswers: [
        "If I were better at maths, I would have passed.",
        "if i were better at maths, i would have passed.",
        "If I were better at maths, I would have passed",
      ],
      explanation:
        "Duyulan ifade: If I were better at maths, I would have passed..",
    },
    {
      id: "106-listen-21",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If she hadn't missed",
      answer: "If she hadn't missed",
      acceptedAnswers: ["If she hadn't missed", "if she hadn't missed"],
      explanation: "Duyulan ifade: If she hadn't missed.",
    },
    {
      id: "106-listen-22",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I spoke French, I would have understood.",
      answer: "If I spoke French, I would have understood.",
      acceptedAnswers: [
        "If I spoke French, I would have understood.",
        "if i spoke french, i would have understood.",
        "If I spoke French, I would have understood",
      ],
      explanation:
        "Duyulan ifade: If I spoke French, I would have understood..",
    },
    {
      id: "106-listen-23",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had saved money, he could buy a car now.",
      answer: "If he had saved money, he could buy a car now.",
      acceptedAnswers: [
        "If he had saved money, he could buy a car now.",
        "if he had saved money, he could buy a car now.",
        "If he had saved money, he could buy a car now",
      ],
      explanation:
        "Duyulan ifade: If he had saved money, he could buy a car now..",
    },
    {
      id: "106-listen-24",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they were",
      answer: "If they were",
      acceptedAnswers: ["If they were", "if they were"],
      explanation: "Duyulan ifade: If they were.",
    },
    {
      id: "106-listen-25",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "if i had taken the job, i would be richer now.",
        "If I had taken the job, I would be richer now",
      ],
      explanation:
        "Duyulan ifade: If I had taken the job, I would be richer now..",
    },
  ],
  quiz: [
    {
      id: "quiz-106-mc-1",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Fransızca konuşsaydım anlardım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If they were more careful, they wouldn't have lost it.",
        "If I spoke French, I would have understood.",
        "If he had saved money, he could buy a car now.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: If I spoke French, I would have understood..",
    },
    {
      id: "quiz-106-mc-2",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Para biriktirmiş olsaydı şimdi araba alabilirdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If he had saved money, he could buy a car now.",
        "If I had taken the job, I would be richer now.",
        "If I spoke French, I would have understood.",
        "If they were more careful, they wouldn't have lost it.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If he had saved money, he could buy a car now..",
    },
    {
      id: "quiz-106-mc-3",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Daha dikkatli olsalardı kaybetmezlerdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If he had saved money, he could buy a car now.",
        "If I spoke French, I would have understood.",
        "If I had taken the job, I would be richer now.",
        "If they were more careful, they wouldn't have lost it.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "quiz-106-mc-4",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"İşi kabul etmiş olsaydım şimdi daha zengin olurdum." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I spoke French, I would have understood.",
        "If they were more careful, they wouldn't have lost it.",
        "If he had saved money, he could buy a car now.",
        "If I had taken the job, I would be richer now.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: If I had taken the job, I would be richer now..",
    },
    {
      id: "quiz-106-mc-5",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Matematikte daha iyi olsaydım geçerdin." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If I were better at maths, I would have passed.",
        "If they were more careful, they wouldn't have lost it.",
        "If I spoke French, I would have understood.",
        "If he had saved money, he could buy a car now.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: If I were better at maths, I would have passed..",
    },
    {
      id: "quiz-106-mc-6",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt:
        '"Treni kaçırmasaydı burada olurdu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If they were more careful, they wouldn't have lost it.",
        "If he had saved money, he could buy a car now.",
        "If she hadn't missed the train, she would be here.",
        "If I spoke French, I would have understood.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: If she hadn't missed the train, she would be here..",
    },
    {
      id: "quiz-106-mc-7",
      subtopicId: "106-1",
      type: "multiple_choice",
      prompt: '"If I spoke French, I would have understood." ne demektir?',
      options: [
        "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.",
        "Para biriktirmiş olsaydı şimdi araba alabilirdi.",
        "Daha dikkatli olsalardı kaybetmezlerdi.",
        "Fransızca konuşsaydım anlardım.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Fransızca konuşsaydım anlardım..",
    },
    {
      id: "quiz-106-fb-1",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ I spoke French, I would have understood.",
      answer: "If",
      acceptedAnswers: ["If", "if"],
      explanation: "Tam cümle: If I spoke French, I would have understood..",
    },
    {
      id: "quiz-106-fb-2",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If he had _____ money, he could buy a car now.",
      answer: "saved",
      acceptedAnswers: ["saved"],
      explanation: "Tam cümle: If he had saved money, he could buy a car now..",
    },
    {
      id: "quiz-106-fb-3",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If they were more _____, they wouldn't have lost it.",
      answer: "careful",
      acceptedAnswers: ["careful"],
      explanation:
        "Tam cümle: If they were more careful, they wouldn't have lost it..",
    },
    {
      id: "quiz-106-fb-4",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I had taken the job, I _____ be richer now.",
      answer: "would",
      acceptedAnswers: ["would"],
      explanation: "Tam cümle: If I had taken the job, I would be richer now..",
    },
    {
      id: "quiz-106-fb-5",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If I were braver, I would have asked her _____.",
      answer: "out",
      acceptedAnswers: ["out"],
      explanation: "Tam cümle: If I were braver, I would have asked her out..",
    },
    {
      id: "quiz-106-fb-6",
      subtopicId: "106-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: If she hadn't missed the train, she would be _____.",
      answer: "here",
      acceptedAnswers: ["here"],
      explanation:
        "Tam cümle: If she hadn't missed the train, she would be here..",
    },
    {
      id: "quiz-106-tf-1",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I spoke French, I would have understood." ifadesinin Türkçesi "Fransızca konuşsaydım anlardım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Fransızca konuşsaydım anlardım..",
    },
    {
      id: "quiz-106-tf-2",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If he had saved money, he could buy a car now." ifadesinin Türkçesi "Fransızca konuşsaydım anlardım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Para biriktirmiş olsaydı şimdi araba alabilirdi.".',
    },
    {
      id: "quiz-106-tf-3",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If they were more careful, they wouldn\'t have lost it." ifadesinin Türkçesi "Daha dikkatli olsalardı kaybetmezlerdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Daha dikkatli olsalardı kaybetmezlerdi..",
    },
    {
      id: "quiz-106-tf-4",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I had taken the job, I would be richer now." ifadesinin Türkçesi "Fransızca konuşsaydım anlardım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İşi kabul etmiş olsaydım şimdi daha zengin olurdum.".',
    },
    {
      id: "quiz-106-tf-5",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If I were better at maths, I would have passed." ifadesinin Türkçesi "Matematikte daha iyi olsaydım geçerdin.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Matematikte daha iyi olsaydım geçerdin..",
    },
    {
      id: "quiz-106-tf-6",
      subtopicId: "106-1",
      type: "true_false",
      prompt:
        '"If she hadn\'t missed the train, she would be here." ifadesinin Türkçesi "Fransızca konuşsaydım anlardım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Treni kaçırmasaydı burada olurdu.".',
    },
    {
      id: "quiz-106-listen-1",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I spoke French, I would have understood.",
      answer: "If I spoke French, I would have understood.",
      acceptedAnswers: [
        "If I spoke French, I would have understood.",
        "if i spoke french, i would have understood.",
        "If I spoke French, I would have understood",
      ],
      explanation:
        "Duyulan ifade: If I spoke French, I would have understood..",
    },
    {
      id: "quiz-106-listen-2",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If he had saved money, he could buy a car now.",
      answer: "If he had saved money, he could buy a car now.",
      acceptedAnswers: [
        "If he had saved money, he could buy a car now.",
        "if he had saved money, he could buy a car now.",
        "If he had saved money, he could buy a car now",
      ],
      explanation:
        "Duyulan ifade: If he had saved money, he could buy a car now..",
    },
    {
      id: "quiz-106-listen-3",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If they were",
      answer: "If they were",
      acceptedAnswers: ["If they were", "if they were"],
      explanation: "Duyulan ifade: If they were.",
    },
    {
      id: "quiz-106-listen-4",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If I had taken the job, I would be richer now.",
      answer: "If I had taken the job, I would be richer now.",
      acceptedAnswers: [
        "If I had taken the job, I would be richer now.",
        "if i had taken the job, i would be richer now.",
        "If I had taken the job, I would be richer now",
      ],
      explanation:
        "Duyulan ifade: If I had taken the job, I would be richer now..",
    },
    {
      id: "quiz-106-listen-5",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "If I were better at maths, I would have passed.",
      answer: "If I were better at maths, I would have passed.",
      acceptedAnswers: [
        "If I were better at maths, I would have passed.",
        "if i were better at maths, i would have passed.",
        "If I were better at maths, I would have passed",
      ],
      explanation:
        "Duyulan ifade: If I were better at maths, I would have passed..",
    },
    {
      id: "quiz-106-listen-6",
      subtopicId: "106-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "If she hadn't missed",
      answer: "If she hadn't missed",
      acceptedAnswers: ["If she hadn't missed", "if she hadn't missed"],
      explanation: "Duyulan ifade: If she hadn't missed.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Karma Koşul Cümleleri bölümünü pekiştiren quiz. Başarılar.",
};
