import type { TopicContent } from "@/data/grammar/types";

export const topicContent204: TopicContent = {
  topicId: "204",
  level: "C2",
  title: "İleri Deyimsel Dil Yapıları",
  titleEng: "Advanced Idiomatic Language Structures",
  titleEx: "Idioms, Fixed Expressions",
  intro:
    "Bu bölümde **İleri Deyimsel Dil Yapıları** bölümünde **\\Idioms\\**, **\\Fixed Expressions\\** kullanarak bağlama göre anlam ve üslup seçimini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "204-1",
        title: "İleri Deyimsel Dil Yapıları",
        titleEn: "Advanced Idiomatic Language Structures",
        paragraphs: [
          "**İleri Deyimsel Dil Yapıları** ****\\Idioms\\**, **\\Fixed Expressions\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Idioms\\**, birinde **\\Fixed Expressions\\** farkını hissettir.",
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
            en: "\\Idioms\\ rarely translate word for word.",
            tr: "Deyimler nadiren kelime kelime çevrilir.",
            note: "Idioms",
          },
          {
            en: "Learn \\idioms\\ in whole phrases.",
            tr: "Deyimleri bütün ifade olarak öğren.",
            note: "Idioms",
          },
          {
            en: "\\Fixed expressions\\ behave like single words.",
            tr: "Sabit ifadeler tek sözcük gibi davranır.",
            note: "Fixed Expressions",
          },
          {
            en: "\\Fixed Expressions\\ — By and large is a fixed expression.",
            tr: "By and large sabit bir ifadedir.",
            note: "Fixed Expressions",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "204-mc-1",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimler nadiren kelime kelime çevrilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
        "Fixed expressions behave like single words.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Idioms rarely translate word for word..",
    },
    {
      id: "204-mc-2",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimleri bütün ifade olarak öğren." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed expressions behave like single words.",
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Learn idioms in whole phrases..",
    },
    {
      id: "204-mc-3",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Sabit ifadeler tek sözcük gibi davranır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Fixed expressions behave like single words..",
    },
    {
      id: "204-mc-4",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"By and large sabit bir ifadedir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
        "Fixed expressions behave like single words.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-mc-5",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Idioms rarely translate word for word." ne demektir?',
      options: [
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "By and large sabit bir ifadedir.",
        "Deyimleri bütün ifade olarak öğren.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-mc-6",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Learn idioms in whole phrases." ne demektir?',
      options: [
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Deyimleri bütün ifade olarak öğren.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Deyimleri bütün ifade olarak öğren..",
    },
    {
      id: "204-mc-7",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Fixed expressions behave like single words." ne demektir?',
      options: [
        "Deyimler nadiren kelime kelime çevrilir.",
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimleri bütün ifade olarak öğren.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-mc-8",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ne demektir?',
      options: [
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimleri bütün ifade olarak öğren.",
        "Deyimler nadiren kelime kelime çevrilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: By and large sabit bir ifadedir..",
    },
    {
      id: "204-mc-9",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimler nadiren kelime kelime çevrilir." için doğru İngilizce hangisi?',
      options: [
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
        "Learn idioms in whole phrases.",
        "Idioms rarely translate word for word.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Idioms rarely translate word for word..",
    },
    {
      id: "204-mc-10",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimleri bütün ifade olarak öğren." için doğru İngilizce hangisi?',
      options: [
        "Fixed expressions behave like single words.",
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Learn idioms in whole phrases..",
    },
    {
      id: "204-mc-11",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Sabit ifadeler tek sözcük gibi davranır." için doğru İngilizce hangisi?',
      options: [
        "Learn idioms in whole phrases.",
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Fixed expressions behave like single words..",
    },
    {
      id: "204-mc-12",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"By and large sabit bir ifadedir." için doğru İngilizce hangisi?',
      options: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
        "Fixed expressions behave like single words.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-mc-13",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Idioms rarely translate word for word." için Türkçesi hangisidir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "By and large sabit bir ifadedir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-mc-14",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Learn idioms in whole phrases." için Türkçesi hangisidir?',
      options: [
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Deyimleri bütün ifade olarak öğren.",
        "By and large sabit bir ifadedir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Deyimleri bütün ifade olarak öğren..",
    },
    {
      id: "204-mc-15",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Fixed expressions behave like single words." için Türkçesi hangisidir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "By and large sabit bir ifadedir.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-mc-16",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." için Türkçesi hangisidir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: By and large sabit bir ifadedir..",
    },
    {
      id: "204-mc-17",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimler nadiren kelime kelime çevrilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed expressions behave like single words.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Idioms rarely translate word for word..",
    },
    {
      id: "204-mc-18",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimleri bütün ifade olarak öğren." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Idioms rarely translate word for word.",
        "Fixed expressions behave like single words.",
        "Learn idioms in whole phrases.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Learn idioms in whole phrases..",
    },
    {
      id: "204-mc-19",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Sabit ifadeler tek sözcük gibi davranır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Learn idioms in whole phrases.",
        "Idioms rarely translate word for word.",
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Fixed expressions behave like single words..",
    },
    {
      id: "204-mc-20",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"By and large sabit bir ifadedir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Learn idioms in whole phrases.",
        "Fixed expressions behave like single words.",
        "Idioms rarely translate word for word.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-mc-21",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Idioms rarely translate word for word." ne demektir?',
      options: [
        "Sabit ifadeler tek sözcük gibi davranır.",
        "By and large sabit bir ifadedir.",
        "Deyimleri bütün ifade olarak öğren.",
        "Deyimler nadiren kelime kelime çevrilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-mc-22",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Learn idioms in whole phrases." ne demektir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "By and large sabit bir ifadedir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Deyimleri bütün ifade olarak öğren..",
    },
    {
      id: "204-mc-23",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Fixed expressions behave like single words." ne demektir?',
      options: [
        "Deyimler nadiren kelime kelime çevrilir.",
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimleri bütün ifade olarak öğren.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-mc-24",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ne demektir?',
      options: [
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimleri bütün ifade olarak öğren.",
        "Deyimler nadiren kelime kelime çevrilir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: By and large sabit bir ifadedir..",
    },
    {
      id: "204-mc-25",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimler nadiren kelime kelime çevrilir." için doğru İngilizce hangisi?',
      options: [
        "Fixed expressions behave like single words.",
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Idioms rarely translate word for word..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "204-fb-1",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "204-fb-2",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "204-fb-3",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed Expressions — By and _____ is a fixed expression.",
      answer: "large",
      acceptedAnswers: ["large"],
      explanation:
        "Tam cümle: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-fb-4",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Expressions",
      acceptedAnswers: ["Expressions", "EXPRESSIONS"],
      explanation: "Tam cümle: Fixed Expressions.",
    },
    {
      id: "204-fb-5",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "204-fb-6",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "204-fb-7",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Expressions",
      answer: "Fixed",
      acceptedAnswers: ["Fixed", "FIXED"],
      explanation: "Tam cümle: Fixed Expressions.",
    },
    {
      id: "204-fb-8",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed _____ behave like single words.",
      answer: "expressions",
      acceptedAnswers: ["expressions", "EXPRESSIONS"],
      explanation: "Tam cümle: Fixed expressions behave like single words..",
    },
    {
      id: "204-fb-9",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "204-fb-10",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "204-fb-11",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed expressions behave like _____ words.",
      answer: "single",
      acceptedAnswers: ["single", "SINGLE"],
      explanation: "Tam cümle: Fixed expressions behave like single words..",
    },
    {
      id: "204-fb-12",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed _____ — By and large is a fixed expression.",
      answer: "Expressions",
      acceptedAnswers: ["Expressions", "EXPRESSIONS"],
      explanation:
        "Tam cümle: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-fb-13",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "204-fb-14",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "204-fb-15",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed Expressions — By and large is a fixed _____.",
      answer: "expression",
      acceptedAnswers: ["expression", "EXPRESSION"],
      explanation:
        "Tam cümle: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-fb-16",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Expressions",
      acceptedAnswers: ["Expressions", "EXPRESSIONS"],
      explanation: "Tam cümle: Fixed Expressions.",
    },
    {
      id: "204-fb-17",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "204-fb-18",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "204-fb-19",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Expressions",
      answer: "Fixed",
      acceptedAnswers: ["Fixed", "FIXED"],
      explanation: "Tam cümle: Fixed Expressions.",
    },
    {
      id: "204-fb-20",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed _____ behave like single words.",
      answer: "expressions",
      acceptedAnswers: ["expressions", "EXPRESSIONS"],
      explanation: "Tam cümle: Fixed expressions behave like single words..",
    },
    {
      id: "204-fb-21",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "204-fb-22",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "204-fb-23",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed expressions behave like _____ words.",
      answer: "single",
      acceptedAnswers: ["single", "SINGLE"],
      explanation: "Tam cümle: Fixed expressions behave like single words..",
    },
    {
      id: "204-fb-24",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed Expressions — By and large is a _____ expression.",
      answer: "fixed",
      acceptedAnswers: ["fixed", "FIXED"],
      explanation:
        "Tam cümle: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-fb-25",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "204-tf-1",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-tf-2",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimleri bütün ifade olarak öğren.".',
    },
    {
      id: "204-tf-3",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "Sabit ifadeler tek sözcük gibi davranır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-tf-4",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "By and large sabit bir ifadedir.".',
    },
    {
      id: "204-tf-5",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-tf-6",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimleri bütün ifade olarak öğren.".',
    },
    {
      id: "204-tf-7",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "Sabit ifadeler tek sözcük gibi davranır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-tf-8",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "By and large sabit bir ifadedir.".',
    },
    {
      id: "204-tf-9",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-tf-10",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimleri bütün ifade olarak öğren.".',
    },
    {
      id: "204-tf-11",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "Sabit ifadeler tek sözcük gibi davranır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-tf-12",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "By and large sabit bir ifadedir.".',
    },
    {
      id: "204-tf-13",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-tf-14",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimleri bütün ifade olarak öğren.".',
    },
    {
      id: "204-tf-15",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "Sabit ifadeler tek sözcük gibi davranır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-tf-16",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "By and large sabit bir ifadedir.".',
    },
    {
      id: "204-tf-17",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-tf-18",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimleri bütün ifade olarak öğren.".',
    },
    {
      id: "204-tf-19",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "Sabit ifadeler tek sözcük gibi davranır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-tf-20",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "By and large sabit bir ifadedir.".',
    },
    {
      id: "204-tf-21",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "204-tf-22",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimleri bütün ifade olarak öğren.".',
    },
    {
      id: "204-tf-23",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "Sabit ifadeler tek sözcük gibi davranır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Sabit ifadeler tek sözcük gibi davranır..",
    },
    {
      id: "204-tf-24",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "By and large sabit bir ifadedir.".',
    },
    {
      id: "204-tf-25",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "Deyimler nadiren kelime kelime çevrilir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Deyimler nadiren kelime kelime çevrilir..",
    },
  ],
  exercisesMatching: [
    {
      id: "204-match-1",
      subtopicId: "204-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
      ],
    },
    {
      id: "204-match-2",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
      ],
    },
    {
      id: "204-match-3",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
      ],
    },
    {
      id: "204-match-4",
      subtopicId: "204-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
      ],
    },
    {
      id: "204-match-5",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
      ],
    },
    {
      id: "204-match-6",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
      ],
    },
    {
      id: "204-match-7",
      subtopicId: "204-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
      ],
    },
    {
      id: "204-match-8",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
      ],
    },
    {
      id: "204-match-9",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
      ],
    },
    {
      id: "204-match-10",
      subtopicId: "204-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
      ],
    },
    {
      id: "204-match-11",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
      ],
    },
    {
      id: "204-match-12",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
      ],
    },
    {
      id: "204-match-13",
      subtopicId: "204-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
      ],
    },
    {
      id: "204-match-14",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Learn idioms in whole phrases.",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
        {
          left: "Fixed expressions",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions — By and large is a fixed expression.",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
      ],
    },
    {
      id: "204-match-15",
      subtopicId: "204-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Fixed expressions behave like single words.",
          right: "Sabit ifadeler tek sözcük gibi davranır.",
        },
        {
          left: "Fixed Expressions",
          right: "By and large sabit bir ifadedir.",
        },
        {
          left: "Idioms rarely translate word for word.",
          right: "Deyimler nadiren kelime kelime çevrilir.",
        },
        {
          left: "idioms",
          right: "Deyimleri bütün ifade olarak öğren.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "204-cw-1",
      subtopicId: "204-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Deyimler nadiren kelime kelime çevrilir." karşılığındaki kelime',
          answer: "IDIOMS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Deyimler nadiren kelime kelime çevrilir." karşılığındaki kelime',
          answer: "RARELY",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Deyimler nadiren kelime kelime çevrilir." karşılığındaki kelime',
          answer: "TRANSLATE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Deyimler nadiren kelime kelime çevrilir." karşılığındaki kelime',
          answer: "WORD",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Deyimleri bütün ifade olarak öğren." karşılığındaki kelime',
          answer: "LEARN",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Deyimleri bütün ifade olarak öğren." karşılığındaki kelime',
          answer: "WHOLE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Deyimleri bütün ifade olarak öğren." karşılığındaki kelime',
          answer: "PHRASES",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Sabit ifadeler tek sözcük gibi davranır." karşılığındaki kelime',
          answer: "FIXED",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Sabit ifadeler tek sözcük gibi davranır." karşılığındaki kelime',
          answer: "EXPRESSIONS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Sabit ifadeler tek sözcük gibi davranır." karşılığındaki kelime',
          answer: "BEHAVE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Sabit ifadeler tek sözcük gibi davranır." karşılığındaki kelime',
          answer: "LIKE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Sabit ifadeler tek sözcük gibi davranır." karşılığındaki kelime',
          answer: "SINGLE",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Sabit ifadeler tek sözcük gibi davranır." karşılığındaki kelime',
          answer: "WORDS",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"By and large sabit bir ifadedir." karşılığındaki kelime',
          answer: "LARGE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"By and large sabit bir ifadedir." karşılığındaki kelime',
          answer: "EXPRESSION",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "204-listen-1",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation: "Duyulan ifade: Idioms rarely translate word for word..",
    },
    {
      id: "204-listen-2",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Learn idioms in whole phrases.",
      answer: "Learn idioms in whole phrases.",
      acceptedAnswers: [
        "Learn idioms in whole phrases.",
        "Learn idioms in whole phrases",
      ],
      explanation: "Duyulan ifade: Learn idioms in whole phrases..",
    },
    {
      id: "204-listen-3",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Fixed expressions",
      answer: "Fixed expressions",
      acceptedAnswers: ["Fixed expressions"],
      explanation: "Duyulan ifade: Fixed expressions.",
    },
    {
      id: "204-listen-4",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Fixed Expressions — By and large is a fixed expression.",
      answer: "Fixed Expressions — By and large is a fixed expression.",
      acceptedAnswers: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed Expressions — By and large is a fixed expression",
      ],
      explanation:
        "Duyulan ifade: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-listen-5",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation: "Duyulan ifade: Idioms rarely translate word for word..",
    },
    {
      id: "204-listen-6",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "idioms",
      answer: "idioms",
      acceptedAnswers: ["idioms"],
      explanation: "Duyulan ifade: idioms.",
    },
    {
      id: "204-listen-7",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Fixed expressions behave like single words.",
      answer: "Fixed expressions behave like single words.",
      acceptedAnswers: [
        "Fixed expressions behave like single words.",
        "Fixed expressions behave like single words",
      ],
      explanation:
        "Duyulan ifade: Fixed expressions behave like single words..",
    },
    {
      id: "204-listen-8",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Fixed Expressions — By and large is a fixed expression.",
      answer: "Fixed Expressions — By and large is a fixed expression.",
      acceptedAnswers: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed Expressions — By and large is a fixed expression",
      ],
      explanation:
        "Duyulan ifade: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-listen-9",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Idioms",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms"],
      explanation: "Duyulan ifade: Idioms.",
    },
    {
      id: "204-listen-10",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Learn idioms in whole phrases.",
      answer: "Learn idioms in whole phrases.",
      acceptedAnswers: [
        "Learn idioms in whole phrases.",
        "Learn idioms in whole phrases",
      ],
      explanation: "Duyulan ifade: Learn idioms in whole phrases..",
    },
    {
      id: "204-listen-11",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Fixed expressions behave like single words.",
      answer: "Fixed expressions behave like single words.",
      acceptedAnswers: [
        "Fixed expressions behave like single words.",
        "Fixed expressions behave like single words",
      ],
      explanation:
        "Duyulan ifade: Fixed expressions behave like single words..",
    },
    {
      id: "204-listen-12",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Fixed Expressions",
      answer: "Fixed Expressions",
      acceptedAnswers: ["Fixed Expressions"],
      explanation: "Duyulan ifade: Fixed Expressions.",
    },
    {
      id: "204-listen-13",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation: "Duyulan ifade: Idioms rarely translate word for word..",
    },
    {
      id: "204-listen-14",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Learn idioms in whole phrases.",
      answer: "Learn idioms in whole phrases.",
      acceptedAnswers: [
        "Learn idioms in whole phrases.",
        "Learn idioms in whole phrases",
      ],
      explanation: "Duyulan ifade: Learn idioms in whole phrases..",
    },
    {
      id: "204-listen-15",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Fixed expressions",
      answer: "Fixed expressions",
      acceptedAnswers: ["Fixed expressions"],
      explanation: "Duyulan ifade: Fixed expressions.",
    },
    {
      id: "204-listen-16",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Fixed Expressions — By and large is a fixed expression.",
      answer: "Fixed Expressions — By and large is a fixed expression.",
      acceptedAnswers: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed Expressions — By and large is a fixed expression",
      ],
      explanation:
        "Duyulan ifade: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-listen-17",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation: "Duyulan ifade: Idioms rarely translate word for word..",
    },
    {
      id: "204-listen-18",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "idioms",
      answer: "idioms",
      acceptedAnswers: ["idioms"],
      explanation: "Duyulan ifade: idioms.",
    },
    {
      id: "204-listen-19",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Fixed expressions behave like single words.",
      answer: "Fixed expressions behave like single words.",
      acceptedAnswers: [
        "Fixed expressions behave like single words.",
        "Fixed expressions behave like single words",
      ],
      explanation:
        "Duyulan ifade: Fixed expressions behave like single words..",
    },
    {
      id: "204-listen-20",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Fixed Expressions — By and large is a fixed expression.",
      answer: "Fixed Expressions — By and large is a fixed expression.",
      acceptedAnswers: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed Expressions — By and large is a fixed expression",
      ],
      explanation:
        "Duyulan ifade: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "204-listen-21",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Idioms",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms"],
      explanation: "Duyulan ifade: Idioms.",
    },
    {
      id: "204-listen-22",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Learn idioms in whole phrases.",
      answer: "Learn idioms in whole phrases.",
      acceptedAnswers: [
        "Learn idioms in whole phrases.",
        "Learn idioms in whole phrases",
      ],
      explanation: "Duyulan ifade: Learn idioms in whole phrases..",
    },
    {
      id: "204-listen-23",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Fixed expressions behave like single words.",
      answer: "Fixed expressions behave like single words.",
      acceptedAnswers: [
        "Fixed expressions behave like single words.",
        "Fixed expressions behave like single words",
      ],
      explanation:
        "Duyulan ifade: Fixed expressions behave like single words..",
    },
    {
      id: "204-listen-24",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Fixed Expressions",
      answer: "Fixed Expressions",
      acceptedAnswers: ["Fixed Expressions"],
      explanation: "Duyulan ifade: Fixed Expressions.",
    },
    {
      id: "204-listen-25",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation: "Duyulan ifade: Idioms rarely translate word for word..",
    },
  ],
  quiz: [
    {
      id: "quiz-204-mc-1",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"By and large sabit bir ifadedir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "quiz-204-mc-2",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimler nadiren kelime kelime çevrilir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Idioms rarely translate word for word..",
    },
    {
      id: "quiz-204-mc-3",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Deyimleri bütün ifade olarak öğren." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
        "Fixed expressions behave like single words.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Learn idioms in whole phrases..",
    },
    {
      id: "quiz-204-mc-4",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Sabit ifadeler tek sözcük gibi davranır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Fixed expressions behave like single words.",
        "Fixed Expressions — By and large is a fixed expression.",
        "Idioms rarely translate word for word.",
        "Learn idioms in whole phrases.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Fixed expressions behave like single words..",
    },
    {
      id: "quiz-204-mc-5",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ne demektir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: By and large sabit bir ifadedir..",
    },
    {
      id: "quiz-204-mc-6",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Idioms rarely translate word for word." ne demektir?',
      options: [
        "Deyimleri bütün ifade olarak öğren.",
        "By and large sabit bir ifadedir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimler nadiren kelime kelime çevrilir.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Deyimler nadiren kelime kelime çevrilir..",
    },
    {
      id: "quiz-204-mc-7",
      subtopicId: "204-1",
      type: "multiple_choice",
      prompt: '"Learn idioms in whole phrases." ne demektir?',
      options: [
        "By and large sabit bir ifadedir.",
        "Deyimler nadiren kelime kelime çevrilir.",
        "Sabit ifadeler tek sözcük gibi davranır.",
        "Deyimleri bütün ifade olarak öğren.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Deyimleri bütün ifade olarak öğren..",
    },
    {
      id: "quiz-204-fb-1",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Expressions",
      answer: "Fixed",
      acceptedAnswers: ["Fixed", "FIXED"],
      explanation: "Tam cümle: Fixed Expressions.",
    },
    {
      id: "quiz-204-fb-2",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "quiz-204-fb-3",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ rarely translate word for word.",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms", "IDIOMS"],
      explanation: "Tam cümle: Idioms rarely translate word for word..",
    },
    {
      id: "quiz-204-fb-4",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Expressions",
      acceptedAnswers: ["Expressions", "EXPRESSIONS"],
      explanation: "Tam cümle: Fixed Expressions.",
    },
    {
      id: "quiz-204-fb-5",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Fixed expressions behave like _____ words.",
      answer: "single",
      acceptedAnswers: ["single", "SINGLE"],
      explanation: "Tam cümle: Fixed expressions behave like single words..",
    },
    {
      id: "quiz-204-fb-6",
      subtopicId: "204-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Learn _____ in whole phrases.",
      answer: "idioms",
      acceptedAnswers: ["idioms", "IDIOMS"],
      explanation: "Tam cümle: Learn idioms in whole phrases..",
    },
    {
      id: "quiz-204-tf-1",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "By and large sabit bir ifadedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: By and large sabit bir ifadedir..",
    },
    {
      id: "quiz-204-tf-2",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "By and large sabit bir ifadedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimler nadiren kelime kelime çevrilir.".',
    },
    {
      id: "quiz-204-tf-3",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Learn idioms in whole phrases." ifadesinin Türkçesi "Deyimleri bütün ifade olarak öğren.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Deyimleri bütün ifade olarak öğren..",
    },
    {
      id: "quiz-204-tf-4",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed expressions behave like single words." ifadesinin Türkçesi "By and large sabit bir ifadedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sabit ifadeler tek sözcük gibi davranır.".',
    },
    {
      id: "quiz-204-tf-5",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Fixed Expressions — By and large is a fixed expression." ifadesinin Türkçesi "By and large sabit bir ifadedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: By and large sabit bir ifadedir..",
    },
    {
      id: "quiz-204-tf-6",
      subtopicId: "204-1",
      type: "true_false",
      prompt:
        '"Idioms rarely translate word for word." ifadesinin Türkçesi "By and large sabit bir ifadedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimler nadiren kelime kelime çevrilir.".',
    },
    {
      id: "quiz-204-listen-1",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Fixed Expressions — By and large is a fixed expression.",
      answer: "Fixed Expressions — By and large is a fixed expression.",
      acceptedAnswers: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed Expressions — By and large is a fixed expression",
      ],
      explanation:
        "Duyulan ifade: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "quiz-204-listen-2",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Idioms rarely translate word for word.",
      answer: "Idioms rarely translate word for word.",
      acceptedAnswers: [
        "Idioms rarely translate word for word.",
        "idioms rarely translate word for word.",
        "Idioms rarely translate word for word",
      ],
      explanation: "Duyulan ifade: Idioms rarely translate word for word..",
    },
    {
      id: "quiz-204-listen-3",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "idioms",
      answer: "idioms",
      acceptedAnswers: ["idioms"],
      explanation: "Duyulan ifade: idioms.",
    },
    {
      id: "quiz-204-listen-4",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Fixed expressions behave like single words.",
      answer: "Fixed expressions behave like single words.",
      acceptedAnswers: [
        "Fixed expressions behave like single words.",
        "Fixed expressions behave like single words",
      ],
      explanation:
        "Duyulan ifade: Fixed expressions behave like single words..",
    },
    {
      id: "quiz-204-listen-5",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Fixed Expressions — By and large is a fixed expression.",
      answer: "Fixed Expressions — By and large is a fixed expression.",
      acceptedAnswers: [
        "Fixed Expressions — By and large is a fixed expression.",
        "Fixed Expressions — By and large is a fixed expression",
      ],
      explanation:
        "Duyulan ifade: Fixed Expressions — By and large is a fixed expression..",
    },
    {
      id: "quiz-204-listen-6",
      subtopicId: "204-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Idioms",
      answer: "Idioms",
      acceptedAnswers: ["Idioms", "idioms"],
      explanation: "Duyulan ifade: Idioms.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Deyimsel Dil Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
