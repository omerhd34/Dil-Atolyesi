import type { TopicContent } from "@/data/grammar/types";

export const topicContent205: TopicContent = {
  topicId: "205",
  level: "C2",
  title: "İleri Eşdizim Kalıpları",
  titleEng: "Advanced Collocational Patterns",
  titleEx: "Collocations, Strong, Weak",
  intro:
    "Bu bölümde **İleri Eşdizim Kalıpları** bölümünde **\\Collocations\\**, **\\Strong\\**, **\\Weak\\** kullanarak bağlama göre anlam ve üslup seçimini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "205-1",
        title: "İleri Eşdizim Kalıpları",
        titleEn: "Advanced Collocational Patterns",
        paragraphs: [
          "**İleri Eşdizim Kalıpları** ****\\Collocations\\**, **\\Strong\\**, **\\Weak\\**** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Collocations\\**, birinde **\\Weak\\** farkını hissettir.",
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
            en: "Strong \\collocations\\ sound native immediately.",
            tr: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
            note: "Collocations",
          },
          {
            en: "Weak \\collocations\\ still communicate but feel off.",
            tr: "Zayıf eşdizimler anlaşılır ama yapay durur.",
            note: "Collocations",
          },
          {
            en: "\\Strong\\ collocations pair common verbs with nouns.",
            tr: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
            note: "Strong",
          },
          {
            en: "She has a \\strong\\ grasp of idioms.",
            tr: "Deyimlere güçlü bir hâkimiyeti var.",
            note: "Strong",
          },
          {
            en: "\\Weak\\ tea pairs naturally in English collocations.",
            tr: "Weak tea İngilizcede doğal bir eşdizimdir.",
            note: "Weak",
          },
          {
            en: "Avoid \\weak\\ verb–noun pairs in formal drafts.",
            tr: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
            note: "Weak",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "205-mc-1",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler hemen ana dil gibi duyulur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Strong collocations sound native immediately..",
    },
    {
      id: "205-mc-2",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Zayıf eşdizimler anlaşılır ama yapay durur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-mc-3",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations pair common verbs with nouns.",
        "Weak collocations still communicate but feel off.",
        "She has a strong grasp of idioms.",
        "Strong collocations sound native immediately.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Strong collocations pair common verbs with nouns..",
    },
    {
      id: "205-mc-4",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Deyimlere güçlü bir hâkimiyeti var." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: She has a strong grasp of idioms..",
    },
    {
      id: "205-mc-5",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak tea İngilizcede doğal bir eşdizimdir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Weak collocations still communicate but feel off.",
        "Strong collocations sound native immediately.",
        "Strong collocations pair common verbs with nouns.",
        "Weak tea pairs naturally in English collocations.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-mc-6",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "Avoid weak verb–noun pairs in formal drafts.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "205-mc-7",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"Strong collocations sound native immediately." ne demektir?',
      options: [
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
    {
      id: "205-mc-8",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak collocations still communicate but feel off." ne demektir?',
      options: [
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Zayıf eşdizimler anlaşılır ama yapay durur..",
    },
    {
      id: "205-mc-9",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Strong collocations pair common verbs with nouns." ne demektir?',
      options: [
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir..",
    },
    {
      id: "205-mc-10",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"She has a strong grasp of idioms." ne demektir?',
      options: [
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Deyimlere güçlü bir hâkimiyeti var.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Deyimlere güçlü bir hâkimiyeti var..",
    },
    {
      id: "205-mc-11",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak tea pairs naturally in English collocations." ne demektir?',
      options: [
        "Weak tea İngilizcede doğal bir eşdizimdir.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Weak tea İngilizcede doğal bir eşdizimdir..",
    },
    {
      id: "205-mc-12",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"Avoid weak verb–noun pairs in formal drafts." ne demektir?',
      options: [
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın..",
    },
    {
      id: "205-mc-13",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler hemen ana dil gibi duyulur." için doğru İngilizce hangisi?',
      options: [
        "She has a strong grasp of idioms.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
        "Strong collocations sound native immediately.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Strong collocations sound native immediately..",
    },
    {
      id: "205-mc-14",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Zayıf eşdizimler anlaşılır ama yapay durur." için doğru İngilizce hangisi?',
      options: [
        "She has a strong grasp of idioms.",
        "Strong collocations pair common verbs with nouns.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations sound native immediately.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-mc-15",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." için doğru İngilizce hangisi?',
      options: [
        "Strong collocations pair common verbs with nouns.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations sound native immediately.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Strong collocations pair common verbs with nouns..",
    },
    {
      id: "205-mc-16",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Deyimlere güçlü bir hâkimiyeti var." için doğru İngilizce hangisi?',
      options: [
        "Strong collocations sound native immediately.",
        "Strong collocations pair common verbs with nouns.",
        "Weak collocations still communicate but feel off.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: She has a strong grasp of idioms..",
    },
    {
      id: "205-mc-17",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak tea İngilizcede doğal bir eşdizimdir." için doğru İngilizce hangisi?',
      options: [
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
        "Weak tea pairs naturally in English collocations.",
        "Strong collocations sound native immediately.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-mc-18",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın." için doğru İngilizce hangisi?',
      options: [
        "Strong collocations pair common verbs with nouns.",
        "Weak collocations still communicate but feel off.",
        "Avoid weak verb–noun pairs in formal drafts.",
        "Strong collocations sound native immediately.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "205-mc-19",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Strong collocations sound native immediately." için Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
    {
      id: "205-mc-20",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak collocations still communicate but feel off." için Türkçesi hangisidir?',
      options: [
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Zayıf eşdizimler anlaşılır ama yapay durur..",
    },
    {
      id: "205-mc-21",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Strong collocations pair common verbs with nouns." için Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir..",
    },
    {
      id: "205-mc-22",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"She has a strong grasp of idioms." için Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Deyimlere güçlü bir hâkimiyeti var.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Deyimlere güçlü bir hâkimiyeti var..",
    },
    {
      id: "205-mc-23",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak tea pairs naturally in English collocations." için Türkçesi hangisidir?',
      options: [
        "Weak tea İngilizcede doğal bir eşdizimdir.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Weak tea İngilizcede doğal bir eşdizimdir..",
    },
    {
      id: "205-mc-24",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." için Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın..",
    },
    {
      id: "205-mc-25",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler hemen ana dil gibi duyulur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "She has a strong grasp of idioms.",
        "Weak collocations still communicate but feel off.",
        "Strong collocations pair common verbs with nouns.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Strong collocations sound native immediately..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "205-fb-1",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Strong _____ sound native immediately.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "205-fb-2",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Weak _____ still communicate but feel off.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-fb-3",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She has a _____ grasp of idioms.",
      answer: "strong",
      acceptedAnswers: ["strong"],
      explanation: "Tam cümle: She has a strong grasp of idioms..",
    },
    {
      id: "205-fb-4",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ collocations sound native immediately.",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "205-fb-5",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ tea pairs naturally in English collocations.",
      answer: "Weak",
      acceptedAnswers: ["Weak"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-fb-6",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Avoid _____ verb–noun pairs in formal drafts.",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Tam cümle: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "205-fb-7",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Strong _____ pair common verbs with nouns.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Strong collocations pair common verbs with nouns..",
    },
    {
      id: "205-fb-8",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Weak tea pairs naturally in English _____.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-fb-9",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She has a _____ grasp of idioms.",
      answer: "strong",
      acceptedAnswers: ["strong"],
      explanation: "Tam cümle: She has a strong grasp of idioms..",
    },
    {
      id: "205-fb-10",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ collocations sound native immediately.",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "205-fb-11",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ tea pairs naturally in English collocations.",
      answer: "Weak",
      acceptedAnswers: ["Weak"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-fb-12",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Avoid _____ verb–noun pairs in formal drafts.",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Tam cümle: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "205-fb-13",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Strong _____ sound native immediately.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "205-fb-14",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Weak _____ still communicate but feel off.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-fb-15",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She has a _____ grasp of idioms.",
      answer: "strong",
      acceptedAnswers: ["strong"],
      explanation: "Tam cümle: She has a strong grasp of idioms..",
    },
    {
      id: "205-fb-16",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ collocations sound native immediately.",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "205-fb-17",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ tea pairs naturally in English collocations.",
      answer: "Weak",
      acceptedAnswers: ["Weak"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-fb-18",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Avoid _____ verb–noun pairs in formal drafts.",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Tam cümle: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "205-fb-19",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Strong _____ pair common verbs with nouns.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Strong collocations pair common verbs with nouns..",
    },
    {
      id: "205-fb-20",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Weak tea pairs naturally in English _____.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-fb-21",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She has a _____ grasp of idioms.",
      answer: "strong",
      acceptedAnswers: ["strong"],
      explanation: "Tam cümle: She has a strong grasp of idioms..",
    },
    {
      id: "205-fb-22",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ collocations sound native immediately.",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "205-fb-23",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ tea pairs naturally in English collocations.",
      answer: "Weak",
      acceptedAnswers: ["Weak"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-fb-24",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Avoid _____ verb–noun pairs in formal drafts.",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Tam cümle: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "205-fb-25",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Strong _____ sound native immediately.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "205-tf-1",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
    {
      id: "205-tf-2",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak collocations still communicate but feel off." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Zayıf eşdizimler anlaşılır ama yapay durur.".',
    },
    {
      id: "205-tf-3",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations pair common verbs with nouns." ifadesinin Türkçesi "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir..",
    },
    {
      id: "205-tf-4",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"She has a strong grasp of idioms." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimlere güçlü bir hâkimiyeti var.".',
    },
    {
      id: "205-tf-5",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak tea pairs naturally in English collocations." ifadesinin Türkçesi "Weak tea İngilizcede doğal bir eşdizimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Weak tea İngilizcede doğal bir eşdizimdir..",
    },
    {
      id: "205-tf-6",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.".',
    },
    {
      id: "205-tf-7",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
    {
      id: "205-tf-8",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak collocations still communicate but feel off." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Zayıf eşdizimler anlaşılır ama yapay durur.".',
    },
    {
      id: "205-tf-9",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations pair common verbs with nouns." ifadesinin Türkçesi "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir..",
    },
    {
      id: "205-tf-10",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"She has a strong grasp of idioms." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimlere güçlü bir hâkimiyeti var.".',
    },
    {
      id: "205-tf-11",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak tea pairs naturally in English collocations." ifadesinin Türkçesi "Weak tea İngilizcede doğal bir eşdizimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Weak tea İngilizcede doğal bir eşdizimdir..",
    },
    {
      id: "205-tf-12",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.".',
    },
    {
      id: "205-tf-13",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
    {
      id: "205-tf-14",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak collocations still communicate but feel off." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Zayıf eşdizimler anlaşılır ama yapay durur.".',
    },
    {
      id: "205-tf-15",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations pair common verbs with nouns." ifadesinin Türkçesi "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir..",
    },
    {
      id: "205-tf-16",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"She has a strong grasp of idioms." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimlere güçlü bir hâkimiyeti var.".',
    },
    {
      id: "205-tf-17",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak tea pairs naturally in English collocations." ifadesinin Türkçesi "Weak tea İngilizcede doğal bir eşdizimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Weak tea İngilizcede doğal bir eşdizimdir..",
    },
    {
      id: "205-tf-18",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.".',
    },
    {
      id: "205-tf-19",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
    {
      id: "205-tf-20",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak collocations still communicate but feel off." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Zayıf eşdizimler anlaşılır ama yapay durur.".',
    },
    {
      id: "205-tf-21",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations pair common verbs with nouns." ifadesinin Türkçesi "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir..",
    },
    {
      id: "205-tf-22",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"She has a strong grasp of idioms." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Deyimlere güçlü bir hâkimiyeti var.".',
    },
    {
      id: "205-tf-23",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak tea pairs naturally in English collocations." ifadesinin Türkçesi "Weak tea İngilizcede doğal bir eşdizimdir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Weak tea İngilizcede doğal bir eşdizimdir..",
    },
    {
      id: "205-tf-24",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.".',
    },
    {
      id: "205-tf-25",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Güçlü eşdizimler hemen ana dil gibi duyulur..",
    },
  ],
  exercisesMatching: [
    {
      id: "205-match-1",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "collocations",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "strong",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
      ],
    },
    {
      id: "205-match-2",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
      ],
    },
    {
      id: "205-match-3",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "strong",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "weak",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
    {
      id: "205-match-4",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "collocations",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
      ],
    },
    {
      id: "205-match-5",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "weak",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "collocations",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
      ],
    },
    {
      id: "205-match-6",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "collocations",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
      ],
    },
    {
      id: "205-match-7",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "collocations",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "strong",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
      ],
    },
    {
      id: "205-match-8",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
      ],
    },
    {
      id: "205-match-9",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "strong",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "weak",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
    {
      id: "205-match-10",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "collocations",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
      ],
    },
    {
      id: "205-match-11",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "weak",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "collocations",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
      ],
    },
    {
      id: "205-match-12",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "collocations",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
      ],
    },
    {
      id: "205-match-13",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "collocations",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "strong",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
      ],
    },
    {
      id: "205-match-14",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
      ],
    },
    {
      id: "205-match-15",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "strong",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "weak",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "205-cw-1",
      subtopicId: "205-1",
      type: "crossword",
      rows: 15,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Güçlü eşdizimler hemen ana dil gibi duyulur." karşılığındaki kelime',
          answer: "STRONG",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Güçlü eşdizimler hemen ana dil gibi duyulur." karşılığındaki kelime',
          answer: "COLLOCATIONS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Güçlü eşdizimler hemen ana dil gibi duyulur." karşılığındaki kelime',
          answer: "SOUND",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Güçlü eşdizimler hemen ana dil gibi duyulur." karşılığındaki kelime',
          answer: "NATIVE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Güçlü eşdizimler hemen ana dil gibi duyulur." karşılığındaki kelime',
          answer: "IMMEDIATELY",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Zayıf eşdizimler anlaşılır ama yapay durur." karşılığındaki kelime',
          answer: "WEAK",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Zayıf eşdizimler anlaşılır ama yapay durur." karşılığındaki kelime',
          answer: "STILL",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Zayıf eşdizimler anlaşılır ama yapay durur." karşılığındaki kelime',
          answer: "COMMUNICATE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Zayıf eşdizimler anlaşılır ama yapay durur." karşılığındaki kelime',
          answer: "FEEL",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Zayıf eşdizimler anlaşılır ama yapay durur." karşılığındaki kelime',
          answer: "OFF",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." karşılığındaki kelime',
          answer: "PAIR",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." karşılığındaki kelime',
          answer: "COMMON",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." karşılığındaki kelime',
          answer: "VERBS",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." karşılığındaki kelime',
          answer: "NOUNS",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Deyimlere güçlü bir hâkimiyeti var." karşılığındaki kelime',
          answer: "GRASP",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "205-listen-1",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        "Duyulan ifade: Strong collocations sound native immediately..",
    },
    {
      id: "205-listen-2",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak collocations still communicate but feel off.",
      answer: "Weak collocations still communicate but feel off.",
      acceptedAnswers: [
        "Weak collocations still communicate but feel off.",
        "Weak collocations still communicate but feel off",
      ],
      explanation:
        "Duyulan ifade: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-listen-3",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Strong",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Duyulan ifade: Strong.",
    },
    {
      id: "205-listen-4",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She has a strong grasp of idioms.",
      answer: "She has a strong grasp of idioms.",
      acceptedAnswers: [
        "She has a strong grasp of idioms.",
        "She has a strong grasp of idioms",
      ],
      explanation: "Duyulan ifade: She has a strong grasp of idioms..",
    },
    {
      id: "205-listen-5",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak tea pairs naturally in English collocations.",
      answer: "Weak tea pairs naturally in English collocations.",
      acceptedAnswers: [
        "Weak tea pairs naturally in English collocations.",
        "Weak tea pairs naturally in English collocations",
      ],
      explanation:
        "Duyulan ifade: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-listen-6",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "weak",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Duyulan ifade: weak.",
    },
    {
      id: "205-listen-7",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        "Duyulan ifade: Strong collocations sound native immediately..",
    },
    {
      id: "205-listen-8",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak collocations still communicate but feel off.",
      answer: "Weak collocations still communicate but feel off.",
      acceptedAnswers: [
        "Weak collocations still communicate but feel off.",
        "Weak collocations still communicate but feel off",
      ],
      explanation:
        "Duyulan ifade: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-listen-9",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Strong",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Duyulan ifade: Strong.",
    },
    {
      id: "205-listen-10",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She has a strong grasp of idioms.",
      answer: "She has a strong grasp of idioms.",
      acceptedAnswers: [
        "She has a strong grasp of idioms.",
        "She has a strong grasp of idioms",
      ],
      explanation: "Duyulan ifade: She has a strong grasp of idioms..",
    },
    {
      id: "205-listen-11",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak tea pairs naturally in English collocations.",
      answer: "Weak tea pairs naturally in English collocations.",
      acceptedAnswers: [
        "Weak tea pairs naturally in English collocations.",
        "Weak tea pairs naturally in English collocations",
      ],
      explanation:
        "Duyulan ifade: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-listen-12",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "weak",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Duyulan ifade: weak.",
    },
    {
      id: "205-listen-13",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        "Duyulan ifade: Strong collocations sound native immediately..",
    },
    {
      id: "205-listen-14",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak collocations still communicate but feel off.",
      answer: "Weak collocations still communicate but feel off.",
      acceptedAnswers: [
        "Weak collocations still communicate but feel off.",
        "Weak collocations still communicate but feel off",
      ],
      explanation:
        "Duyulan ifade: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-listen-15",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Strong",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Duyulan ifade: Strong.",
    },
    {
      id: "205-listen-16",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She has a strong grasp of idioms.",
      answer: "She has a strong grasp of idioms.",
      acceptedAnswers: [
        "She has a strong grasp of idioms.",
        "She has a strong grasp of idioms",
      ],
      explanation: "Duyulan ifade: She has a strong grasp of idioms..",
    },
    {
      id: "205-listen-17",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak tea pairs naturally in English collocations.",
      answer: "Weak tea pairs naturally in English collocations.",
      acceptedAnswers: [
        "Weak tea pairs naturally in English collocations.",
        "Weak tea pairs naturally in English collocations",
      ],
      explanation:
        "Duyulan ifade: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-listen-18",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "weak",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Duyulan ifade: weak.",
    },
    {
      id: "205-listen-19",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        "Duyulan ifade: Strong collocations sound native immediately..",
    },
    {
      id: "205-listen-20",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak collocations still communicate but feel off.",
      answer: "Weak collocations still communicate but feel off.",
      acceptedAnswers: [
        "Weak collocations still communicate but feel off.",
        "Weak collocations still communicate but feel off",
      ],
      explanation:
        "Duyulan ifade: Weak collocations still communicate but feel off..",
    },
    {
      id: "205-listen-21",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Strong",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Duyulan ifade: Strong.",
    },
    {
      id: "205-listen-22",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She has a strong grasp of idioms.",
      answer: "She has a strong grasp of idioms.",
      acceptedAnswers: [
        "She has a strong grasp of idioms.",
        "She has a strong grasp of idioms",
      ],
      explanation: "Duyulan ifade: She has a strong grasp of idioms..",
    },
    {
      id: "205-listen-23",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak tea pairs naturally in English collocations.",
      answer: "Weak tea pairs naturally in English collocations.",
      acceptedAnswers: [
        "Weak tea pairs naturally in English collocations.",
        "Weak tea pairs naturally in English collocations",
      ],
      explanation:
        "Duyulan ifade: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "205-listen-24",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "weak",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Duyulan ifade: weak.",
    },
    {
      id: "205-listen-25",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        "Duyulan ifade: Strong collocations sound native immediately..",
    },
  ],
  quiz: [
    {
      id: "quiz-205-mc-1",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Deyimlere güçlü bir hâkimiyeti var." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid weak verb–noun pairs in formal drafts.",
        "Strong collocations sound native immediately.",
        "Weak tea pairs naturally in English collocations.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: She has a strong grasp of idioms..",
    },
    {
      id: "quiz-205-mc-2",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak tea İngilizcede doğal bir eşdizimdir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid weak verb–noun pairs in formal drafts.",
        "She has a strong grasp of idioms.",
        "Weak tea pairs naturally in English collocations.",
        "Strong collocations sound native immediately.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "quiz-205-mc-3",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "Avoid weak verb–noun pairs in formal drafts.",
        "Weak tea pairs naturally in English collocations.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "quiz-205-mc-4",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler hemen ana dil gibi duyulur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Strong collocations sound native immediately.",
        "Weak tea pairs naturally in English collocations.",
        "Avoid weak verb–noun pairs in formal drafts.",
        "She has a strong grasp of idioms.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Strong collocations sound native immediately..",
    },
    {
      id: "quiz-205-mc-5",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Zayıf eşdizimler anlaşılır ama yapay durur." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She has a strong grasp of idioms.",
        "Weak tea pairs naturally in English collocations.",
        "Weak collocations still communicate but feel off.",
        "Avoid weak verb–noun pairs in formal drafts.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Weak collocations still communicate but feel off..",
    },
    {
      id: "quiz-205-mc-6",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Avoid weak verb–noun pairs in formal drafts.",
        "She has a strong grasp of idioms.",
        "Strong collocations pair common verbs with nouns.",
        "Weak tea pairs naturally in English collocations.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Strong collocations pair common verbs with nouns..",
    },
    {
      id: "quiz-205-mc-7",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt: '"She has a strong grasp of idioms." ne demektir?',
      options: [
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Weak tea İngilizcede doğal bir eşdizimdir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Deyimlere güçlü bir hâkimiyeti var..",
    },
    {
      id: "quiz-205-fb-1",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ collocations sound native immediately.",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "quiz-205-fb-2",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ tea pairs naturally in English collocations.",
      answer: "Weak",
      acceptedAnswers: ["Weak"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "quiz-205-fb-3",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Avoid _____ verb–noun pairs in formal drafts.",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Tam cümle: Avoid weak verb–noun pairs in formal drafts..",
    },
    {
      id: "quiz-205-fb-4",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Weak tea pairs naturally in English _____.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation:
        "Tam cümle: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "quiz-205-fb-5",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Strong _____ sound native immediately.",
      answer: "collocations",
      acceptedAnswers: ["collocations", "COLLOCATIONS"],
      explanation: "Tam cümle: Strong collocations sound native immediately..",
    },
    {
      id: "quiz-205-fb-6",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: She has a _____ grasp of idioms.",
      answer: "strong",
      acceptedAnswers: ["strong"],
      explanation: "Tam cümle: She has a strong grasp of idioms..",
    },
    {
      id: "quiz-205-tf-1",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"She has a strong grasp of idioms." ifadesinin Türkçesi "Deyimlere güçlü bir hâkimiyeti var.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Deyimlere güçlü bir hâkimiyeti var..",
    },
    {
      id: "quiz-205-tf-2",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak tea pairs naturally in English collocations." ifadesinin Türkçesi "Deyimlere güçlü bir hâkimiyeti var.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Weak tea İngilizcede doğal bir eşdizimdir.".',
    },
    {
      id: "quiz-205-tf-3",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." ifadesinin Türkçesi "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın..",
    },
    {
      id: "quiz-205-tf-4",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi "Deyimlere güçlü bir hâkimiyeti var.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Güçlü eşdizimler hemen ana dil gibi duyulur.".',
    },
    {
      id: "quiz-205-tf-5",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak collocations still communicate but feel off." ifadesinin Türkçesi "Zayıf eşdizimler anlaşılır ama yapay durur.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Zayıf eşdizimler anlaşılır ama yapay durur..",
    },
    {
      id: "quiz-205-tf-6",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations pair common verbs with nouns." ifadesinin Türkçesi "Deyimlere güçlü bir hâkimiyeti var.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.".',
    },
    {
      id: "quiz-205-listen-1",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She has a strong grasp of idioms.",
      answer: "She has a strong grasp of idioms.",
      acceptedAnswers: [
        "She has a strong grasp of idioms.",
        "She has a strong grasp of idioms",
      ],
      explanation: "Duyulan ifade: She has a strong grasp of idioms..",
    },
    {
      id: "quiz-205-listen-2",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak tea pairs naturally in English collocations.",
      answer: "Weak tea pairs naturally in English collocations.",
      acceptedAnswers: [
        "Weak tea pairs naturally in English collocations.",
        "Weak tea pairs naturally in English collocations",
      ],
      explanation:
        "Duyulan ifade: Weak tea pairs naturally in English collocations..",
    },
    {
      id: "quiz-205-listen-3",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "weak",
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation: "Duyulan ifade: weak.",
    },
    {
      id: "quiz-205-listen-4",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        "Duyulan ifade: Strong collocations sound native immediately..",
    },
    {
      id: "quiz-205-listen-5",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Weak collocations still communicate but feel off.",
      answer: "Weak collocations still communicate but feel off.",
      acceptedAnswers: [
        "Weak collocations still communicate but feel off.",
        "Weak collocations still communicate but feel off",
      ],
      explanation:
        "Duyulan ifade: Weak collocations still communicate but feel off..",
    },
    {
      id: "quiz-205-listen-6",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Strong",
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation: "Duyulan ifade: Strong.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Eşdizim Kalıpları bölümünü pekiştiren quiz. Başarılar.",
};
