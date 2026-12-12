import type { TopicContent } from "@/data/grammar/types";

export const topicContent207: TopicContent = {
  topicId: "207",
  level: "C2",
  title: "İleri Noktalama ve Üslup",
  titleEng: "Advanced Punctuation and Style",
  titleEx: "Punctuation, Style, Typography",
  intro:
    "Bu bölümde **İleri Noktalama ve Üslup** bölümünde **\\Punctuation\\**, **\\Style\\**, **\\Typography\\** kullanarak noktalama ile anlam ve ritmi öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "207-1",
        title: "İleri Noktalama ve Üslup",
        titleEn: "Advanced Punctuation and Style",
        paragraphs: [
          "**İleri Noktalama ve Üslup** ****\\Punctuation\\**, **\\Style\\**, **\\Typography\\**** anlamı netleştiren işaretlerle cümle ritmini kurar.",
          "**\\Semicolon\\** yakın cümleleri bağlar. **\\Colon\\** liste ve açıklama açar. **\\Dash\\** ara düşünce ekler.",
          "**\\Parentheses\\** yan bilgi verir. **\\Typography\\** ve **\\Style\\** yazı tipi ile birlikte okunabilirliği etkiler.",
          "Aynı paragrafı üç kez düzenle: biri **\\Punctuation\\**, biri **\\colon\\**, biri **\\dash\\** ile.",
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
            en: "\\Punctuation\\ guides the reader's breathing.",
            tr: "Noktalama okuyucunun nefesini yönetir.",
            note: "Punctuation",
          },
          {
            en: "Wrong \\punctuation\\ can change legal meaning.",
            tr: "Yanlış noktalama hukuki anlamı değiştirebilir.",
            note: "Punctuation",
          },
          {
            en: "\\Style\\ is choice, not accident.",
            tr: "Üslup kaza değil seçimdir.",
            note: "Style",
          },
          {
            en: "Match \\style\\ to genre and audience.",
            tr: "Üslubu tür ve kitleye uydur.",
            note: "Style",
          },
          {
            en: "\\Typography\\ affects how formal a page feels.",
            tr: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
            note: "Typography",
          },
          {
            en: "Consistent \\typography\\ improves readability.",
            tr: "Tutarlı tipografi okunabilirliği artırır.",
            note: "Typography",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "207-mc-1",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Noktalama okuyucunun nefesini yönetir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wrong punctuation can change legal meaning.",
        "Match style to genre and audience.",
        "Style is choice, not accident.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-mc-2",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Yanlış noktalama hukuki anlamı değiştirebilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Match style to genre and audience.",
        "Punctuation guides the reader's breathing.",
        "Style is choice, not accident.",
        "Wrong punctuation can change legal meaning.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-mc-3",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Üslup kaza değil seçimdir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Match style to genre and audience.",
        "Style is choice, not accident.",
        "Punctuation guides the reader's breathing.",
        "Wrong punctuation can change legal meaning.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Style is choice, not accident..",
    },
    {
      id: "207-mc-4",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Üslubu tür ve kitleye uydur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wrong punctuation can change legal meaning.",
        "Style is choice, not accident.",
        "Match style to genre and audience.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Match style to genre and audience..",
    },
    {
      id: "207-mc-5",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Style is choice, not accident.",
        "Wrong punctuation can change legal meaning.",
        "Typography affects how formal a page feels.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Typography affects how formal a page feels..",
    },
    {
      id: "207-mc-6",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Tutarlı tipografi okunabilirliği artırır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Style is choice, not accident.",
        "Punctuation guides the reader's breathing.",
        "Wrong punctuation can change legal meaning.",
        "Consistent typography improves readability.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Consistent typography improves readability..",
    },
    {
      id: "207-mc-7",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Punctuation guides the reader\'s breathing." ne demektir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslubu tür ve kitleye uydur.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Noktalama okuyucunun nefesini yönetir..",
    },
    {
      id: "207-mc-8",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Wrong punctuation can change legal meaning." ne demektir?',
      options: [
        "Üslubu tür ve kitleye uydur.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslup kaza değil seçimdir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Yanlış noktalama hukuki anlamı değiştirebilir..",
    },
    {
      id: "207-mc-9",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Style is choice, not accident." ne demektir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Üslubu tür ve kitleye uydur.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Üslup kaza değil seçimdir..",
    },
    {
      id: "207-mc-10",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Match style to genre and audience." ne demektir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Üslubu tür ve kitleye uydur.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Üslubu tür ve kitleye uydur..",
    },
    {
      id: "207-mc-11",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Typography affects how formal a page feels." ne demektir?',
      options: [
        "Noktalama okuyucunun nefesini yönetir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslup kaza değil seçimdir.",
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler..",
    },
    {
      id: "207-mc-12",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Consistent typography improves readability." ne demektir?',
      options: [
        "Tutarlı tipografi okunabilirliği artırır.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslup kaza değil seçimdir.",
        "Noktalama okuyucunun nefesini yönetir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Tutarlı tipografi okunabilirliği artırır..",
    },
    {
      id: "207-mc-13",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Noktalama okuyucunun nefesini yönetir." için doğru İngilizce hangisi?',
      options: [
        "Match style to genre and audience.",
        "Punctuation guides the reader's breathing.",
        "Wrong punctuation can change legal meaning.",
        "Style is choice, not accident.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-mc-14",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Yanlış noktalama hukuki anlamı değiştirebilir." için doğru İngilizce hangisi?',
      options: [
        "Wrong punctuation can change legal meaning.",
        "Punctuation guides the reader's breathing.",
        "Match style to genre and audience.",
        "Style is choice, not accident.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-mc-15",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Üslup kaza değil seçimdir." için doğru İngilizce hangisi?',
      options: [
        "Style is choice, not accident.",
        "Wrong punctuation can change legal meaning.",
        "Match style to genre and audience.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Style is choice, not accident..",
    },
    {
      id: "207-mc-16",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Üslubu tür ve kitleye uydur." için doğru İngilizce hangisi?',
      options: [
        "Wrong punctuation can change legal meaning.",
        "Match style to genre and audience.",
        "Style is choice, not accident.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Match style to genre and audience..",
    },
    {
      id: "207-mc-17",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler." için doğru İngilizce hangisi?',
      options: [
        "Punctuation guides the reader's breathing.",
        "Typography affects how formal a page feels.",
        "Style is choice, not accident.",
        "Wrong punctuation can change legal meaning.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Typography affects how formal a page feels..",
    },
    {
      id: "207-mc-18",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Tutarlı tipografi okunabilirliği artırır." için doğru İngilizce hangisi?',
      options: [
        "Consistent typography improves readability.",
        "Punctuation guides the reader's breathing.",
        "Wrong punctuation can change legal meaning.",
        "Style is choice, not accident.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Consistent typography improves readability..",
    },
    {
      id: "207-mc-19",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Punctuation guides the reader\'s breathing." için Türkçesi hangisidir?',
      options: [
        "Noktalama okuyucunun nefesini yönetir.",
        "Üslup kaza değil seçimdir.",
        "Üslubu tür ve kitleye uydur.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Noktalama okuyucunun nefesini yönetir..",
    },
    {
      id: "207-mc-20",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Wrong punctuation can change legal meaning." için Türkçesi hangisidir?',
      options: [
        "Noktalama okuyucunun nefesini yönetir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslubu tür ve kitleye uydur.",
        "Üslup kaza değil seçimdir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Yanlış noktalama hukuki anlamı değiştirebilir..",
    },
    {
      id: "207-mc-21",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Style is choice, not accident." için Türkçesi hangisidir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Üslubu tür ve kitleye uydur.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Üslup kaza değil seçimdir..",
    },
    {
      id: "207-mc-22",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Match style to genre and audience." için Türkçesi hangisidir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Üslubu tür ve kitleye uydur.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Üslubu tür ve kitleye uydur..",
    },
    {
      id: "207-mc-23",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Typography affects how formal a page feels." için Türkçesi hangisidir?',
      options: [
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Üslup kaza değil seçimdir.",
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler..",
    },
    {
      id: "207-mc-24",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Consistent typography improves readability." için Türkçesi hangisidir?',
      options: [
        "Noktalama okuyucunun nefesini yönetir.",
        "Tutarlı tipografi okunabilirliği artırır.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslup kaza değil seçimdir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Tutarlı tipografi okunabilirliği artırır..",
    },
    {
      id: "207-mc-25",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Noktalama okuyucunun nefesini yönetir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Punctuation guides the reader's breathing.",
        "Wrong punctuation can change legal meaning.",
        "Style is choice, not accident.",
        "Match style to genre and audience.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Punctuation guides the reader's breathing..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "207-fb-1",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ guides the reader's breathing.",
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-fb-2",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wrong _____ can change legal meaning.",
      answer: "punctuation",
      acceptedAnswers: ["punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-fb-3",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ is choice, not accident.",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Tam cümle: Style is choice, not accident..",
    },
    {
      id: "207-fb-4",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Match _____ to genre and audience.",
      answer: "style",
      acceptedAnswers: ["style"],
      explanation: "Tam cümle: Match style to genre and audience..",
    },
    {
      id: "207-fb-5",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ affects how formal a page feels.",
      answer: "Typography",
      acceptedAnswers: ["Typography"],
      explanation: "Tam cümle: Typography affects how formal a page feels..",
    },
    {
      id: "207-fb-6",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Consistent _____ improves readability.",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Tam cümle: Consistent typography improves readability..",
    },
    {
      id: "207-fb-7",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ guides the reader's breathing.",
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-fb-8",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wrong _____ can change legal meaning.",
      answer: "punctuation",
      acceptedAnswers: ["punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-fb-9",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ is choice, not accident.",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Tam cümle: Style is choice, not accident..",
    },
    {
      id: "207-fb-10",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Match _____ to genre and audience.",
      answer: "style",
      acceptedAnswers: ["style"],
      explanation: "Tam cümle: Match style to genre and audience..",
    },
    {
      id: "207-fb-11",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ affects how formal a page feels.",
      answer: "Typography",
      acceptedAnswers: ["Typography"],
      explanation: "Tam cümle: Typography affects how formal a page feels..",
    },
    {
      id: "207-fb-12",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Consistent _____ improves readability.",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Tam cümle: Consistent typography improves readability..",
    },
    {
      id: "207-fb-13",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ guides the reader's breathing.",
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-fb-14",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wrong _____ can change legal meaning.",
      answer: "punctuation",
      acceptedAnswers: ["punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-fb-15",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ is choice, not accident.",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Tam cümle: Style is choice, not accident..",
    },
    {
      id: "207-fb-16",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Match _____ to genre and audience.",
      answer: "style",
      acceptedAnswers: ["style"],
      explanation: "Tam cümle: Match style to genre and audience..",
    },
    {
      id: "207-fb-17",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ affects how formal a page feels.",
      answer: "Typography",
      acceptedAnswers: ["Typography"],
      explanation: "Tam cümle: Typography affects how formal a page feels..",
    },
    {
      id: "207-fb-18",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Consistent _____ improves readability.",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Tam cümle: Consistent typography improves readability..",
    },
    {
      id: "207-fb-19",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ guides the reader's breathing.",
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-fb-20",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wrong _____ can change legal meaning.",
      answer: "punctuation",
      acceptedAnswers: ["punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-fb-21",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ is choice, not accident.",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Tam cümle: Style is choice, not accident..",
    },
    {
      id: "207-fb-22",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Match _____ to genre and audience.",
      answer: "style",
      acceptedAnswers: ["style"],
      explanation: "Tam cümle: Match style to genre and audience..",
    },
    {
      id: "207-fb-23",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ affects how formal a page feels.",
      answer: "Typography",
      acceptedAnswers: ["Typography"],
      explanation: "Tam cümle: Typography affects how formal a page feels..",
    },
    {
      id: "207-fb-24",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Consistent _____ improves readability.",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Tam cümle: Consistent typography improves readability..",
    },
    {
      id: "207-fb-25",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ guides the reader's breathing.",
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Punctuation guides the reader's breathing..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "207-tf-1",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Noktalama okuyucunun nefesini yönetir..",
    },
    {
      id: "207-tf-2",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Wrong punctuation can change legal meaning." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yanlış noktalama hukuki anlamı değiştirebilir.".',
    },
    {
      id: "207-tf-3",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi "Üslup kaza değil seçimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Üslup kaza değil seçimdir..",
    },
    {
      id: "207-tf-4",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üslubu tür ve kitleye uydur.".',
    },
    {
      id: "207-tf-5",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Typography affects how formal a page feels." ifadesinin Türkçesi "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler..",
    },
    {
      id: "207-tf-6",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Consistent typography improves readability." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Tutarlı tipografi okunabilirliği artırır.".',
    },
    {
      id: "207-tf-7",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Noktalama okuyucunun nefesini yönetir..",
    },
    {
      id: "207-tf-8",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Wrong punctuation can change legal meaning." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yanlış noktalama hukuki anlamı değiştirebilir.".',
    },
    {
      id: "207-tf-9",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi "Üslup kaza değil seçimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Üslup kaza değil seçimdir..",
    },
    {
      id: "207-tf-10",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üslubu tür ve kitleye uydur.".',
    },
    {
      id: "207-tf-11",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Typography affects how formal a page feels." ifadesinin Türkçesi "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler..",
    },
    {
      id: "207-tf-12",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Consistent typography improves readability." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Tutarlı tipografi okunabilirliği artırır.".',
    },
    {
      id: "207-tf-13",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Noktalama okuyucunun nefesini yönetir..",
    },
    {
      id: "207-tf-14",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Wrong punctuation can change legal meaning." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yanlış noktalama hukuki anlamı değiştirebilir.".',
    },
    {
      id: "207-tf-15",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi "Üslup kaza değil seçimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Üslup kaza değil seçimdir..",
    },
    {
      id: "207-tf-16",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üslubu tür ve kitleye uydur.".',
    },
    {
      id: "207-tf-17",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Typography affects how formal a page feels." ifadesinin Türkçesi "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler..",
    },
    {
      id: "207-tf-18",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Consistent typography improves readability." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Tutarlı tipografi okunabilirliği artırır.".',
    },
    {
      id: "207-tf-19",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Noktalama okuyucunun nefesini yönetir..",
    },
    {
      id: "207-tf-20",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Wrong punctuation can change legal meaning." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yanlış noktalama hukuki anlamı değiştirebilir.".',
    },
    {
      id: "207-tf-21",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi "Üslup kaza değil seçimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Üslup kaza değil seçimdir..",
    },
    {
      id: "207-tf-22",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üslubu tür ve kitleye uydur.".',
    },
    {
      id: "207-tf-23",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Typography affects how formal a page feels." ifadesinin Türkçesi "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler..",
    },
    {
      id: "207-tf-24",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Consistent typography improves readability." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Tutarlı tipografi okunabilirliği artırır.".',
    },
    {
      id: "207-tf-25",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi "Noktalama okuyucunun nefesini yönetir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Noktalama okuyucunun nefesini yönetir..",
    },
  ],
  exercisesMatching: [
    {
      id: "207-match-1",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "punctuation",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "style",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "207-match-2",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
      ],
    },
    {
      id: "207-match-3",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "style",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "typography",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
      ],
    },
    {
      id: "207-match-4",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Punctuation",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
      ],
    },
    {
      id: "207-match-5",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "typography",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "punctuation",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
    {
      id: "207-match-6",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Punctuation",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style",
          right: "Üslup kaza değil seçimdir.",
        },
      ],
    },
    {
      id: "207-match-7",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "punctuation",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "style",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "207-match-8",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
      ],
    },
    {
      id: "207-match-9",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "style",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "typography",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
      ],
    },
    {
      id: "207-match-10",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Punctuation",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
      ],
    },
    {
      id: "207-match-11",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "typography",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "punctuation",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
    {
      id: "207-match-12",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Punctuation",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style",
          right: "Üslup kaza değil seçimdir.",
        },
      ],
    },
    {
      id: "207-match-13",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "punctuation",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "style",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "207-match-14",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Style",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
      ],
    },
    {
      id: "207-match-15",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "style",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "typography",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "207-cw-1",
      subtopicId: "207-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Noktalama okuyucunun nefesini yönetir." karşılığındaki kelime',
          answer: "PUNCTUATION",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Noktalama okuyucunun nefesini yönetir." karşılığındaki kelime',
          answer: "GUIDES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Noktalama okuyucunun nefesini yönetir." karşılığındaki kelime',
          answer: "READERS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Noktalama okuyucunun nefesini yönetir." karşılığındaki kelime',
          answer: "BREATHING",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Yanlış noktalama hukuki anlamı değiştirebilir." karşılığındaki kelime',
          answer: "WRONG",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yanlış noktalama hukuki anlamı değiştirebilir." karşılığındaki kelime',
          answer: "CHANGE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yanlış noktalama hukuki anlamı değiştirebilir." karşılığındaki kelime',
          answer: "LEGAL",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Yanlış noktalama hukuki anlamı değiştirebilir." karşılığındaki kelime',
          answer: "MEANING",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Üslup kaza değil seçimdir." karşılığındaki kelime',
          answer: "STYLE",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Üslup kaza değil seçimdir." karşılığındaki kelime',
          answer: "CHOICE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Üslup kaza değil seçimdir." karşılığındaki kelime',
          answer: "ACCIDENT",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Üslubu tür ve kitleye uydur." karşılığındaki kelime',
          answer: "MATCH",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Üslubu tür ve kitleye uydur." karşılığındaki kelime',
          answer: "GENRE",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Üslubu tür ve kitleye uydur." karşılığındaki kelime',
          answer: "AUDIENCE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler." karşılığındaki kelime',
          answer: "TYPOGRAPHY",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "207-listen-1",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation: "Duyulan ifade: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-listen-2",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wrong punctuation can change legal meaning.",
      answer: "Wrong punctuation can change legal meaning.",
      acceptedAnswers: [
        "Wrong punctuation can change legal meaning.",
        "Wrong punctuation can change legal meaning",
      ],
      explanation:
        "Duyulan ifade: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-listen-3",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Style",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Duyulan ifade: Style.",
    },
    {
      id: "207-listen-4",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Match style to genre and audience.",
      answer: "Match style to genre and audience.",
      acceptedAnswers: [
        "Match style to genre and audience.",
        "Match style to genre and audience",
      ],
      explanation: "Duyulan ifade: Match style to genre and audience..",
    },
    {
      id: "207-listen-5",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Typography affects how formal a page feels.",
      answer: "Typography affects how formal a page feels.",
      acceptedAnswers: [
        "Typography affects how formal a page feels.",
        "Typography affects how formal a page feels",
      ],
      explanation:
        "Duyulan ifade: Typography affects how formal a page feels..",
    },
    {
      id: "207-listen-6",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "typography",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Duyulan ifade: typography.",
    },
    {
      id: "207-listen-7",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation: "Duyulan ifade: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-listen-8",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wrong punctuation can change legal meaning.",
      answer: "Wrong punctuation can change legal meaning.",
      acceptedAnswers: [
        "Wrong punctuation can change legal meaning.",
        "Wrong punctuation can change legal meaning",
      ],
      explanation:
        "Duyulan ifade: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-listen-9",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Style",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Duyulan ifade: Style.",
    },
    {
      id: "207-listen-10",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Match style to genre and audience.",
      answer: "Match style to genre and audience.",
      acceptedAnswers: [
        "Match style to genre and audience.",
        "Match style to genre and audience",
      ],
      explanation: "Duyulan ifade: Match style to genre and audience..",
    },
    {
      id: "207-listen-11",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Typography affects how formal a page feels.",
      answer: "Typography affects how formal a page feels.",
      acceptedAnswers: [
        "Typography affects how formal a page feels.",
        "Typography affects how formal a page feels",
      ],
      explanation:
        "Duyulan ifade: Typography affects how formal a page feels..",
    },
    {
      id: "207-listen-12",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "typography",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Duyulan ifade: typography.",
    },
    {
      id: "207-listen-13",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation: "Duyulan ifade: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-listen-14",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wrong punctuation can change legal meaning.",
      answer: "Wrong punctuation can change legal meaning.",
      acceptedAnswers: [
        "Wrong punctuation can change legal meaning.",
        "Wrong punctuation can change legal meaning",
      ],
      explanation:
        "Duyulan ifade: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-listen-15",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Style",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Duyulan ifade: Style.",
    },
    {
      id: "207-listen-16",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Match style to genre and audience.",
      answer: "Match style to genre and audience.",
      acceptedAnswers: [
        "Match style to genre and audience.",
        "Match style to genre and audience",
      ],
      explanation: "Duyulan ifade: Match style to genre and audience..",
    },
    {
      id: "207-listen-17",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Typography affects how formal a page feels.",
      answer: "Typography affects how formal a page feels.",
      acceptedAnswers: [
        "Typography affects how formal a page feels.",
        "Typography affects how formal a page feels",
      ],
      explanation:
        "Duyulan ifade: Typography affects how formal a page feels..",
    },
    {
      id: "207-listen-18",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "typography",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Duyulan ifade: typography.",
    },
    {
      id: "207-listen-19",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation: "Duyulan ifade: Punctuation guides the reader's breathing..",
    },
    {
      id: "207-listen-20",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wrong punctuation can change legal meaning.",
      answer: "Wrong punctuation can change legal meaning.",
      acceptedAnswers: [
        "Wrong punctuation can change legal meaning.",
        "Wrong punctuation can change legal meaning",
      ],
      explanation:
        "Duyulan ifade: Wrong punctuation can change legal meaning..",
    },
    {
      id: "207-listen-21",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Style",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Duyulan ifade: Style.",
    },
    {
      id: "207-listen-22",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Match style to genre and audience.",
      answer: "Match style to genre and audience.",
      acceptedAnswers: [
        "Match style to genre and audience.",
        "Match style to genre and audience",
      ],
      explanation: "Duyulan ifade: Match style to genre and audience..",
    },
    {
      id: "207-listen-23",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Typography affects how formal a page feels.",
      answer: "Typography affects how formal a page feels.",
      acceptedAnswers: [
        "Typography affects how formal a page feels.",
        "Typography affects how formal a page feels",
      ],
      explanation:
        "Duyulan ifade: Typography affects how formal a page feels..",
    },
    {
      id: "207-listen-24",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "typography",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Duyulan ifade: typography.",
    },
    {
      id: "207-listen-25",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation: "Duyulan ifade: Punctuation guides the reader's breathing..",
    },
  ],
  quiz: [
    {
      id: "quiz-207-mc-1",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Üslubu tür ve kitleye uydur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Typography affects how formal a page feels.",
        "Consistent typography improves readability.",
        "Match style to genre and audience.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Match style to genre and audience..",
    },
    {
      id: "quiz-207-mc-2",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Typography affects how formal a page feels.",
        "Match style to genre and audience.",
        "Punctuation guides the reader's breathing.",
        "Consistent typography improves readability.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Typography affects how formal a page feels..",
    },
    {
      id: "quiz-207-mc-3",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Tutarlı tipografi okunabilirliği artırır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Typography affects how formal a page feels.",
        "Punctuation guides the reader's breathing.",
        "Match style to genre and audience.",
        "Consistent typography improves readability.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Consistent typography improves readability..",
    },
    {
      id: "quiz-207-mc-4",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Noktalama okuyucunun nefesini yönetir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Typography affects how formal a page feels.",
        "Match style to genre and audience.",
        "Consistent typography improves readability.",
        "Punctuation guides the reader's breathing.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Punctuation guides the reader's breathing..",
    },
    {
      id: "quiz-207-mc-5",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Yanlış noktalama hukuki anlamı değiştirebilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Match style to genre and audience.",
        "Wrong punctuation can change legal meaning.",
        "Consistent typography improves readability.",
        "Typography affects how formal a page feels.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Wrong punctuation can change legal meaning..",
    },
    {
      id: "quiz-207-mc-6",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Üslup kaza değil seçimdir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Style is choice, not accident.",
        "Consistent typography improves readability.",
        "Typography affects how formal a page feels.",
        "Match style to genre and audience.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Style is choice, not accident..",
    },
    {
      id: "quiz-207-mc-7",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt: '"Match style to genre and audience." ne demektir?',
      options: [
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        "Tutarlı tipografi okunabilirliği artırır.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Üslubu tür ve kitleye uydur.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Üslubu tür ve kitleye uydur..",
    },
    {
      id: "quiz-207-fb-1",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ is choice, not accident.",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Tam cümle: Style is choice, not accident..",
    },
    {
      id: "quiz-207-fb-2",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Consistent _____ improves readability.",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Tam cümle: Consistent typography improves readability..",
    },
    {
      id: "quiz-207-fb-3",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ affects how formal a page feels.",
      answer: "Typography",
      acceptedAnswers: ["Typography"],
      explanation: "Tam cümle: Typography affects how formal a page feels..",
    },
    {
      id: "quiz-207-fb-4",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wrong _____ can change legal meaning.",
      answer: "punctuation",
      acceptedAnswers: ["punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Wrong punctuation can change legal meaning..",
    },
    {
      id: "quiz-207-fb-5",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ guides the reader's breathing.",
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation", "PUNCTUATION"],
      explanation: "Tam cümle: Punctuation guides the reader's breathing..",
    },
    {
      id: "quiz-207-fb-6",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Match _____ to genre and audience.",
      answer: "style",
      acceptedAnswers: ["style"],
      explanation: "Tam cümle: Match style to genre and audience..",
    },
    {
      id: "quiz-207-tf-1",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi "Üslubu tür ve kitleye uydur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Üslubu tür ve kitleye uydur..",
    },
    {
      id: "quiz-207-tf-2",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Typography affects how formal a page feels." ifadesinin Türkçesi "Üslubu tür ve kitleye uydur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.".',
    },
    {
      id: "quiz-207-tf-3",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Consistent typography improves readability." ifadesinin Türkçesi "Tutarlı tipografi okunabilirliği artırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tutarlı tipografi okunabilirliği artırır..",
    },
    {
      id: "quiz-207-tf-4",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi "Üslubu tür ve kitleye uydur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Noktalama okuyucunun nefesini yönetir.".',
    },
    {
      id: "quiz-207-tf-5",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Wrong punctuation can change legal meaning." ifadesinin Türkçesi "Yanlış noktalama hukuki anlamı değiştirebilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yanlış noktalama hukuki anlamı değiştirebilir..",
    },
    {
      id: "quiz-207-tf-6",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi "Üslubu tür ve kitleye uydur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Üslup kaza değil seçimdir.".',
    },
    {
      id: "quiz-207-listen-1",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Match style to genre and audience.",
      answer: "Match style to genre and audience.",
      acceptedAnswers: [
        "Match style to genre and audience.",
        "Match style to genre and audience",
      ],
      explanation: "Duyulan ifade: Match style to genre and audience..",
    },
    {
      id: "quiz-207-listen-2",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Typography affects how formal a page feels.",
      answer: "Typography affects how formal a page feels.",
      acceptedAnswers: [
        "Typography affects how formal a page feels.",
        "Typography affects how formal a page feels",
      ],
      explanation:
        "Duyulan ifade: Typography affects how formal a page feels..",
    },
    {
      id: "quiz-207-listen-3",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "typography",
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation: "Duyulan ifade: typography.",
    },
    {
      id: "quiz-207-listen-4",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation: "Duyulan ifade: Punctuation guides the reader's breathing..",
    },
    {
      id: "quiz-207-listen-5",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wrong punctuation can change legal meaning.",
      answer: "Wrong punctuation can change legal meaning.",
      acceptedAnswers: [
        "Wrong punctuation can change legal meaning.",
        "Wrong punctuation can change legal meaning",
      ],
      explanation:
        "Duyulan ifade: Wrong punctuation can change legal meaning..",
    },
    {
      id: "quiz-207-listen-6",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Style",
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation: "Duyulan ifade: Style.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Noktalama ve Üslup bölümünü pekiştiren quiz. Başarılar.",
};
