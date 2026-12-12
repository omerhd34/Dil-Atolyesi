import type { TopicContent } from "@/data/grammar/types";

export const topicContent166: TopicContent = {
  topicId: "166",
  level: "C1",
  title: "İleri Cleft ve Pseudo-Cleft Cümleleri",
  titleEng: "Advanced Cleft and Pseudo-Cleft Sentences",
  titleEx: "It-Cleft, Wh-Cleft, What I Need Is",
  intro:
    "Bu bölümde **İleri Cleft ve Pseudo-Cleft Cümleleri** bölümünde **\\It-Cleft\\**, **\\Wh-Cleft\\**, **\\What I Need Is\\** kullanarak cleft ve pseudo-cleft ile odak vurgusunu öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "166-1",
        title: "İleri Cleft ve Pseudo-Cleft Cümleleri",
        titleEn: "Advanced Cleft and Pseudo-Cleft Sentences",
        paragraphs: [
          "**İleri Cleft ve Pseudo-Cleft Cümleleri** ****\\It-Cleft\\**, **\\Wh-Cleft\\**, **\\What I Need Is\\**** cümlede vurgulanacak ögeyi ayırır.",
          "**\\It-Cleft\\**: **\\It was John who called.\\** **\\Wh-Cleft\\** / **\\What I Need Is\\** konuşmada vurguludur.",
          "**\\Pseudo-Cleft\\** «ne … o» yapısına yakındır. **\\Emphasis\\** için ton ve odak birlikte kullanılır.",
          "Olayı anlat, ardından aynı bilgiyi **\\It-Cleft\\** ile yeniden vurgula.",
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
            en: "\\It-Cleft\\ — It was Maria who solved the problem.",
            tr: "Sorunu çözen Mariaydı.",
            note: "It-Cleft",
          },
          {
            en: "\\It-Cleft\\ — It is honesty that I value most.",
            tr: "En çok değer verdiğim şey dürüstlüktür.",
            note: "It-Cleft",
          },
          {
            en: "\\Wh-Cleft\\ — What I need is a clear deadline.",
            tr: "İhtiyacım olan şey net bir son tarih.",
            note: "Wh-Cleft",
          },
          {
            en: "\\Wh-Cleft\\ — What surprised me was their silence.",
            tr: "Beni şaşırtan onların sessizliğiydi.",
            note: "Wh-Cleft",
          },
          {
            en: "\\What I need is\\ more time, not more rules.",
            tr: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
            note: "What I Need Is",
          },
          {
            en: "\\What I need is\\ someone I can trust.",
            tr: "İhtiyacım olan güvenebileceğim biri.",
            note: "What I Need Is",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "166-mc-1",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"Sorunu çözen Mariaydı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It was Maria who solved the problem.",
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What surprised me was their silence.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-mc-2",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"En çok değer verdiğim şey dürüstlüktür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What I need is a clear deadline.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-mc-3",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan şey net bir son tarih." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What I need is a clear deadline.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-mc-4",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Beni şaşırtan onların sessizliğiydi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It was Maria who solved the problem.",
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What I need is a clear deadline.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-mc-5",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan daha fazla kural değil, daha fazla zaman." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Cleft — What I need is a clear deadline.",
        "What I need is more time, not more rules.",
        "It-Cleft — It was Maria who solved the problem.",
        "It-Cleft — It is honesty that I value most.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: What I need is more time, not more rules..",
    },
    {
      id: "166-mc-6",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan güvenebileceğim biri." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What I need is a clear deadline.",
        "What I need is someone I can trust.",
        "It-Cleft — It was Maria who solved the problem.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: What I need is someone I can trust..",
    },
    {
      id: "166-mc-7",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"It was John who called" ifadesinin İngilizcesi hangisidir?',
      options: [
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It is honesty that I value most.",
        "It-Cleft",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: It-Cleft.",
    },
    {
      id: "166-mc-8",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"It-Cleft — It was Maria who solved the problem." ne demektir?',
      options: [
        "Sorunu çözen Mariaydı.",
        "İhtiyacım olan şey net bir son tarih.",
        "En çok değer verdiğim şey dürüstlüktür.",
        "Beni şaşırtan onların sessizliğiydi.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Sorunu çözen Mariaydı..",
    },
    {
      id: "166-mc-9",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"It-Cleft — It is honesty that I value most." ne demektir?',
      options: [
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan şey net bir son tarih.",
        "En çok değer verdiğim şey dürüstlüktür.",
        "Sorunu çözen Mariaydı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: En çok değer verdiğim şey dürüstlüktür..",
    },
    {
      id: "166-mc-10",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"Wh-Cleft — What I need is a clear deadline." ne demektir?',
      options: [
        "En çok değer verdiğim şey dürüstlüktür.",
        "Sorunu çözen Mariaydı.",
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan şey net bir son tarih.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: İhtiyacım olan şey net bir son tarih..",
    },
    {
      id: "166-mc-11",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"Wh-Cleft — What surprised me was their silence." ne demektir?',
      options: [
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan şey net bir son tarih.",
        "En çok değer verdiğim şey dürüstlüktür.",
        "Sorunu çözen Mariaydı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Beni şaşırtan onların sessizliğiydi..",
    },
    {
      id: "166-mc-12",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"What I need is more time, not more rules." ne demektir?',
      options: [
        "Sorunu çözen Mariaydı.",
        "İhtiyacım olan şey net bir son tarih.",
        "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        "En çok değer verdiğim şey dürüstlüktür.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: İhtiyacım olan daha fazla kural değil, daha fazla zaman..",
    },
    {
      id: "166-mc-13",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"What I need is someone I can trust." ne demektir?',
      options: [
        "En çok değer verdiğim şey dürüstlüktür.",
        "Sorunu çözen Mariaydı.",
        "İhtiyacım olan güvenebileceğim biri.",
        "İhtiyacım olan şey net bir son tarih.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: İhtiyacım olan güvenebileceğim biri..",
    },
    {
      id: "166-mc-14",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"It-Cleft" ne demektir?',
      options: [
        "En çok değer verdiğim şey dürüstlüktür.",
        "It was John who called",
        "Sorunu çözen Mariaydı.",
        "İhtiyacım olan şey net bir son tarih.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: It was John who called.",
    },
    {
      id: "166-mc-15",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"Sorunu çözen Mariaydı." için doğru İngilizce hangisi?',
      options: [
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It was Maria who solved the problem.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-mc-16",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"En çok değer verdiğim şey dürüstlüktür." için doğru İngilizce hangisi?',
      options: [
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It was Maria who solved the problem.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-mc-17",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan şey net bir son tarih." için doğru İngilizce hangisi?',
      options: [
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It is honesty that I value most.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-mc-18",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Beni şaşırtan onların sessizliğiydi." için doğru İngilizce hangisi?',
      options: [
        "It-Cleft — It is honesty that I value most.",
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What I need is a clear deadline.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-mc-19",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan daha fazla kural değil, daha fazla zaman." için doğru İngilizce hangisi?',
      options: [
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It is honesty that I value most.",
        "It-Cleft — It was Maria who solved the problem.",
        "What I need is more time, not more rules.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: What I need is more time, not more rules..",
    },
    {
      id: "166-mc-20",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan güvenebileceğim biri." için doğru İngilizce hangisi?',
      options: [
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft — It is honesty that I value most.",
        "What I need is someone I can trust.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: What I need is someone I can trust..",
    },
    {
      id: "166-mc-21",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"It was John who called" için doğru İngilizce hangisi?',
      options: [
        "It-Cleft — It was Maria who solved the problem.",
        "Wh-Cleft — What I need is a clear deadline.",
        "It-Cleft",
        "It-Cleft — It is honesty that I value most.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: It-Cleft.",
    },
    {
      id: "166-mc-22",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"It-Cleft — It was Maria who solved the problem." için Türkçesi hangisidir?',
      options: [
        "İhtiyacım olan şey net bir son tarih.",
        "Beni şaşırtan onların sessizliğiydi.",
        "Sorunu çözen Mariaydı.",
        "En çok değer verdiğim şey dürüstlüktür.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Sorunu çözen Mariaydı..",
    },
    {
      id: "166-mc-23",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"It-Cleft — It is honesty that I value most." için Türkçesi hangisidir?',
      options: [
        "Sorunu çözen Mariaydı.",
        "Beni şaşırtan onların sessizliğiydi.",
        "İhtiyacım olan şey net bir son tarih.",
        "En çok değer verdiğim şey dürüstlüktür.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: En çok değer verdiğim şey dürüstlüktür..",
    },
    {
      id: "166-mc-24",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Wh-Cleft — What I need is a clear deadline." için Türkçesi hangisidir?',
      options: [
        "İhtiyacım olan şey net bir son tarih.",
        "En çok değer verdiğim şey dürüstlüktür.",
        "Sorunu çözen Mariaydı.",
        "Beni şaşırtan onların sessizliğiydi.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: İhtiyacım olan şey net bir son tarih..",
    },
    {
      id: "166-mc-25",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Wh-Cleft — What surprised me was their silence." için Türkçesi hangisidir?',
      options: [
        "İhtiyacım olan şey net bir son tarih.",
        "En çok değer verdiğim şey dürüstlüktür.",
        "Beni şaşırtan onların sessizliğiydi.",
        "Sorunu çözen Mariaydı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Beni şaşırtan onların sessizliğiydi..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "166-fb-1",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-fb-2",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-fb-3",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I need is a clear deadline.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-fb-4",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What surprised me was their silence.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation:
        "Tam cümle: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-fb-5",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: What I _____ Is",
      answer: "Need",
      acceptedAnswers: ["Need"],
      explanation: "Tam cümle: What I Need Is.",
    },
    {
      id: "166-fb-6",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wh-Cleft — What I _____ is a clear deadline.",
      answer: "need",
      acceptedAnswers: ["need"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-fb-7",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-fb-8",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-fb-9",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-fb-10",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What surprised me was their silence.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation:
        "Tam cümle: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-fb-11",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I need is a clear deadline.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-fb-12",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: What I need is someone I can _____.",
      answer: "trust",
      acceptedAnswers: ["trust"],
      explanation: "Tam cümle: What I need is someone I can trust..",
    },
    {
      id: "166-fb-13",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: What I _____ Is",
      answer: "Need",
      acceptedAnswers: ["Need"],
      explanation: "Tam cümle: What I Need Is.",
    },
    {
      id: "166-fb-14",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-fb-15",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-fb-16",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-fb-17",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I need is a clear deadline.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-fb-18",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What surprised me was their silence.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation:
        "Tam cümle: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-fb-19",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What I need is more time, not _____ rules.",
      answer: "more",
      acceptedAnswers: ["more"],
      explanation: "Tam cümle: What I need is more time, not more rules..",
    },
    {
      id: "166-fb-20",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: What I need is _____ I can trust.",
      answer: "someone",
      acceptedAnswers: ["someone"],
      explanation: "Tam cümle: What I need is someone I can trust..",
    },
    {
      id: "166-fb-21",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-fb-22",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-fb-23",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-fb-24",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What surprised me was their silence.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation:
        "Tam cümle: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-fb-25",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I need is a clear deadline.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "166-tf-1",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It was Maria who solved the problem." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorunu çözen Mariaydı..",
    },
    {
      id: "166-tf-2",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It is honesty that I value most." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "En çok değer verdiğim şey dürüstlüktür.".',
    },
    {
      id: "166-tf-3",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What I need is a clear deadline." ifadesinin Türkçesi "İhtiyacım olan şey net bir son tarih.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacım olan şey net bir son tarih..",
    },
    {
      id: "166-tf-4",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What surprised me was their silence." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Beni şaşırtan onların sessizliğiydi.".',
    },
    {
      id: "166-tf-5",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is more time, not more rules." ifadesinin Türkçesi "İhtiyacım olan daha fazla kural değil, daha fazla zaman.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İhtiyacım olan daha fazla kural değil, daha fazla zaman..",
    },
    {
      id: "166-tf-6",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is someone I can trust." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacım olan güvenebileceğim biri.".',
    },
    {
      id: "166-tf-7",
      subtopicId: "166-1",
      type: "true_false",
      prompt: '"It-Cleft" ifadesinin Türkçesi "It was John who called".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: It was John who called.",
    },
    {
      id: "166-tf-8",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It was Maria who solved the problem." ifadesinin Türkçesi "En çok değer verdiğim şey dürüstlüktür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorunu çözen Mariaydı.".',
    },
    {
      id: "166-tf-9",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It is honesty that I value most." ifadesinin Türkçesi "En çok değer verdiğim şey dürüstlüktür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: En çok değer verdiğim şey dürüstlüktür..",
    },
    {
      id: "166-tf-10",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What I need is a clear deadline." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacım olan şey net bir son tarih.".',
    },
    {
      id: "166-tf-11",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What surprised me was their silence." ifadesinin Türkçesi "Beni şaşırtan onların sessizliğiydi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Beni şaşırtan onların sessizliğiydi..",
    },
    {
      id: "166-tf-12",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is more time, not more rules." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacım olan daha fazla kural değil, daha fazla zaman.".',
    },
    {
      id: "166-tf-13",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is someone I can trust." ifadesinin Türkçesi "İhtiyacım olan güvenebileceğim biri.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacım olan güvenebileceğim biri..",
    },
    {
      id: "166-tf-14",
      subtopicId: "166-1",
      type: "true_false",
      prompt: '"It-Cleft" ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "It was John who called".',
    },
    {
      id: "166-tf-15",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It was Maria who solved the problem." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorunu çözen Mariaydı..",
    },
    {
      id: "166-tf-16",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It is honesty that I value most." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "En çok değer verdiğim şey dürüstlüktür.".',
    },
    {
      id: "166-tf-17",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What I need is a clear deadline." ifadesinin Türkçesi "İhtiyacım olan şey net bir son tarih.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacım olan şey net bir son tarih..",
    },
    {
      id: "166-tf-18",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What surprised me was their silence." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Beni şaşırtan onların sessizliğiydi.".',
    },
    {
      id: "166-tf-19",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is more time, not more rules." ifadesinin Türkçesi "İhtiyacım olan daha fazla kural değil, daha fazla zaman.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: İhtiyacım olan daha fazla kural değil, daha fazla zaman..",
    },
    {
      id: "166-tf-20",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is someone I can trust." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacım olan güvenebileceğim biri.".',
    },
    {
      id: "166-tf-21",
      subtopicId: "166-1",
      type: "true_false",
      prompt: '"It-Cleft" ifadesinin Türkçesi "It was John who called".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: It was John who called.",
    },
    {
      id: "166-tf-22",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It was Maria who solved the problem." ifadesinin Türkçesi "En çok değer verdiğim şey dürüstlüktür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Sorunu çözen Mariaydı.".',
    },
    {
      id: "166-tf-23",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It is honesty that I value most." ifadesinin Türkçesi "En çok değer verdiğim şey dürüstlüktür.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: En çok değer verdiğim şey dürüstlüktür..",
    },
    {
      id: "166-tf-24",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What I need is a clear deadline." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "İhtiyacım olan şey net bir son tarih.".',
    },
    {
      id: "166-tf-25",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What surprised me was their silence." ifadesinin Türkçesi "Beni şaşırtan onların sessizliğiydi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Beni şaşırtan onların sessizliğiydi..",
    },
  ],
  exercisesMatching: [
    {
      id: "166-match-1",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft — It was Maria who solved the problem.",
          right: "Sorunu çözen Mariaydı.",
        },
        {
          left: "It-Cleft",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "Wh-Cleft — What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
      ],
    },
    {
      id: "166-match-2",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft — It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft — What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-3",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Wh-Cleft — What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-4",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Wh-Cleft — What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
      ],
    },
    {
      id: "166-match-5",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-6",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "It-Cleft — It was Maria who solved the problem.",
          right: "Sorunu çözen Mariaydı.",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-7",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft — What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-8",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft — It was Maria who solved the problem.",
          right: "Sorunu çözen Mariaydı.",
        },
        {
          left: "It-Cleft",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "Wh-Cleft — What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
      ],
    },
    {
      id: "166-match-9",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It-Cleft — It is honesty that I value most.",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft — What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-10",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Wh-Cleft — What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
      ],
    },
    {
      id: "166-match-11",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Wh-Cleft — What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
      ],
    },
    {
      id: "166-match-12",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "What I need is more time, not more rules.",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-13",
      subtopicId: "166-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What I need is someone I can trust.",
          right: "İhtiyacım olan güvenebileceğim biri.",
        },
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "It-Cleft — It was Maria who solved the problem.",
          right: "Sorunu çözen Mariaydı.",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
      ],
    },
    {
      id: "166-match-14",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It-Cleft",
          right: "It was John who called",
        },
        {
          left: "Wh-Cleft",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft — What surprised me was their silence.",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
        {
          left: "What I need is",
          right: "İhtiyacım olan daha fazla kural değil, daha fazla zaman.",
        },
      ],
    },
    {
      id: "166-match-15",
      subtopicId: "166-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It-Cleft — It was Maria who solved the problem.",
          right: "Sorunu çözen Mariaydı.",
        },
        {
          left: "It-Cleft",
          right: "En çok değer verdiğim şey dürüstlüktür.",
        },
        {
          left: "Wh-Cleft — What I need is a clear deadline.",
          right: "İhtiyacım olan şey net bir son tarih.",
        },
        {
          left: "Wh-Cleft",
          right: "Beni şaşırtan onların sessizliğiydi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "166-cw-1",
      subtopicId: "166-1",
      type: "crossword",
      rows: 15,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Sorunu çözen Mariaydı." karşılığındaki kelime',
          answer: "ITCLEFT",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Sorunu çözen Mariaydı." karşılığındaki kelime',
          answer: "MARIA",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Sorunu çözen Mariaydı." karşılığındaki kelime',
          answer: "SOLVED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Sorunu çözen Mariaydı." karşılığındaki kelime',
          answer: "PROBLEM",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"En çok değer verdiğim şey dürüstlüktür." karşılığındaki kelime',
          answer: "HONESTY",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"En çok değer verdiğim şey dürüstlüktür." karşılığındaki kelime',
          answer: "VALUE",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"En çok değer verdiğim şey dürüstlüktür." karşılığındaki kelime',
          answer: "MOST",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"İhtiyacım olan şey net bir son tarih." karşılığındaki kelime',
          answer: "WHCLEFT",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"İhtiyacım olan şey net bir son tarih." karşılığındaki kelime',
          answer: "NEED",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"İhtiyacım olan şey net bir son tarih." karşılığındaki kelime',
          answer: "CLEAR",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"İhtiyacım olan şey net bir son tarih." karşılığındaki kelime',
          answer: "DEADLINE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Beni şaşırtan onların sessizliğiydi." karşılığındaki kelime',
          answer: "SURPRISED",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Beni şaşırtan onların sessizliğiydi." karşılığındaki kelime',
          answer: "SILENCE",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"İhtiyacım olan daha fazla kural değil, daha fazla zaman." karşılığındaki kelime',
          answer: "MORE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"İhtiyacım olan daha fazla kural değil, daha fazla zaman." karşılığındaki kelime',
          answer: "TIME",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "166-listen-1",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft — It was Maria who solved the problem.",
      answer: "It-Cleft — It was Maria who solved the problem.",
      acceptedAnswers: [
        "It-Cleft — It was Maria who solved the problem.",
        "it-cleft — it was maria who solved the problem.",
        "It-Cleft — It was Maria who solved the problem",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-listen-2",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It-Cleft — It is honesty that I value most.",
      answer: "It-Cleft — It is honesty that I value most.",
      acceptedAnswers: [
        "It-Cleft — It is honesty that I value most.",
        "it-cleft — it is honesty that i value most.",
        "It-Cleft — It is honesty that I value most",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-listen-3",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Cleft",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Duyulan ifade: Wh-Cleft.",
    },
    {
      id: "166-listen-4",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Cleft — What surprised me was their silence.",
      answer: "Wh-Cleft — What surprised me was their silence.",
      acceptedAnswers: [
        "Wh-Cleft — What surprised me was their silence.",
        "Wh-Cleft — What surprised me was their silence",
      ],
      explanation:
        "Duyulan ifade: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-listen-5",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "What I need is more time, not more rules.",
      answer: "What I need is more time, not more rules.",
      acceptedAnswers: [
        "What I need is more time, not more rules.",
        "what i need is more time, not more rules.",
        "What I need is more time, not more rules",
      ],
      explanation: "Duyulan ifade: What I need is more time, not more rules..",
    },
    {
      id: "166-listen-6",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "What I need is",
      answer: "What I need is",
      acceptedAnswers: ["What I need is", "what i need is"],
      explanation: "Duyulan ifade: What I need is.",
    },
    {
      id: "166-listen-7",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "166-listen-8",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It-Cleft — It was Maria who solved the problem.",
      answer: "It-Cleft — It was Maria who solved the problem.",
      acceptedAnswers: [
        "It-Cleft — It was Maria who solved the problem.",
        "it-cleft — it was maria who solved the problem.",
        "It-Cleft — It was Maria who solved the problem",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-listen-9",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "166-listen-10",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Cleft — What I need is a clear deadline.",
      answer: "Wh-Cleft — What I need is a clear deadline.",
      acceptedAnswers: [
        "Wh-Cleft — What I need is a clear deadline.",
        "wh-cleft — what i need is a clear deadline.",
        "Wh-Cleft — What I need is a clear deadline",
      ],
      explanation:
        "Duyulan ifade: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-listen-11",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wh-Cleft — What surprised me was their silence.",
      answer: "Wh-Cleft — What surprised me was their silence.",
      acceptedAnswers: [
        "Wh-Cleft — What surprised me was their silence.",
        "Wh-Cleft — What surprised me was their silence",
      ],
      explanation:
        "Duyulan ifade: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "166-listen-12",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "What I need is",
      answer: "What I need is",
      acceptedAnswers: ["What I need is", "what i need is"],
      explanation: "Duyulan ifade: What I need is.",
    },
    {
      id: "166-listen-13",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "What I need is someone I can trust.",
      answer: "What I need is someone I can trust.",
      acceptedAnswers: [
        "What I need is someone I can trust.",
        "what i need is someone i can trust.",
        "What I need is someone I can trust",
      ],
      explanation: "Duyulan ifade: What I need is someone I can trust..",
    },
    {
      id: "166-listen-14",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "166-listen-15",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "166-listen-16",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft — It is honesty that I value most.",
      answer: "It-Cleft — It is honesty that I value most.",
      acceptedAnswers: [
        "It-Cleft — It is honesty that I value most.",
        "it-cleft — it is honesty that i value most.",
        "It-Cleft — It is honesty that I value most",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-listen-17",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Wh-Cleft — What I need is a clear deadline.",
      answer: "Wh-Cleft — What I need is a clear deadline.",
      acceptedAnswers: [
        "Wh-Cleft — What I need is a clear deadline.",
        "wh-cleft — what i need is a clear deadline.",
        "Wh-Cleft — What I need is a clear deadline",
      ],
      explanation:
        "Duyulan ifade: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "166-listen-18",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Cleft",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Duyulan ifade: Wh-Cleft.",
    },
    {
      id: "166-listen-19",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "What I need is more time, not more rules.",
      answer: "What I need is more time, not more rules.",
      acceptedAnswers: [
        "What I need is more time, not more rules.",
        "what i need is more time, not more rules.",
        "What I need is more time, not more rules",
      ],
      explanation: "Duyulan ifade: What I need is more time, not more rules..",
    },
    {
      id: "166-listen-20",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "What I need is someone I can trust.",
      answer: "What I need is someone I can trust.",
      acceptedAnswers: [
        "What I need is someone I can trust.",
        "what i need is someone i can trust.",
        "What I need is someone I can trust",
      ],
      explanation: "Duyulan ifade: What I need is someone I can trust..",
    },
    {
      id: "166-listen-21",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "166-listen-22",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft — It was Maria who solved the problem.",
      answer: "It-Cleft — It was Maria who solved the problem.",
      acceptedAnswers: [
        "It-Cleft — It was Maria who solved the problem.",
        "it-cleft — it was maria who solved the problem.",
        "It-Cleft — It was Maria who solved the problem",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "166-listen-23",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It-Cleft — It is honesty that I value most.",
      answer: "It-Cleft — It is honesty that I value most.",
      acceptedAnswers: [
        "It-Cleft — It is honesty that I value most.",
        "it-cleft — it is honesty that i value most.",
        "It-Cleft — It is honesty that I value most",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "166-listen-24",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Wh-Cleft",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Duyulan ifade: Wh-Cleft.",
    },
    {
      id: "166-listen-25",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Cleft — What surprised me was their silence.",
      answer: "Wh-Cleft — What surprised me was their silence.",
      acceptedAnswers: [
        "Wh-Cleft — What surprised me was their silence.",
        "Wh-Cleft — What surprised me was their silence",
      ],
      explanation:
        "Duyulan ifade: Wh-Cleft — What surprised me was their silence..",
    },
  ],
  quiz: [
    {
      id: "quiz-166-mc-1",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"Beni şaşırtan onların sessizliğiydi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What I need is someone I can trust.",
        "It-Cleft",
        "What I need is more time, not more rules.",
        "Wh-Cleft — What surprised me was their silence.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "quiz-166-mc-2",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan daha fazla kural değil, daha fazla zaman." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What I need is more time, not more rules.",
        "What I need is someone I can trust.",
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: What I need is more time, not more rules..",
    },
    {
      id: "quiz-166-mc-3",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan güvenebileceğim biri." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Cleft — What surprised me was their silence.",
        "What I need is someone I can trust.",
        "It-Cleft",
        "What I need is more time, not more rules.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: What I need is someone I can trust..",
    },
    {
      id: "quiz-166-mc-4",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"It was John who called" ifadesinin İngilizcesi hangisidir?',
      options: [
        "It-Cleft",
        "What I need is someone I can trust.",
        "What I need is more time, not more rules.",
        "Wh-Cleft — What surprised me was their silence.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: It-Cleft.",
    },
    {
      id: "quiz-166-mc-5",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt: '"Sorunu çözen Mariaydı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What I need is someone I can trust.",
        "It-Cleft — It was Maria who solved the problem.",
        "What I need is more time, not more rules.",
        "Wh-Cleft — What surprised me was their silence.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "quiz-166-mc-6",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"En çok değer verdiğim şey dürüstlüktür." ifadesinin İngilizcesi hangisidir?',
      options: [
        "What I need is someone I can trust.",
        "What I need is more time, not more rules.",
        "Wh-Cleft — What surprised me was their silence.",
        "It-Cleft — It is honesty that I value most.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "quiz-166-mc-7",
      subtopicId: "166-1",
      type: "multiple_choice",
      prompt:
        '"İhtiyacım olan şey net bir son tarih." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Wh-Cleft — What surprised me was their silence.",
        "What I need is someone I can trust.",
        "Wh-Cleft — What I need is a clear deadline.",
        "What I need is more time, not more rules.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "quiz-166-fb-1",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — What I need is a clear deadline.",
      answer: "Wh-Cleft",
      acceptedAnswers: ["Wh-Cleft"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "quiz-166-fb-2",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Wh-Cleft — What I _____ is a clear deadline.",
      answer: "need",
      acceptedAnswers: ["need"],
      explanation: "Tam cümle: Wh-Cleft — What I need is a clear deadline..",
    },
    {
      id: "quiz-166-fb-3",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: What I need is more _____, not more rules.",
      answer: "time",
      acceptedAnswers: ["time", "TIME"],
      explanation: "Tam cümle: What I need is more time, not more rules..",
    },
    {
      id: "quiz-166-fb-4",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "quiz-166-fb-5",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It was Maria who solved the problem.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation:
        "Tam cümle: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "quiz-166-fb-6",
      subtopicId: "166-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is honesty that I value most.",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Tam cümle: It-Cleft — It is honesty that I value most..",
    },
    {
      id: "quiz-166-tf-1",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"Wh-Cleft — What surprised me was their silence." ifadesinin Türkçesi "Beni şaşırtan onların sessizliğiydi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Beni şaşırtan onların sessizliğiydi..",
    },
    {
      id: "quiz-166-tf-2",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is more time, not more rules." ifadesinin Türkçesi "Beni şaşırtan onların sessizliğiydi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "İhtiyacım olan daha fazla kural değil, daha fazla zaman.".',
    },
    {
      id: "quiz-166-tf-3",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"What I need is someone I can trust." ifadesinin Türkçesi "İhtiyacım olan güvenebileceğim biri.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: İhtiyacım olan güvenebileceğim biri..",
    },
    {
      id: "quiz-166-tf-4",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft" ifadesinin Türkçesi "Beni şaşırtan onların sessizliğiydi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "It was John who called".',
    },
    {
      id: "quiz-166-tf-5",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It was Maria who solved the problem." ifadesinin Türkçesi "Sorunu çözen Mariaydı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Sorunu çözen Mariaydı..",
    },
    {
      id: "quiz-166-tf-6",
      subtopicId: "166-1",
      type: "true_false",
      prompt:
        '"It-Cleft — It is honesty that I value most." ifadesinin Türkçesi "Beni şaşırtan onların sessizliğiydi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "En çok değer verdiğim şey dürüstlüktür.".',
    },
    {
      id: "quiz-166-listen-1",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Wh-Cleft — What surprised me was their silence.",
      answer: "Wh-Cleft — What surprised me was their silence.",
      acceptedAnswers: [
        "Wh-Cleft — What surprised me was their silence.",
        "Wh-Cleft — What surprised me was their silence",
      ],
      explanation:
        "Duyulan ifade: Wh-Cleft — What surprised me was their silence..",
    },
    {
      id: "quiz-166-listen-2",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "What I need is more time, not more rules.",
      answer: "What I need is more time, not more rules.",
      acceptedAnswers: [
        "What I need is more time, not more rules.",
        "what i need is more time, not more rules.",
        "What I need is more time, not more rules",
      ],
      explanation: "Duyulan ifade: What I need is more time, not more rules..",
    },
    {
      id: "quiz-166-listen-3",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "What I need is",
      answer: "What I need is",
      acceptedAnswers: ["What I need is", "what i need is"],
      explanation: "Duyulan ifade: What I need is.",
    },
    {
      id: "quiz-166-listen-4",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
    {
      id: "quiz-166-listen-5",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It-Cleft — It was Maria who solved the problem.",
      answer: "It-Cleft — It was Maria who solved the problem.",
      acceptedAnswers: [
        "It-Cleft — It was Maria who solved the problem.",
        "it-cleft — it was maria who solved the problem.",
        "It-Cleft — It was Maria who solved the problem",
      ],
      explanation:
        "Duyulan ifade: It-Cleft — It was Maria who solved the problem..",
    },
    {
      id: "quiz-166-listen-6",
      subtopicId: "166-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "It-Cleft",
      answer: "It-Cleft",
      acceptedAnswers: ["It-Cleft", "it-cleft"],
      explanation: "Duyulan ifade: It-Cleft.",
    },
  ],
  viewMinutes: 10,
  quizIntro:
    "İleri Cleft ve Pseudo-Cleft Cümleleri bölümünü pekiştiren quiz. Başarılar.",
};
