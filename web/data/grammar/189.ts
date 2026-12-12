import type { TopicContent } from "@/data/grammar/types";

export const topicContent189: TopicContent = {
  topicId: "189",
  level: "C2",
  title: "İleri Vurgu Cümleleri",
  titleEng: "Advanced Cleft Constructions",
  titleEx: "Cleft, Pseudo-Cleft, Emphasis",
  intro:
    "Bu bölümde **İleri Vurgu Cümleleri** bölümünde **\\Cleft\\**, **\\Pseudo-Cleft\\**, **\\Emphasis\\** kullanarak cleft ve pseudo-cleft ile odak vurgusunu öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "189-1",
        title: "İleri Vurgu Cümleleri",
        titleEn: "Advanced Cleft Constructions",
        paragraphs: [
          "**İleri Vurgu Cümleleri** ****\\Cleft\\**, **\\Pseudo-Cleft\\**, **\\Emphasis\\**** cümlede vurgulanacak ögeyi ayırır.",
          "**\\It-Cleft\\**: **\\It was John who called.\\** **\\Wh-Cleft\\** / **\\What I Need Is\\** konuşmada vurguludur.",
          "**\\Pseudo-Cleft\\** «ne … o» yapısına yakındır. **\\Emphasis\\** için ton ve odak birlikte kullanılır.",
          "Olayı anlat, ardından aynı bilgiyi **\\Cleft\\** ile yeniden vurgula.",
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
            en: "\\Cleft\\ sentences highlight one constituent.",
            tr: "Cleft cümleler tek bir ögeyi vurgular.",
            note: "Cleft",
          },
          {
            en: "It was the budget that \\cleft\\ the committee.",
            tr: "Bütçü komiteyi ikiye böldü.",
            note: "wordplay",
          },
          {
            en: "\\Pseudo-Cleft\\ — What I hate is waiting without explanation.",
            tr: "Nefret ettiğim şey açıklama olmadan beklemektir.",
            note: "Pseudo-Cleft",
          },
          {
            en: "\\Pseudo-Cleft\\ — What she did was call the supplier.",
            tr: "Yaptığı şey tedarikçiyi aramaktı.",
            note: "Pseudo-Cleft",
          },
          {
            en: "I do want to help, \\emphasis\\ on do.",
            tr: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
            note: "Emphasis",
          },
          {
            en: "What we need is \\emphasis\\ on clarity, not length.",
            tr: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
            note: "Emphasis",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "189-mc-1",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Cleft cümleler tek bir ögeyi vurgular." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "Pseudo-Cleft — What she did was call the supplier.",
        "It was the budget that cleft the committee.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-mc-2",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Bütçü komiteyi ikiye böldü." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "Pseudo-Cleft — What she did was call the supplier.",
        "Cleft sentences highlight one constituent.",
        "It was the budget that cleft the committee.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: It was the budget that cleft the committee..",
    },
    {
      id: "189-mc-3",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Nefret ettiğim şey açıklama olmadan beklemektir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "Cleft sentences highlight one constituent.",
        "It was the budget that cleft the committee.",
        "Pseudo-Cleft — What she did was call the supplier.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-mc-4",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Yaptığı şey tedarikçiyi aramaktı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What she did was call the supplier.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "It was the budget that cleft the committee.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-mc-5",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten yardım etmek istiyorum; vurgu do üzerinde." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was the budget that cleft the committee.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "Cleft sentences highlight one constituent.",
        "I do want to help, emphasis on do.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: I do want to help, emphasis on do..",
    },
    {
      id: "189-mc-6",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacımız olan uzunluk değil açıklığa vurgu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cleft sentences highlight one constituent.",
        "It was the budget that cleft the committee.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "What we need is emphasis on clarity, not length.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-mc-7",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"It was John who called" ifadesinin İngilizcesi hangisidir?',
      options: [
        "Cleft sentences highlight one constituent.",
        "It-Cleft",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "It was the budget that cleft the committee.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: It-Cleft.",
    },
    {
      id: "189-mc-8",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"Cleft sentences highlight one constituent." ne demektir?',
      options: [
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Cleft cümleler tek bir ögeyi vurgular..",
    },
    {
      id: "189-mc-9",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"It was the budget that cleft the committee." ne demektir?',
      options: [
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Bütçü komiteyi ikiye böldü..",
    },
    {
      id: "189-mc-10",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Pseudo-Cleft — What I hate is waiting without explanation." ne demektir?',
      options: [
        "Bütçü komiteyi ikiye böldü.",
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Nefret ettiğim şey açıklama olmadan beklemektir..",
    },
    {
      id: "189-mc-11",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." ne demektir?',
      options: [
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Yaptığı şey tedarikçiyi aramaktı..",
    },
    {
      id: "189-mc-12",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"I do want to help, emphasis on do." ne demektir?',
      options: [
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bütçü komiteyi ikiye böldü.",
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "189-mc-13",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"What we need is emphasis on clarity, not length." ne demektir?',
      options: [
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Bütçü komiteyi ikiye böldü.",
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: İhtiyacımız olan uzunluk değil açıklığa vurgu..",
    },
    {
      id: "189-mc-14",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"It-Cleft" ne demektir?',
      options: [
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Bütçü komiteyi ikiye böldü.",
        "It was John who called",
        "Cleft cümleler tek bir ögeyi vurgular.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: It was John who called.",
    },
    {
      id: "189-mc-15",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Cleft cümleler tek bir ögeyi vurgular." için doğru İngilizce hangisi?',
      options: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "It was the budget that cleft the committee.",
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-mc-16",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"Bütçü komiteyi ikiye böldü." için doğru İngilizce hangisi?',
      options: [
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "It was the budget that cleft the committee.",
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What she did was call the supplier.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It was the budget that cleft the committee..",
    },
    {
      id: "189-mc-17",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Nefret ettiğim şey açıklama olmadan beklemektir." için doğru İngilizce hangisi?',
      options: [
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "It was the budget that cleft the committee.",
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What she did was call the supplier.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-mc-18",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Yaptığı şey tedarikçiyi aramaktı." için doğru İngilizce hangisi?',
      options: [
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "It was the budget that cleft the committee.",
        "Pseudo-Cleft — What she did was call the supplier.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-mc-19",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten yardım etmek istiyorum; vurgu do üzerinde." için doğru İngilizce hangisi?',
      options: [
        "It was the budget that cleft the committee.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "I do want to help, emphasis on do.",
        "Cleft sentences highlight one constituent.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: I do want to help, emphasis on do..",
    },
    {
      id: "189-mc-20",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacımız olan uzunluk değil açıklığa vurgu." için doğru İngilizce hangisi?',
      options: [
        "Cleft sentences highlight one constituent.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "What we need is emphasis on clarity, not length.",
        "It was the budget that cleft the committee.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-mc-21",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"It was John who called" için doğru İngilizce hangisi?',
      options: [
        "It was the budget that cleft the committee.",
        "It-Cleft",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "Cleft sentences highlight one constituent.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: It-Cleft.",
    },
    {
      id: "189-mc-22",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Cleft sentences highlight one constituent." için Türkçesi hangisidir?',
      options: [
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Cleft cümleler tek bir ögeyi vurgular..",
    },
    {
      id: "189-mc-23",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"It was the budget that cleft the committee." için Türkçesi hangisidir?',
      options: [
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Bütçü komiteyi ikiye böldü.",
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Bütçü komiteyi ikiye böldü..",
    },
    {
      id: "189-mc-24",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Pseudo-Cleft — What I hate is waiting without explanation." için Türkçesi hangisidir?',
      options: [
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Cleft cümleler tek bir ögeyi vurgular.",
        "Bütçü komiteyi ikiye böldü.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Nefret ettiğim şey açıklama olmadan beklemektir..",
    },
    {
      id: "189-mc-25",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." için Türkçesi hangisidir?',
      options: [
        "Nefret ettiğim şey açıklama olmadan beklemektir.",
        "Bütçü komiteyi ikiye böldü.",
        "Yaptığı şey tedarikçiyi aramaktı.",
        "Cleft cümleler tek bir ögeyi vurgular.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yaptığı şey tedarikçiyi aramaktı..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "189-fb-1",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ sentences highlight one constituent.",
      answer: "Cleft",
      acceptedAnswers: ["Cleft"],
      explanation: "Tam cümle: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-fb-2",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the budget that _____ the committee.",
      answer: "cleft",
      acceptedAnswers: ["cleft"],
      explanation: "Tam cümle: It was the budget that cleft the committee..",
    },
    {
      id: "189-fb-3",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-fb-4",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What she did was call the supplier.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-5",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "189-fb-6",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-fb-7",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do _____ to help, emphasis on do.",
      answer: "want",
      acceptedAnswers: ["want"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "189-fb-8",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pseudo-Cleft — What she did was call the _____.",
      answer: "supplier",
      acceptedAnswers: ["supplier", "SUPPLIER"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-9",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ sentences highlight one constituent.",
      answer: "Cleft",
      acceptedAnswers: ["Cleft"],
      explanation: "Tam cümle: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-fb-10",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What she did was call the supplier.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-11",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-fb-12",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-fb-13",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "189-fb-14",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pseudo-Cleft — What she _____ was call the supplier.",
      answer: "did",
      acceptedAnswers: ["did", "DID"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-15",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pseudo-Cleft — What I hate is waiting without _____.",
      answer: "explanation",
      acceptedAnswers: ["explanation", "EXPLANATION"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-fb-16",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pseudo-Cleft — What she did was call the _____.",
      answer: "supplier",
      acceptedAnswers: ["supplier", "SUPPLIER"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-17",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-fb-18",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What she did was call the supplier.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-19",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "189-fb-20",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-fb-21",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-fb-22",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the budget that _____ the committee.",
      answer: "cleft",
      acceptedAnswers: ["cleft"],
      explanation: "Tam cümle: It was the budget that cleft the committee..",
    },
    {
      id: "189-fb-23",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Pseudo-Cleft — What I hate is _____ without explanation.",
      answer: "waiting",
      acceptedAnswers: ["waiting", "WAITING"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-fb-24",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What she did was call the supplier.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-fb-25",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "189-tf-1",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Cleft sentences highlight one constituent." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Cleft cümleler tek bir ögeyi vurgular..",
    },
    {
      id: "189-tf-2",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It was the budget that cleft the committee." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bütçü komiteyi ikiye böldü.".',
    },
    {
      id: "189-tf-3",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What I hate is waiting without explanation." ifadesinin Türkçesi "Nefret ettiğim şey açıklama olmadan beklemektir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Nefret ettiğim şey açıklama olmadan beklemektir..",
    },
    {
      id: "189-tf-4",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yaptığı şey tedarikçiyi aramaktı.".',
    },
    {
      id: "189-tf-5",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "189-tf-6",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
    },
    {
      id: "189-tf-7",
      subtopicId: "189-1",
      type: "true_false",
      prompt: '"It-Cleft" ifadesinin Türkçesi "It was John who called".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: It was John who called.",
    },
    {
      id: "189-tf-8",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Cleft sentences highlight one constituent." ifadesinin Türkçesi "Bütçü komiteyi ikiye böldü.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cleft cümleler tek bir ögeyi vurgular.".',
    },
    {
      id: "189-tf-9",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It was the budget that cleft the committee." ifadesinin Türkçesi "Bütçü komiteyi ikiye böldü.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bütçü komiteyi ikiye böldü..",
    },
    {
      id: "189-tf-10",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What I hate is waiting without explanation." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Nefret ettiğim şey açıklama olmadan beklemektir.".',
    },
    {
      id: "189-tf-11",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." ifadesinin Türkçesi "Yaptığı şey tedarikçiyi aramaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yaptığı şey tedarikçiyi aramaktı..",
    },
    {
      id: "189-tf-12",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
    },
    {
      id: "189-tf-13",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İhtiyacımız olan uzunluk değil açıklığa vurgu..",
    },
    {
      id: "189-tf-14",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It-Cleft" ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "It was John who called".',
    },
    {
      id: "189-tf-15",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Cleft sentences highlight one constituent." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Cleft cümleler tek bir ögeyi vurgular..",
    },
    {
      id: "189-tf-16",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It was the budget that cleft the committee." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bütçü komiteyi ikiye böldü.".',
    },
    {
      id: "189-tf-17",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What I hate is waiting without explanation." ifadesinin Türkçesi "Nefret ettiğim şey açıklama olmadan beklemektir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Nefret ettiğim şey açıklama olmadan beklemektir..",
    },
    {
      id: "189-tf-18",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yaptığı şey tedarikçiyi aramaktı.".',
    },
    {
      id: "189-tf-19",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Gerçekten yardım etmek istiyorum; vurgu do üzerinde..",
    },
    {
      id: "189-tf-20",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
    },
    {
      id: "189-tf-21",
      subtopicId: "189-1",
      type: "true_false",
      prompt: '"It-Cleft" ifadesinin Türkçesi "It was John who called".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: It was John who called.",
    },
    {
      id: "189-tf-22",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Cleft sentences highlight one constituent." ifadesinin Türkçesi "Bütçü komiteyi ikiye böldü.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Cleft cümleler tek bir ögeyi vurgular.".',
    },
    {
      id: "189-tf-23",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It was the budget that cleft the committee." ifadesinin Türkçesi "Bütçü komiteyi ikiye böldü.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bütçü komiteyi ikiye böldü..",
    },
    {
      id: "189-tf-24",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What I hate is waiting without explanation." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Nefret ettiğim şey açıklama olmadan beklemektir.".',
    },
    {
      id: "189-tf-25",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." ifadesinin Türkçesi "Yaptığı şey tedarikçiyi aramaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yaptığı şey tedarikçiyi aramaktı..",
    },
  ],
  exercisesMatching: [
    {
      id: "189-match-1",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "cleft",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft — What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
      ],
    },
    {
      id: "189-match-2",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft — What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "189-match-3",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Pseudo-Cleft — What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "189-match-4",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Pseudo-Cleft — What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
      ],
    },
    {
      id: "189-match-5",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Cleft",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
      ],
    },
    {
      id: "189-match-6",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "cleft",
          right: "Bütçü komiteyi ikiye böldü.",
        },
      ],
    },
    {
      id: "189-match-7",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Cleft",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
      ],
    },
    {
      id: "189-match-8",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "cleft",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft — What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
      ],
    },
    {
      id: "189-match-9",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft — What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "189-match-10",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Pseudo-Cleft — What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "189-match-11",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Pseudo-Cleft — What she did was call the supplier.",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
        {
          left: "emphasis",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
      ],
    },
    {
      id: "189-match-12",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "emphasis",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Cleft",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
      ],
    },
    {
      id: "189-match-13",
      subtopicId: "189-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "cleft",
          right: "Bütçü komiteyi ikiye böldü.",
        },
      ],
    },
    {
      id: "189-match-14",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Cleft",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "It was the budget that cleft the committee.",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
      ],
    },
    {
      id: "189-match-15",
      subtopicId: "189-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Cleft sentences highlight one constituent.",
          right: "Cleft cümleler tek bir ögeyi vurgular.",
        },
        {
          left: "cleft",
          right: "Bütçü komiteyi ikiye böldü.",
        },
        {
          left: "Pseudo-Cleft — What I hate is waiting without explanation.",
          right: "Nefret ettiğim şey açıklama olmadan beklemektir.",
        },
        {
          left: "Pseudo-Cleft",
          right: "Yaptığı şey tedarikçiyi aramaktı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "189-cw-1",
      subtopicId: "189-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Cleft cümleler tek bir ögeyi vurgular." karşılığındaki kelime',
          answer: "CLEFT",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Cleft cümleler tek bir ögeyi vurgular." karşılığındaki kelime',
          answer: "SENTENCES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Cleft cümleler tek bir ögeyi vurgular." karşılığındaki kelime',
          answer: "HIGHLIGHT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Cleft cümleler tek bir ögeyi vurgular." karşılığındaki kelime',
          answer: "ONE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Cleft cümleler tek bir ögeyi vurgular." karşılığındaki kelime',
          answer: "CONSTITUENT",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Bütçü komiteyi ikiye böldü." karşılığındaki kelime',
          answer: "BUDGET",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Bütçü komiteyi ikiye böldü." karşılığındaki kelime',
          answer: "COMMITTEE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Nefret ettiğim şey açıklama olmadan beklemektir." karşılığındaki kelime',
          answer: "PSEUDOCLEFT",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Nefret ettiğim şey açıklama olmadan beklemektir." karşılığındaki kelime',
          answer: "HATE",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Nefret ettiğim şey açıklama olmadan beklemektir." karşılığındaki kelime',
          answer: "WAITING",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Nefret ettiğim şey açıklama olmadan beklemektir." karşılığındaki kelime',
          answer: "WITHOUT",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Nefret ettiğim şey açıklama olmadan beklemektir." karşılığındaki kelime',
          answer: "EXPLANATION",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Yaptığı şey tedarikçiyi aramaktı." karşılığındaki kelime',
          answer: "DID",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Yaptığı şey tedarikçiyi aramaktı." karşılığındaki kelime',
          answer: "CALL",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Yaptığı şey tedarikçiyi aramaktı." karşılığındaki kelime',
          answer: "SUPPLIER",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "189-listen-1",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cleft sentences highlight one constituent.",
      answer: "Cleft sentences highlight one constituent.",
      acceptedAnswers: [
        "Cleft sentences highlight one constituent.",
        "Cleft sentences highlight one constituent",
      ],
      explanation: "Duyulan ifade: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-listen-2",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It was the budget that cleft the committee.",
      answer: "It was the budget that cleft the committee.",
      acceptedAnswers: [
        "It was the budget that cleft the committee.",
        "it was the budget that cleft the committee.",
        "It was the budget that cleft the committee",
      ],
      explanation:
        "Duyulan ifade: It was the budget that cleft the committee..",
    },
    {
      id: "189-listen-3",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pseudo-Cleft",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation: "Duyulan ifade: Pseudo-Cleft.",
    },
    {
      id: "189-listen-4",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pseudo-Cleft — What she did was call the supplier.",
      answer: "Pseudo-Cleft — What she did was call the supplier.",
      acceptedAnswers: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "Pseudo-Cleft — What she did was call the supplier",
      ],
      explanation:
        "Duyulan ifade: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-listen-5",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "189-listen-6",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "189-listen-7",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "189-listen-8",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Cleft sentences highlight one constituent.",
      answer: "Cleft sentences highlight one constituent.",
      acceptedAnswers: [
        "Cleft sentences highlight one constituent.",
        "Cleft sentences highlight one constituent",
      ],
      explanation: "Duyulan ifade: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-listen-9",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "cleft",
      answer: "cleft",
      acceptedAnswers: ["cleft"],
      explanation: "Duyulan ifade: cleft.",
    },
    {
      id: "189-listen-10",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pseudo-Cleft — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft — What I hate is waiting without explanation.",
      acceptedAnswers: [
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "pseudo-cleft — what i hate is waiting without explanation.",
        "Pseudo-Cleft — What I hate is waiting without explanation",
      ],
      explanation:
        "Duyulan ifade: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-listen-11",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Pseudo-Cleft — What she did was call the supplier.",
      answer: "Pseudo-Cleft — What she did was call the supplier.",
      acceptedAnswers: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "Pseudo-Cleft — What she did was call the supplier",
      ],
      explanation:
        "Duyulan ifade: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "189-listen-12",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "189-listen-13",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "What we need is emphasis on clarity, not length.",
      answer: "What we need is emphasis on clarity, not length.",
      acceptedAnswers: [
        "What we need is emphasis on clarity, not length.",
        "What we need is emphasis on clarity, not length",
      ],
      explanation:
        "Duyulan ifade: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-listen-14",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "189-listen-15",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Cleft",
      answer: "Cleft",
      acceptedAnswers: ["Cleft"],
      explanation: "Duyulan ifade: Cleft.",
    },
    {
      id: "189-listen-16",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It was the budget that cleft the committee.",
      answer: "It was the budget that cleft the committee.",
      acceptedAnswers: [
        "It was the budget that cleft the committee.",
        "it was the budget that cleft the committee.",
        "It was the budget that cleft the committee",
      ],
      explanation:
        "Duyulan ifade: It was the budget that cleft the committee..",
    },
    {
      id: "189-listen-17",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Pseudo-Cleft — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft — What I hate is waiting without explanation.",
      acceptedAnswers: [
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "pseudo-cleft — what i hate is waiting without explanation.",
        "Pseudo-Cleft — What I hate is waiting without explanation",
      ],
      explanation:
        "Duyulan ifade: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "189-listen-18",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pseudo-Cleft",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation: "Duyulan ifade: Pseudo-Cleft.",
    },
    {
      id: "189-listen-19",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "189-listen-20",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "What we need is emphasis on clarity, not length.",
      answer: "What we need is emphasis on clarity, not length.",
      acceptedAnswers: [
        "What we need is emphasis on clarity, not length.",
        "What we need is emphasis on clarity, not length",
      ],
      explanation:
        "Duyulan ifade: What we need is emphasis on clarity, not length..",
    },
    {
      id: "189-listen-21",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "189-listen-22",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Cleft sentences highlight one constituent.",
      answer: "Cleft sentences highlight one constituent.",
      acceptedAnswers: [
        "Cleft sentences highlight one constituent.",
        "Cleft sentences highlight one constituent",
      ],
      explanation: "Duyulan ifade: Cleft sentences highlight one constituent..",
    },
    {
      id: "189-listen-23",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It was the budget that cleft the committee.",
      answer: "It was the budget that cleft the committee.",
      acceptedAnswers: [
        "It was the budget that cleft the committee.",
        "it was the budget that cleft the committee.",
        "It was the budget that cleft the committee",
      ],
      explanation:
        "Duyulan ifade: It was the budget that cleft the committee..",
    },
    {
      id: "189-listen-24",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Pseudo-Cleft",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation: "Duyulan ifade: Pseudo-Cleft.",
    },
    {
      id: "189-listen-25",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pseudo-Cleft — What she did was call the supplier.",
      answer: "Pseudo-Cleft — What she did was call the supplier.",
      acceptedAnswers: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "Pseudo-Cleft — What she did was call the supplier",
      ],
      explanation:
        "Duyulan ifade: Pseudo-Cleft — What she did was call the supplier..",
    },
  ],
  quiz: [
    {
      id: "quiz-189-mc-1",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Yaptığı şey tedarikçiyi aramaktı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What we need is emphasis on clarity, not length.",
        "It-Cleft",
        "I do want to help, emphasis on do.",
        "Pseudo-Cleft — What she did was call the supplier.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "quiz-189-mc-2",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Gerçekten yardım etmek istiyorum; vurgu do üzerinde." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What we need is emphasis on clarity, not length.",
        "Pseudo-Cleft — What she did was call the supplier.",
        "I do want to help, emphasis on do.",
        "It-Cleft",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: I do want to help, emphasis on do..",
    },
    {
      id: "quiz-189-mc-3",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacımız olan uzunluk değil açıklığa vurgu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "It-Cleft",
        "What we need is emphasis on clarity, not length.",
        "I do want to help, emphasis on do.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: What we need is emphasis on clarity, not length..",
    },
    {
      id: "quiz-189-mc-4",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt: '"It was John who called" ifadesinin İngilizcesi hangisidir?',
      options: [
        "It-Cleft",
        "What we need is emphasis on clarity, not length.",
        "I do want to help, emphasis on do.",
        "Pseudo-Cleft — What she did was call the supplier.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: It-Cleft.",
    },
    {
      id: "quiz-189-mc-5",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Cleft cümleler tek bir ögeyi vurgular." ifadesinin İngilizcesi hangisidir?',
      options: [
        "I do want to help, emphasis on do.",
        "What we need is emphasis on clarity, not length.",
        "Pseudo-Cleft — What she did was call the supplier.",
        "Cleft sentences highlight one constituent.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Cleft sentences highlight one constituent..",
    },
    {
      id: "quiz-189-mc-6",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Bütçü komiteyi ikiye böldü." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was the budget that cleft the committee.",
        "I do want to help, emphasis on do.",
        "Pseudo-Cleft — What she did was call the supplier.",
        "What we need is emphasis on clarity, not length.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: It was the budget that cleft the committee..",
    },
    {
      id: "quiz-189-mc-7",
      subtopicId: "189-1",
      type: "multiple_choice",
      prompt:
        '"Nefret ettiğim şey açıklama olmadan beklemektir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "I do want to help, emphasis on do.",
        "Pseudo-Cleft — What I hate is waiting without explanation.",
        "What we need is emphasis on clarity, not length.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "quiz-189-fb-1",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I hate is waiting without explanation.",
      answer: "Pseudo-Cleft",
      acceptedAnswers: ["Pseudo-Cleft"],
      explanation:
        "Tam cümle: Pseudo-Cleft — What I hate is waiting without explanation..",
    },
    {
      id: "quiz-189-fb-2",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What we need is _____ on clarity, not length.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation:
        "Tam cümle: What we need is emphasis on clarity, not length..",
    },
    {
      id: "quiz-189-fb-3",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: I do want to help, _____ on do.",
      answer: "emphasis",
      acceptedAnswers: ["emphasis", "EMPHASIS"],
      explanation: "Tam cümle: I do want to help, emphasis on do..",
    },
    {
      id: "quiz-189-fb-4",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the _____ that cleft the committee.",
      answer: "budget",
      acceptedAnswers: ["budget"],
      explanation: "Tam cümle: It was the budget that cleft the committee..",
    },
    {
      id: "quiz-189-fb-5",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ sentences highlight one constituent.",
      answer: "Cleft",
      acceptedAnswers: ["Cleft"],
      explanation: "Tam cümle: Cleft sentences highlight one constituent..",
    },
    {
      id: "quiz-189-fb-6",
      subtopicId: "189-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was the budget that _____ the committee.",
      answer: "cleft",
      acceptedAnswers: ["cleft"],
      explanation: "Tam cümle: It was the budget that cleft the committee..",
    },
    {
      id: "quiz-189-tf-1",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Pseudo-Cleft — What she did was call the supplier." ifadesinin Türkçesi "Yaptığı şey tedarikçiyi aramaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yaptığı şey tedarikçiyi aramaktı..",
    },
    {
      id: "quiz-189-tf-2",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi "Yaptığı şey tedarikçiyi aramaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.".',
    },
    {
      id: "quiz-189-tf-3",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi "İhtiyacımız olan uzunluk değil açıklığa vurgu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İhtiyacımız olan uzunluk değil açıklığa vurgu..",
    },
    {
      id: "quiz-189-tf-4",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It-Cleft" ifadesinin Türkçesi "Yaptığı şey tedarikçiyi aramaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "It was John who called".',
    },
    {
      id: "quiz-189-tf-5",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"Cleft sentences highlight one constituent." ifadesinin Türkçesi "Cleft cümleler tek bir ögeyi vurgular.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Cleft cümleler tek bir ögeyi vurgular..",
    },
    {
      id: "quiz-189-tf-6",
      subtopicId: "189-1",
      type: "true_false",
      prompt:
        '"It was the budget that cleft the committee." ifadesinin Türkçesi "Yaptığı şey tedarikçiyi aramaktı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bütçü komiteyi ikiye böldü.".',
    },
    {
      id: "quiz-189-listen-1",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Pseudo-Cleft — What she did was call the supplier.",
      answer: "Pseudo-Cleft — What she did was call the supplier.",
      acceptedAnswers: [
        "Pseudo-Cleft — What she did was call the supplier.",
        "Pseudo-Cleft — What she did was call the supplier",
      ],
      explanation:
        "Duyulan ifade: Pseudo-Cleft — What she did was call the supplier..",
    },
    {
      id: "quiz-189-listen-2",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "i do want to help, emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation: "Duyulan ifade: I do want to help, emphasis on do..",
    },
    {
      id: "quiz-189-listen-3",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "emphasis",
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation: "Duyulan ifade: emphasis.",
    },
    {
      id: "quiz-189-listen-4",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "quiz-189-listen-5",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Cleft sentences highlight one constituent.",
      answer: "Cleft sentences highlight one constituent.",
      acceptedAnswers: [
        "Cleft sentences highlight one constituent.",
        "Cleft sentences highlight one constituent",
      ],
      explanation: "Duyulan ifade: Cleft sentences highlight one constituent..",
    },
    {
      id: "quiz-189-listen-6",
      subtopicId: "189-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "cleft",
      answer: "cleft",
      acceptedAnswers: ["cleft"],
      explanation: "Duyulan ifade: cleft.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Vurgu Cümleleri bölümünü pekiştiren quiz. Başarılar.",
};
