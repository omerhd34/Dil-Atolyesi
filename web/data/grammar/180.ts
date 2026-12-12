import type { TopicContent } from "@/data/grammar/types";

export const topicContent180: TopicContent = {
  topicId: "180",
  level: "C1",
  title: "Bağdaşıklık ve Tutarlılık",
  titleEng: "Cohesion and Coherence",
  titleEx: "Cohesion, Coherence, Reference, Lexical Chains",
  intro:
    "Bu bölümde **Bağdaşıklık ve Tutarlılık** bölümünde **\\Cohesion\\**, **\\Coherence\\**, **\\Reference\\** ve **\\Lexical Chains\\** yapılarını kullanarak paragraf ve konuşma akışında bağlayıcı ifadeleri öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "180-1",
        title: "Bağdaşıklık ve Tutarlılık",
        titleEn: "Cohesion and Coherence",
        paragraphs: [
          "**Bağdaşıklık ve Tutarlılık** ****\\Cohesion\\**, **\\Coherence\\**, **\\Reference\\**, **\\Lexical Chains\\**** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Cohesion\\**, sonuçta **\\Lexical Chains\\** kullan.",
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
            en: "\\Cohesion\\ links sentences with pronouns and connectors.",
            tr: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
            note: "Cohesion",
          },
          {
            en: "Without \\cohesion\\, paragraphs feel like lists.",
            tr: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
            note: "Cohesion",
          },
          {
            en: "\\Coherence\\ means ideas follow a logical order.",
            tr: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
            note: "Coherence",
          },
          {
            en: "Topic sentences improve \\coherence\\.",
            tr: "Konu cümleleri tutarlılığı artırır.",
            note: "Coherence",
          },
          {
            en: "Clear \\reference\\ prevents pronoun confusion.",
            tr: "Net referans zamir karışıklığını önler.",
            note: "Reference",
          },
          {
            en: "Check that each this and it has a clear \\reference\\.",
            tr: "Her this ve it için net bir referans olduğunu kontrol et.",
            note: "Reference",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "180-mc-1",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Coherence means ideas follow a logical order.",
        "Topic sentences improve coherence.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-mc-2",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık olmadan paragraflar liste gibi durur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Topic sentences improve coherence.",
        "Cohesion links sentences with pronouns and connectors.",
        "Coherence means ideas follow a logical order.",
        "Without cohesion, paragraphs feel like lists.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-mc-3",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Topic sentences improve coherence.",
        "Coherence means ideas follow a logical order.",
        "Cohesion links sentences with pronouns and connectors.",
        "Without cohesion, paragraphs feel like lists.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Coherence means ideas follow a logical order..",
    },
    {
      id: "180-mc-4",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Konu cümleleri tutarlılığı artırır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Topic sentences improve coherence.",
        "Without cohesion, paragraphs feel like lists.",
        "Coherence means ideas follow a logical order.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Topic sentences improve coherence..",
    },
    {
      id: "180-mc-5",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Net referans zamir karışıklığını önler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Clear reference prevents pronoun confusion.",
        "Coherence means ideas follow a logical order.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-mc-6",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Her this ve it için net bir referans olduğunu kontrol et." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
        "Coherence means ideas follow a logical order.",
        "Check that each this and it has a clear reference.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Check that each this and it has a clear reference..",
    },
    {
      id: "180-mc-7",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ne demektir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Konu cümleleri tutarlılığı artırır.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "180-mc-8",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt: '"Without cohesion, paragraphs feel like lists." ne demektir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Konu cümleleri tutarlılığı artırır.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "180-mc-9",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt: '"Coherence means ideas follow a logical order." ne demektir?',
      options: [
        "Konu cümleleri tutarlılığı artırır.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Tutarlılık fikirlerin mantıksal sıra izlemesi demektir..",
    },
    {
      id: "180-mc-10",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt: '"Topic sentences improve coherence." ne demektir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Konu cümleleri tutarlılığı artırır.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Konu cümleleri tutarlılığı artırır..",
    },
    {
      id: "180-mc-11",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt: '"Clear reference prevents pronoun confusion." ne demektir?',
      options: [
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Net referans zamir karışıklığını önler.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Net referans zamir karışıklığını önler..",
    },
    {
      id: "180-mc-12",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Check that each this and it has a clear reference." ne demektir?',
      options: [
        "Her this ve it için net bir referans olduğunu kontrol et.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Her this ve it için net bir referans olduğunu kontrol et..",
    },
    {
      id: "180-mc-13",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." için doğru İngilizce hangisi?',
      options: [
        "Coherence means ideas follow a logical order.",
        "Topic sentences improve coherence.",
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-mc-14",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık olmadan paragraflar liste gibi durur." için doğru İngilizce hangisi?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Topic sentences improve coherence.",
        "Coherence means ideas follow a logical order.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-mc-15",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." için doğru İngilizce hangisi?',
      options: [
        "Without cohesion, paragraphs feel like lists.",
        "Coherence means ideas follow a logical order.",
        "Cohesion links sentences with pronouns and connectors.",
        "Topic sentences improve coherence.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Coherence means ideas follow a logical order..",
    },
    {
      id: "180-mc-16",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Konu cümleleri tutarlılığı artırır." için doğru İngilizce hangisi?',
      options: [
        "Coherence means ideas follow a logical order.",
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
        "Topic sentences improve coherence.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Topic sentences improve coherence..",
    },
    {
      id: "180-mc-17",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Net referans zamir karışıklığını önler." için doğru İngilizce hangisi?',
      options: [
        "Coherence means ideas follow a logical order.",
        "Clear reference prevents pronoun confusion.",
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-mc-18",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Her this ve it için net bir referans olduğunu kontrol et." için doğru İngilizce hangisi?',
      options: [
        "Check that each this and it has a clear reference.",
        "Coherence means ideas follow a logical order.",
        "Without cohesion, paragraphs feel like lists.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Check that each this and it has a clear reference..",
    },
    {
      id: "180-mc-19",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." için Türkçesi hangisidir?',
      options: [
        "Konu cümleleri tutarlılığı artırır.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "180-mc-20",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Without cohesion, paragraphs feel like lists." için Türkçesi hangisidir?',
      options: [
        "Konu cümleleri tutarlılığı artırır.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "180-mc-21",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Coherence means ideas follow a logical order." için Türkçesi hangisidir?',
      options: [
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Konu cümleleri tutarlılığı artırır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Tutarlılık fikirlerin mantıksal sıra izlemesi demektir..",
    },
    {
      id: "180-mc-22",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt: '"Topic sentences improve coherence." için Türkçesi hangisidir?',
      options: [
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Konu cümleleri tutarlılığı artırır.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Konu cümleleri tutarlılığı artırır..",
    },
    {
      id: "180-mc-23",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Clear reference prevents pronoun confusion." için Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Net referans zamir karışıklığını önler.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Net referans zamir karışıklığını önler..",
    },
    {
      id: "180-mc-24",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Check that each this and it has a clear reference." için Türkçesi hangisidir?',
      options: [
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        "Her this ve it için net bir referans olduğunu kontrol et.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Her this ve it için net bir referans olduğunu kontrol et..",
    },
    {
      id: "180-mc-25",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Topic sentences improve coherence.",
        "Without cohesion, paragraphs feel like lists.",
        "Coherence means ideas follow a logical order.",
        "Cohesion links sentences with pronouns and connectors.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "180-fb-1",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-fb-2",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-fb-3",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ means ideas follow a logical order.",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Tam cümle: Coherence means ideas follow a logical order..",
    },
    {
      id: "180-fb-4",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Topic sentences improve _____.",
      answer: "coherence",
      acceptedAnswers: ["coherence"],
      explanation: "Tam cümle: Topic sentences improve coherence..",
    },
    {
      id: "180-fb-5",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Clear _____ prevents pronoun confusion.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Tam cümle: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-fb-6",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Check that each this and it has a clear _____.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Tam cümle: Check that each this and it has a clear reference..",
    },
    {
      id: "180-fb-7",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-fb-8",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-fb-9",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ means ideas follow a logical order.",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Tam cümle: Coherence means ideas follow a logical order..",
    },
    {
      id: "180-fb-10",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Topic sentences improve _____.",
      answer: "coherence",
      acceptedAnswers: ["coherence"],
      explanation: "Tam cümle: Topic sentences improve coherence..",
    },
    {
      id: "180-fb-11",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Clear _____ prevents pronoun confusion.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Tam cümle: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-fb-12",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Check that each this and it has a clear _____.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Tam cümle: Check that each this and it has a clear reference..",
    },
    {
      id: "180-fb-13",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-fb-14",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-fb-15",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ means ideas follow a logical order.",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Tam cümle: Coherence means ideas follow a logical order..",
    },
    {
      id: "180-fb-16",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Topic sentences improve _____.",
      answer: "coherence",
      acceptedAnswers: ["coherence"],
      explanation: "Tam cümle: Topic sentences improve coherence..",
    },
    {
      id: "180-fb-17",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Clear _____ prevents pronoun confusion.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Tam cümle: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-fb-18",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Check that each this and it has a clear _____.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Tam cümle: Check that each this and it has a clear reference..",
    },
    {
      id: "180-fb-19",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-fb-20",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-fb-21",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ means ideas follow a logical order.",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Tam cümle: Coherence means ideas follow a logical order..",
    },
    {
      id: "180-fb-22",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Topic sentences improve _____.",
      answer: "coherence",
      acceptedAnswers: ["coherence"],
      explanation: "Tam cümle: Topic sentences improve coherence..",
    },
    {
      id: "180-fb-23",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Clear _____ prevents pronoun confusion.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Tam cümle: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-fb-24",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Check that each this and it has a clear _____.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Tam cümle: Check that each this and it has a clear reference..",
    },
    {
      id: "180-fb-25",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "180-tf-1",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "180-tf-2",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "180-tf-3",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Coherence means ideas follow a logical order." ifadesinin Türkçesi "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tutarlılık fikirlerin mantıksal sıra izlemesi demektir..",
    },
    {
      id: "180-tf-4",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Topic sentences improve coherence." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Konu cümleleri tutarlılığı artırır.".',
    },
    {
      id: "180-tf-5",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Clear reference prevents pronoun confusion." ifadesinin Türkçesi "Net referans zamir karışıklığını önler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Net referans zamir karışıklığını önler..",
    },
    {
      id: "180-tf-6",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Check that each this and it has a clear reference." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her this ve it için net bir referans olduğunu kontrol et.".',
    },
    {
      id: "180-tf-7",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "180-tf-8",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "180-tf-9",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Coherence means ideas follow a logical order." ifadesinin Türkçesi "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tutarlılık fikirlerin mantıksal sıra izlemesi demektir..",
    },
    {
      id: "180-tf-10",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Topic sentences improve coherence." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Konu cümleleri tutarlılığı artırır.".',
    },
    {
      id: "180-tf-11",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Clear reference prevents pronoun confusion." ifadesinin Türkçesi "Net referans zamir karışıklığını önler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Net referans zamir karışıklığını önler..",
    },
    {
      id: "180-tf-12",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Check that each this and it has a clear reference." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her this ve it için net bir referans olduğunu kontrol et.".',
    },
    {
      id: "180-tf-13",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "180-tf-14",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "180-tf-15",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Coherence means ideas follow a logical order." ifadesinin Türkçesi "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tutarlılık fikirlerin mantıksal sıra izlemesi demektir..",
    },
    {
      id: "180-tf-16",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Topic sentences improve coherence." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Konu cümleleri tutarlılığı artırır.".',
    },
    {
      id: "180-tf-17",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Clear reference prevents pronoun confusion." ifadesinin Türkçesi "Net referans zamir karışıklığını önler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Net referans zamir karışıklığını önler..",
    },
    {
      id: "180-tf-18",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Check that each this and it has a clear reference." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her this ve it için net bir referans olduğunu kontrol et.".',
    },
    {
      id: "180-tf-19",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
    {
      id: "180-tf-20",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
    },
    {
      id: "180-tf-21",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Coherence means ideas follow a logical order." ifadesinin Türkçesi "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tutarlılık fikirlerin mantıksal sıra izlemesi demektir..",
    },
    {
      id: "180-tf-22",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Topic sentences improve coherence." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Konu cümleleri tutarlılığı artırır.".',
    },
    {
      id: "180-tf-23",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Clear reference prevents pronoun confusion." ifadesinin Türkçesi "Net referans zamir karışıklığını önler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Net referans zamir karışıklığını önler..",
    },
    {
      id: "180-tf-24",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Check that each this and it has a clear reference." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Her this ve it için net bir referans olduğunu kontrol et.".',
    },
    {
      id: "180-tf-25",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar..",
    },
  ],
  exercisesMatching: [
    {
      id: "180-match-1",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "coherence",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
      ],
    },
    {
      id: "180-match-2",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "reference",
          right: "Net referans zamir karışıklığını önler.",
        },
      ],
    },
    {
      id: "180-match-3",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "coherence",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "reference",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
      ],
    },
    {
      id: "180-match-4",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "reference",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "180-match-5",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "reference",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "180-match-6",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
      ],
    },
    {
      id: "180-match-7",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "coherence",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
      ],
    },
    {
      id: "180-match-8",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "reference",
          right: "Net referans zamir karışıklığını önler.",
        },
      ],
    },
    {
      id: "180-match-9",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "coherence",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "reference",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
      ],
    },
    {
      id: "180-match-10",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "reference",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
      ],
    },
    {
      id: "180-match-11",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "reference",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
      ],
    },
    {
      id: "180-match-12",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Check that each this and it has a clear reference.",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
        {
          left: "Cohesion",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
      ],
    },
    {
      id: "180-match-13",
      subtopicId: "180-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Cohesion links sentences with pronouns and connectors.",
          right: "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
        },
        {
          left: "cohesion",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "coherence",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
      ],
    },
    {
      id: "180-match-14",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Without cohesion, paragraphs feel like lists.",
          right: "Bağdaşıklık olmadan paragraflar liste gibi durur.",
        },
        {
          left: "Coherence",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "Topic sentences improve coherence.",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "reference",
          right: "Net referans zamir karışıklığını önler.",
        },
      ],
    },
    {
      id: "180-match-15",
      subtopicId: "180-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Coherence means ideas follow a logical order.",
          right: "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.",
        },
        {
          left: "coherence",
          right: "Konu cümleleri tutarlılığı artırır.",
        },
        {
          left: "Clear reference prevents pronoun confusion.",
          right: "Net referans zamir karışıklığını önler.",
        },
        {
          left: "reference",
          right: "Her this ve it için net bir referans olduğunu kontrol et.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "180-cw-1",
      subtopicId: "180-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "COHESION",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "LINKS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "SENTENCES",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "PRONOUNS",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." karşılığındaki kelime',
          answer: "CONNECTORS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "WITHOUT",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "PARAGRAPHS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "FEEL",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "LIKE",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Bağdaşıklık olmadan paragraflar liste gibi durur." karşılığındaki kelime',
          answer: "LISTS",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." karşılığındaki kelime',
          answer: "COHERENCE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." karşılığındaki kelime',
          answer: "MEANS",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." karşılığındaki kelime',
          answer: "IDEAS",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." karşılığındaki kelime',
          answer: "FOLLOW",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." karşılığındaki kelime',
          answer: "LOGICAL",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "180-listen-1",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        "Duyulan ifade: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-listen-2",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-listen-3",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Coherence",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Duyulan ifade: Coherence.",
    },
    {
      id: "180-listen-4",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Topic sentences improve coherence.",
      answer: "Topic sentences improve coherence.",
      acceptedAnswers: [
        "Topic sentences improve coherence.",
        "Topic sentences improve coherence",
      ],
      explanation: "Duyulan ifade: Topic sentences improve coherence..",
    },
    {
      id: "180-listen-5",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clear reference prevents pronoun confusion.",
      answer: "Clear reference prevents pronoun confusion.",
      acceptedAnswers: [
        "Clear reference prevents pronoun confusion.",
        "Clear reference prevents pronoun confusion",
      ],
      explanation:
        "Duyulan ifade: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-listen-6",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "reference",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Duyulan ifade: reference.",
    },
    {
      id: "180-listen-7",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        "Duyulan ifade: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-listen-8",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-listen-9",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Coherence",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Duyulan ifade: Coherence.",
    },
    {
      id: "180-listen-10",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Topic sentences improve coherence.",
      answer: "Topic sentences improve coherence.",
      acceptedAnswers: [
        "Topic sentences improve coherence.",
        "Topic sentences improve coherence",
      ],
      explanation: "Duyulan ifade: Topic sentences improve coherence..",
    },
    {
      id: "180-listen-11",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clear reference prevents pronoun confusion.",
      answer: "Clear reference prevents pronoun confusion.",
      acceptedAnswers: [
        "Clear reference prevents pronoun confusion.",
        "Clear reference prevents pronoun confusion",
      ],
      explanation:
        "Duyulan ifade: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-listen-12",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "reference",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Duyulan ifade: reference.",
    },
    {
      id: "180-listen-13",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        "Duyulan ifade: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-listen-14",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-listen-15",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Coherence",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Duyulan ifade: Coherence.",
    },
    {
      id: "180-listen-16",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Topic sentences improve coherence.",
      answer: "Topic sentences improve coherence.",
      acceptedAnswers: [
        "Topic sentences improve coherence.",
        "Topic sentences improve coherence",
      ],
      explanation: "Duyulan ifade: Topic sentences improve coherence..",
    },
    {
      id: "180-listen-17",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clear reference prevents pronoun confusion.",
      answer: "Clear reference prevents pronoun confusion.",
      acceptedAnswers: [
        "Clear reference prevents pronoun confusion.",
        "Clear reference prevents pronoun confusion",
      ],
      explanation:
        "Duyulan ifade: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-listen-18",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "reference",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Duyulan ifade: reference.",
    },
    {
      id: "180-listen-19",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        "Duyulan ifade: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "180-listen-20",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "180-listen-21",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Coherence",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Duyulan ifade: Coherence.",
    },
    {
      id: "180-listen-22",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Topic sentences improve coherence.",
      answer: "Topic sentences improve coherence.",
      acceptedAnswers: [
        "Topic sentences improve coherence.",
        "Topic sentences improve coherence",
      ],
      explanation: "Duyulan ifade: Topic sentences improve coherence..",
    },
    {
      id: "180-listen-23",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clear reference prevents pronoun confusion.",
      answer: "Clear reference prevents pronoun confusion.",
      acceptedAnswers: [
        "Clear reference prevents pronoun confusion.",
        "Clear reference prevents pronoun confusion",
      ],
      explanation:
        "Duyulan ifade: Clear reference prevents pronoun confusion..",
    },
    {
      id: "180-listen-24",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "reference",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Duyulan ifade: reference.",
    },
    {
      id: "180-listen-25",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        "Duyulan ifade: Cohesion links sentences with pronouns and connectors..",
    },
  ],
  quiz: [
    {
      id: "quiz-180-mc-1",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Konu cümleleri tutarlılığı artırır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Clear reference prevents pronoun confusion.",
        "Topic sentences improve coherence.",
        "Check that each this and it has a clear reference.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Topic sentences improve coherence..",
    },
    {
      id: "quiz-180-mc-2",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Net referans zamir karışıklığını önler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Check that each this and it has a clear reference.",
        "Clear reference prevents pronoun confusion.",
        "Topic sentences improve coherence.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Clear reference prevents pronoun confusion..",
    },
    {
      id: "quiz-180-mc-3",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Her this ve it için net bir referans olduğunu kontrol et." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cohesion links sentences with pronouns and connectors.",
        "Topic sentences improve coherence.",
        "Clear reference prevents pronoun confusion.",
        "Check that each this and it has a clear reference.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Check that each this and it has a clear reference..",
    },
    {
      id: "quiz-180-mc-4",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Clear reference prevents pronoun confusion.",
        "Cohesion links sentences with pronouns and connectors.",
        "Topic sentences improve coherence.",
        "Check that each this and it has a clear reference.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "quiz-180-mc-5",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Bağdaşıklık olmadan paragraflar liste gibi durur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Clear reference prevents pronoun confusion.",
        "Check that each this and it has a clear reference.",
        "Without cohesion, paragraphs feel like lists.",
        "Topic sentences improve coherence.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "quiz-180-mc-6",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt:
        '"Tutarlılık fikirlerin mantıksal sıra izlemesi demektir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Topic sentences improve coherence.",
        "Check that each this and it has a clear reference.",
        "Clear reference prevents pronoun confusion.",
        "Coherence means ideas follow a logical order.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Coherence means ideas follow a logical order..",
    },
    {
      id: "quiz-180-mc-7",
      subtopicId: "180-1",
      type: "multiple_choice",
      prompt: '"Topic sentences improve coherence." ne demektir?',
      options: [
        "Konu cümleleri tutarlılığı artırır.",
        "Her this ve it için net bir referans olduğunu kontrol et.",
        "Net referans zamir karışıklığını önler.",
        "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Konu cümleleri tutarlılığı artırır..",
    },
    {
      id: "quiz-180-fb-1",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ means ideas follow a logical order.",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Tam cümle: Coherence means ideas follow a logical order..",
    },
    {
      id: "quiz-180-fb-2",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Check that each this and it has a clear _____.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation:
        "Tam cümle: Check that each this and it has a clear reference..",
    },
    {
      id: "quiz-180-fb-3",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Clear _____ prevents pronoun confusion.",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Tam cümle: Clear reference prevents pronoun confusion..",
    },
    {
      id: "quiz-180-fb-4",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Without _____, paragraphs feel like lists.",
      answer: "cohesion",
      acceptedAnswers: ["cohesion", "COHESION"],
      explanation: "Tam cümle: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "quiz-180-fb-5",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ links sentences with pronouns and connectors.",
      answer: "Cohesion",
      acceptedAnswers: ["Cohesion", "COHESION"],
      explanation:
        "Tam cümle: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "quiz-180-fb-6",
      subtopicId: "180-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Topic sentences improve _____.",
      answer: "coherence",
      acceptedAnswers: ["coherence"],
      explanation: "Tam cümle: Topic sentences improve coherence..",
    },
    {
      id: "quiz-180-tf-1",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Topic sentences improve coherence." ifadesinin Türkçesi "Konu cümleleri tutarlılığı artırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Konu cümleleri tutarlılığı artırır..",
    },
    {
      id: "quiz-180-tf-2",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Clear reference prevents pronoun confusion." ifadesinin Türkçesi "Konu cümleleri tutarlılığı artırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Net referans zamir karışıklığını önler.".',
    },
    {
      id: "quiz-180-tf-3",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Check that each this and it has a clear reference." ifadesinin Türkçesi "Her this ve it için net bir referans olduğunu kontrol et.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Her this ve it için net bir referans olduğunu kontrol et..",
    },
    {
      id: "quiz-180-tf-4",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Cohesion links sentences with pronouns and connectors." ifadesinin Türkçesi "Konu cümleleri tutarlılığı artırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Bağdaşıklık zamirler ve bağlayıcılarla cümleleri bağlar.".',
    },
    {
      id: "quiz-180-tf-5",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Without cohesion, paragraphs feel like lists." ifadesinin Türkçesi "Bağdaşıklık olmadan paragraflar liste gibi durur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Bağdaşıklık olmadan paragraflar liste gibi durur..",
    },
    {
      id: "quiz-180-tf-6",
      subtopicId: "180-1",
      type: "true_false",
      prompt:
        '"Coherence means ideas follow a logical order." ifadesinin Türkçesi "Konu cümleleri tutarlılığı artırır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Tutarlılık fikirlerin mantıksal sıra izlemesi demektir.".',
    },
    {
      id: "quiz-180-listen-1",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Topic sentences improve coherence.",
      answer: "Topic sentences improve coherence.",
      acceptedAnswers: [
        "Topic sentences improve coherence.",
        "Topic sentences improve coherence",
      ],
      explanation: "Duyulan ifade: Topic sentences improve coherence..",
    },
    {
      id: "quiz-180-listen-2",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Clear reference prevents pronoun confusion.",
      answer: "Clear reference prevents pronoun confusion.",
      acceptedAnswers: [
        "Clear reference prevents pronoun confusion.",
        "Clear reference prevents pronoun confusion",
      ],
      explanation:
        "Duyulan ifade: Clear reference prevents pronoun confusion..",
    },
    {
      id: "quiz-180-listen-3",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "reference",
      answer: "reference",
      acceptedAnswers: ["reference"],
      explanation: "Duyulan ifade: reference.",
    },
    {
      id: "quiz-180-listen-4",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cohesion links sentences with pronouns and connectors.",
      answer: "Cohesion links sentences with pronouns and connectors.",
      acceptedAnswers: [
        "Cohesion links sentences with pronouns and connectors.",
        "Cohesion links sentences with pronouns and connectors",
      ],
      explanation:
        "Duyulan ifade: Cohesion links sentences with pronouns and connectors..",
    },
    {
      id: "quiz-180-listen-5",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Without cohesion, paragraphs feel like lists.",
      answer: "Without cohesion, paragraphs feel like lists.",
      acceptedAnswers: [
        "Without cohesion, paragraphs feel like lists.",
        "Without cohesion, paragraphs feel like lists",
      ],
      explanation:
        "Duyulan ifade: Without cohesion, paragraphs feel like lists..",
    },
    {
      id: "quiz-180-listen-6",
      subtopicId: "180-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Coherence",
      answer: "Coherence",
      acceptedAnswers: ["Coherence"],
      explanation: "Duyulan ifade: Coherence.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Bağdaşıklık ve Tutarlılık bölümünü pekiştiren quiz. Başarılar.",
};
