import type { TopicContent } from "@/data/grammar/types";

export const topicContent156: TopicContent = {
  topicId: "156",
  level: "C1",
  title: "İleri Ettirgen Yapılar",
  titleEng: "Advanced Causative Structures",
  titleEx: "Have Done, Get Done, Causative Patterns",
  intro:
    "Bu bölümde **İleri Ettirgen Yapılar** bölümünde **\\Have Done\\**, **\\Get Done\\**, **\\Causative Patterns\\** kullanarak edilgen ve ettirgen yapıları öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "156-1",
        title: "İleri Ettirgen Yapılar",
        titleEn: "Advanced Causative Structures",
        paragraphs: [
          "**İleri Ettirgen Yapılar** ****\\Have Done\\**, **\\Get Done\\**, **\\Causative Patterns\\**** özneyi eylemden çok sürece taşır.",
          "**\\Advanced Passive\\** / **\\Impersonal Passive\\** (ör. **\\It is said that…\\**) raporlarda sıktır. **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** tamamlama kalıplarıdır.",
          "**\\Has Been Done\\** / **\\Had Been Built\\** perfect pasif zinciri kurar. **\\Have Done\\** / **\\Get Done\\** ettirgen varyantlardır.",
          "Haber cümlesi: aktifi pasife çevir; **\\Have Done\\** ile özne bilinmiyorsa impersonel kullan.",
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
            en: "\\Have Done\\ — I had the mechanic check the brakes.",
            tr: "Frenleri kontrol ettirmek için tamirciye verdim.",
            note: "causative",
          },
          {
            en: "\\Have Done\\ — We will have the documents translated by Friday.",
            tr: "Belgeleri Cuma'ya kadar çevirtiriz.",
            note: "Have Done",
          },
          {
            en: "\\Get Done\\ — I need to get my hair done before the interview.",
            tr: "Görüşmeden önce saçımı yaptırmam lazım.",
            note: "Get Done",
          },
          {
            en: "\\Get Done\\ — They got the roof repaired after the hail.",
            tr: "Dolu sonrası çatıyı onarttılar.",
            note: "Get Done",
          },
          {
            en: "\\Causative Patterns\\ — She made him rewrite the whole paragraph.",
            tr: "Tüm paragrafı yeniden yazmasını sağladı.",
            note: "Causative Patterns",
          },
          {
            en: "\\Causative Patterns\\ — Let me have them send the invoice again.",
            tr: "Faturayı yeniden göndermelerini sağlayayım.",
            note: "Causative Patterns",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "156-mc-1",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Frenleri kontrol ettirmek için tamirciye verdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — They got the roof repaired after the hail.",
        "Have Done — We will have the documents translated by Friday.",
        "Get Done — I need to get my hair done before the interview.",
        "Have Done — I had the mechanic check the brakes.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-mc-2",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Belgeleri Cuma\'ya kadar çevirtiriz." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — I need to get my hair done before the interview.",
        "Get Done — They got the roof repaired after the hail.",
        "Have Done — I had the mechanic check the brakes.",
        "Have Done — We will have the documents translated by Friday.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "156-mc-3",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Görüşmeden önce saçımı yaptırmam lazım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — They got the roof repaired after the hail.",
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — I need to get my hair done before the interview.",
        "Have Done — We will have the documents translated by Friday.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Get Done — I need to get my hair done before the interview..",
    },
    {
      id: "156-mc-4",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Dolu sonrası çatıyı onarttılar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — I need to get my hair done before the interview.",
        "Get Done — They got the roof repaired after the hail.",
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — I had the mechanic check the brakes.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-mc-5",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Tüm paragrafı yeniden yazmasını sağladı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — I need to get my hair done before the interview.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — I had the mechanic check the brakes.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-mc-6",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Faturayı yeniden göndermelerini sağlayayım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — I need to get my hair done before the interview.",
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — I had the mechanic check the brakes.",
        "Causative Patterns — Let me have them send the invoice again.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "156-mc-7",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt: '"Have Done — I had the mechanic check the brakes." ne demektir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Dolu sonrası çatıyı onarttılar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
    {
      id: "156-mc-8",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Have Done — We will have the documents translated by Friday." ne demektir?',
      options: [
        "Dolu sonrası çatıyı onarttılar.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Belgeleri Cuma'ya kadar çevirtiriz..",
    },
    {
      id: "156-mc-9",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Get Done — I need to get my hair done before the interview." ne demektir?',
      options: [
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Dolu sonrası çatıyı onarttılar.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Görüşmeden önce saçımı yaptırmam lazım..",
    },
    {
      id: "156-mc-10",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ne demektir?',
      options: [
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Dolu sonrası çatıyı onarttılar.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Dolu sonrası çatıyı onarttılar..",
    },
    {
      id: "156-mc-11",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." ne demektir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Tüm paragrafı yeniden yazmasını sağladı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Tüm paragrafı yeniden yazmasını sağladı..",
    },
    {
      id: "156-mc-12",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." ne demektir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Faturayı yeniden göndermelerini sağlayayım.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Faturayı yeniden göndermelerini sağlayayım..",
    },
    {
      id: "156-mc-13",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Frenleri kontrol ettirmek için tamirciye verdim." için doğru İngilizce hangisi?',
      options: [
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — I need to get my hair done before the interview.",
        "Get Done — They got the roof repaired after the hail.",
        "Have Done — We will have the documents translated by Friday.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-mc-14",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Belgeleri Cuma\'ya kadar çevirtiriz." için doğru İngilizce hangisi?',
      options: [
        "Have Done — I had the mechanic check the brakes.",
        "Have Done — We will have the documents translated by Friday.",
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — I need to get my hair done before the interview.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "156-mc-15",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Görüşmeden önce saçımı yaptırmam lazım." için doğru İngilizce hangisi?',
      options: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — I need to get my hair done before the interview.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Get Done — I need to get my hair done before the interview..",
    },
    {
      id: "156-mc-16",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt: '"Dolu sonrası çatıyı onarttılar." için doğru İngilizce hangisi?',
      options: [
        "Have Done — We will have the documents translated by Friday.",
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — I need to get my hair done before the interview.",
        "Have Done — I had the mechanic check the brakes.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-mc-17",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Tüm paragrafı yeniden yazmasını sağladı." için doğru İngilizce hangisi?',
      options: [
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — I need to get my hair done before the interview.",
        "Have Done — We will have the documents translated by Friday.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-mc-18",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Faturayı yeniden göndermelerini sağlayayım." için doğru İngilizce hangisi?',
      options: [
        "Have Done — I had the mechanic check the brakes.",
        "Causative Patterns — Let me have them send the invoice again.",
        "Have Done — We will have the documents translated by Friday.",
        "Get Done — I need to get my hair done before the interview.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "156-mc-19",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Have Done — I had the mechanic check the brakes." için Türkçesi hangisidir?',
      options: [
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Dolu sonrası çatıyı onarttılar.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
    {
      id: "156-mc-20",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Have Done — We will have the documents translated by Friday." için Türkçesi hangisidir?',
      options: [
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Dolu sonrası çatıyı onarttılar.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Belgeleri Cuma'ya kadar çevirtiriz..",
    },
    {
      id: "156-mc-21",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Get Done — I need to get my hair done before the interview." için Türkçesi hangisidir?',
      options: [
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Dolu sonrası çatıyı onarttılar.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Görüşmeden önce saçımı yaptırmam lazım..",
    },
    {
      id: "156-mc-22",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Get Done — They got the roof repaired after the hail." için Türkçesi hangisidir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Dolu sonrası çatıyı onarttılar.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Dolu sonrası çatıyı onarttılar..",
    },
    {
      id: "156-mc-23",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." için Türkçesi hangisidir?',
      options: [
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
        "Tüm paragrafı yeniden yazmasını sağladı.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Tüm paragrafı yeniden yazmasını sağladı..",
    },
    {
      id: "156-mc-24",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." için Türkçesi hangisidir?',
      options: [
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Faturayı yeniden göndermelerini sağlayayım.",
        "Belgeleri Cuma'ya kadar çevirtiriz.",
        "Görüşmeden önce saçımı yaptırmam lazım.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Faturayı yeniden göndermelerini sağlayayım..",
    },
    {
      id: "156-mc-25",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Frenleri kontrol ettirmek için tamirciye verdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — I need to get my hair done before the interview.",
        "Get Done — They got the roof repaired after the hail.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Have Done — I had the mechanic check the brakes..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "156-fb-1",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Have _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Have Done.",
    },
    {
      id: "156-fb-2",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Have Done — I had the _____ check the brakes.",
      answer: "mechanic",
      acceptedAnswers: ["mechanic", "MECHANIC"],
      explanation:
        "Tam cümle: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-fb-3",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Get Done — They _____ the roof repaired after the hail.",
      answer: "got",
      acceptedAnswers: ["got"],
      explanation:
        "Tam cümle: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-fb-4",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Get _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Get Done.",
    },
    {
      id: "156-fb-5",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — She made him _____ the whole paragraph.",
      answer: "rewrite",
      acceptedAnswers: ["rewrite", "REWRITE"],
      explanation:
        "Tam cümle: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-fb-6",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — Let me have them send the invoice _____.",
      answer: "again",
      acceptedAnswers: ["again", "AGAIN"],
      explanation:
        "Tam cümle: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "156-fb-7",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Have _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Have Done.",
    },
    {
      id: "156-fb-8",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Have Done — I had the mechanic check the _____.",
      answer: "brakes",
      acceptedAnswers: ["brakes"],
      explanation:
        "Tam cümle: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-fb-9",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Get _____ — They got the roof repaired after the hail.",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation:
        "Tam cümle: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-fb-10",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Get _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Get Done.",
    },
    {
      id: "156-fb-11",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — She made _____ rewrite the whole paragraph.",
      answer: "him",
      acceptedAnswers: ["him", "HIM"],
      explanation:
        "Tam cümle: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-fb-12",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — Let me have them send the invoice _____.",
      answer: "again",
      acceptedAnswers: ["again", "AGAIN"],
      explanation:
        "Tam cümle: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "156-fb-13",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Have _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Have Done.",
    },
    {
      id: "156-fb-14",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Have Done — I had the _____ check the brakes.",
      answer: "mechanic",
      acceptedAnswers: ["mechanic", "MECHANIC"],
      explanation:
        "Tam cümle: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-fb-15",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ Done — They got the roof repaired after the hail.",
      answer: "Get",
      acceptedAnswers: ["Get"],
      explanation:
        "Tam cümle: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-fb-16",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Get _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Get Done.",
    },
    {
      id: "156-fb-17",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — She _____ him rewrite the whole paragraph.",
      answer: "made",
      acceptedAnswers: ["made"],
      explanation:
        "Tam cümle: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-fb-18",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — Let me have them send the invoice _____.",
      answer: "again",
      acceptedAnswers: ["again", "AGAIN"],
      explanation:
        "Tam cümle: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "156-fb-19",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Have _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Have Done.",
    },
    {
      id: "156-fb-20",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Have Done — I had the mechanic check the _____.",
      answer: "brakes",
      acceptedAnswers: ["brakes"],
      explanation:
        "Tam cümle: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-fb-21",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Get Done — They got the roof repaired after the _____.",
      answer: "hail",
      acceptedAnswers: ["hail", "HAIL"],
      explanation:
        "Tam cümle: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-fb-22",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Get _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Get Done.",
    },
    {
      id: "156-fb-23",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative _____ — She made him rewrite the whole paragraph.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-fb-24",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — Let me have them send the invoice _____.",
      answer: "again",
      acceptedAnswers: ["again", "AGAIN"],
      explanation:
        "Tam cümle: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "156-fb-25",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Have _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Have Done.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "156-tf-1",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — I had the mechanic check the brakes." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
    {
      id: "156-tf-2",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — We will have the documents translated by Friday." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belgeleri Cuma\'ya kadar çevirtiriz.".',
    },
    {
      id: "156-tf-3",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — I need to get my hair done before the interview." ifadesinin Türkçesi "Görüşmeden önce saçımı yaptırmam lazım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Görüşmeden önce saçımı yaptırmam lazım..",
    },
    {
      id: "156-tf-4",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Dolu sonrası çatıyı onarttılar.".',
    },
    {
      id: "156-tf-5",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." ifadesinin Türkçesi "Tüm paragrafı yeniden yazmasını sağladı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tüm paragrafı yeniden yazmasını sağladı..",
    },
    {
      id: "156-tf-6",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Faturayı yeniden göndermelerini sağlayayım.".',
    },
    {
      id: "156-tf-7",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — I had the mechanic check the brakes." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
    {
      id: "156-tf-8",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — We will have the documents translated by Friday." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belgeleri Cuma\'ya kadar çevirtiriz.".',
    },
    {
      id: "156-tf-9",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — I need to get my hair done before the interview." ifadesinin Türkçesi "Görüşmeden önce saçımı yaptırmam lazım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Görüşmeden önce saçımı yaptırmam lazım..",
    },
    {
      id: "156-tf-10",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Dolu sonrası çatıyı onarttılar.".',
    },
    {
      id: "156-tf-11",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." ifadesinin Türkçesi "Tüm paragrafı yeniden yazmasını sağladı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tüm paragrafı yeniden yazmasını sağladı..",
    },
    {
      id: "156-tf-12",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Faturayı yeniden göndermelerini sağlayayım.".',
    },
    {
      id: "156-tf-13",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — I had the mechanic check the brakes." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
    {
      id: "156-tf-14",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — We will have the documents translated by Friday." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belgeleri Cuma\'ya kadar çevirtiriz.".',
    },
    {
      id: "156-tf-15",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — I need to get my hair done before the interview." ifadesinin Türkçesi "Görüşmeden önce saçımı yaptırmam lazım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Görüşmeden önce saçımı yaptırmam lazım..",
    },
    {
      id: "156-tf-16",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Dolu sonrası çatıyı onarttılar.".',
    },
    {
      id: "156-tf-17",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." ifadesinin Türkçesi "Tüm paragrafı yeniden yazmasını sağladı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tüm paragrafı yeniden yazmasını sağladı..",
    },
    {
      id: "156-tf-18",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Faturayı yeniden göndermelerini sağlayayım.".',
    },
    {
      id: "156-tf-19",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — I had the mechanic check the brakes." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
    {
      id: "156-tf-20",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — We will have the documents translated by Friday." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Belgeleri Cuma\'ya kadar çevirtiriz.".',
    },
    {
      id: "156-tf-21",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — I need to get my hair done before the interview." ifadesinin Türkçesi "Görüşmeden önce saçımı yaptırmam lazım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Görüşmeden önce saçımı yaptırmam lazım..",
    },
    {
      id: "156-tf-22",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Dolu sonrası çatıyı onarttılar.".',
    },
    {
      id: "156-tf-23",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." ifadesinin Türkçesi "Tüm paragrafı yeniden yazmasını sağladı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Tüm paragrafı yeniden yazmasını sağladı..",
    },
    {
      id: "156-tf-24",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Faturayı yeniden göndermelerini sağlayayım.".',
    },
    {
      id: "156-tf-25",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — I had the mechanic check the brakes." ifadesinin Türkçesi "Frenleri kontrol ettirmek için tamirciye verdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Frenleri kontrol ettirmek için tamirciye verdim..",
    },
  ],
  exercisesMatching: [
    {
      id: "156-match-1",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have Done — I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done — I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
      ],
    },
    {
      id: "156-match-2",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Have Done — We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done — They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
      ],
    },
    {
      id: "156-match-3",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Get Done — I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns — She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
      ],
    },
    {
      id: "156-match-4",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Get Done — They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns — Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "Have Done",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
      ],
    },
    {
      id: "156-match-5",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Causative Patterns — She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "Have Done — I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
      ],
    },
    {
      id: "156-match-6",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Causative Patterns — Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "Have Done",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done — We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-7",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have Done — I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done — I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
      ],
    },
    {
      id: "156-match-8",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Have Done — We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done — They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
      ],
    },
    {
      id: "156-match-9",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Get Done — I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns — She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
      ],
    },
    {
      id: "156-match-10",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Get Done — They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns — Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "Have Done",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
      ],
    },
    {
      id: "156-match-11",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Causative Patterns — She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "Have Done — I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
      ],
    },
    {
      id: "156-match-12",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Causative Patterns — Let me have them send the invoice again.",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
        {
          left: "Have Done",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done — We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
      ],
    },
    {
      id: "156-match-13",
      subtopicId: "156-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have Done — I had the mechanic check the brakes.",
          right: "Frenleri kontrol ettirmek için tamirciye verdim.",
        },
        {
          left: "Have Done",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done — I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
      ],
    },
    {
      id: "156-match-14",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Have Done — We will have the documents translated by Friday.",
          right: "Belgeleri Cuma'ya kadar çevirtiriz.",
        },
        {
          left: "Get Done",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done — They got the roof repaired after the hail.",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
      ],
    },
    {
      id: "156-match-15",
      subtopicId: "156-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Get Done — I need to get my hair done before the interview.",
          right: "Görüşmeden önce saçımı yaptırmam lazım.",
        },
        {
          left: "Get Done",
          right: "Dolu sonrası çatıyı onarttılar.",
        },
        {
          left: "Causative Patterns — She made him rewrite the whole paragraph.",
          right: "Tüm paragrafı yeniden yazmasını sağladı.",
        },
        {
          left: "Causative Patterns",
          right: "Faturayı yeniden göndermelerini sağlayayım.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "156-cw-1",
      subtopicId: "156-1",
      type: "crossword",
      rows: 15,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Frenleri kontrol ettirmek için tamirciye verdim." karşılığındaki kelime',
          answer: "DONE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Frenleri kontrol ettirmek için tamirciye verdim." karşılığındaki kelime',
          answer: "MECHANIC",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Frenleri kontrol ettirmek için tamirciye verdim." karşılığındaki kelime',
          answer: "CHECK",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Frenleri kontrol ettirmek için tamirciye verdim." karşılığındaki kelime',
          answer: "BRAKES",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Frenleri kontrol ettirmek için tamirciye verdim." karşılığındaki kelime',
          answer: "HAVEDONE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Belgeleri Cuma\'ya kadar çevirtiriz." karşılığındaki kelime',
          answer: "DOCUMENTS",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Belgeleri Cuma\'ya kadar çevirtiriz." karşılığındaki kelime',
          answer: "TRANSLATED",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Belgeleri Cuma\'ya kadar çevirtiriz." karşılığındaki kelime',
          answer: "FRIDAY",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Görüşmeden önce saçımı yaptırmam lazım." karşılığındaki kelime',
          answer: "GET",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Görüşmeden önce saçımı yaptırmam lazım." karşılığındaki kelime',
          answer: "NEED",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Görüşmeden önce saçımı yaptırmam lazım." karşılığındaki kelime',
          answer: "HAIR",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Görüşmeden önce saçımı yaptırmam lazım." karşılığındaki kelime',
          answer: "BEFORE",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Görüşmeden önce saçımı yaptırmam lazım." karşılığındaki kelime',
          answer: "INTERVIEW",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Görüşmeden önce saçımı yaptırmam lazım." karşılığındaki kelime',
          answer: "GETDONE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Dolu sonrası çatıyı onarttılar." karşılığındaki kelime',
          answer: "GOT",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "156-listen-1",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Have Done — I had the mechanic check the brakes.",
      answer: "Have Done — I had the mechanic check the brakes.",
      acceptedAnswers: [
        "Have Done — I had the mechanic check the brakes.",
        "have done — i had the mechanic check the brakes.",
        "Have Done — I had the mechanic check the brakes",
      ],
      explanation:
        "Duyulan ifade: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-listen-2",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Have Done — We will have the documents translated by Friday.",
      answer: "Have Done — We will have the documents translated by Friday.",
      acceptedAnswers: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — We will have the documents translated by Friday",
      ],
      explanation:
        "Duyulan ifade: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "156-listen-3",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Get Done",
      answer: "Get Done",
      acceptedAnswers: ["Get Done"],
      explanation: "Duyulan ifade: Get Done.",
    },
    {
      id: "156-listen-4",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Get Done — They got the roof repaired after the hail.",
      answer: "Get Done — They got the roof repaired after the hail.",
      acceptedAnswers: [
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — They got the roof repaired after the hail",
      ],
      explanation:
        "Duyulan ifade: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-listen-5",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Causative Patterns — She made him rewrite the whole paragraph.",
      answer: "Causative Patterns — She made him rewrite the whole paragraph.",
      acceptedAnswers: [
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — She made him rewrite the whole paragraph",
      ],
      explanation:
        "Duyulan ifade: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-listen-6",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Causative Patterns",
      answer: "Causative Patterns",
      acceptedAnswers: ["Causative Patterns"],
      explanation: "Duyulan ifade: Causative Patterns.",
    },
    {
      id: "156-listen-7",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Have Done — I had the mechanic check the brakes.",
      answer: "Have Done — I had the mechanic check the brakes.",
      acceptedAnswers: [
        "Have Done — I had the mechanic check the brakes.",
        "have done — i had the mechanic check the brakes.",
        "Have Done — I had the mechanic check the brakes",
      ],
      explanation:
        "Duyulan ifade: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-listen-8",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Have Done — We will have the documents translated by Friday.",
      answer: "Have Done — We will have the documents translated by Friday.",
      acceptedAnswers: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — We will have the documents translated by Friday",
      ],
      explanation:
        "Duyulan ifade: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "156-listen-9",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Get Done",
      answer: "Get Done",
      acceptedAnswers: ["Get Done"],
      explanation: "Duyulan ifade: Get Done.",
    },
    {
      id: "156-listen-10",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Get Done — They got the roof repaired after the hail.",
      answer: "Get Done — They got the roof repaired after the hail.",
      acceptedAnswers: [
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — They got the roof repaired after the hail",
      ],
      explanation:
        "Duyulan ifade: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-listen-11",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Causative Patterns — She made him rewrite the whole paragraph.",
      answer: "Causative Patterns — She made him rewrite the whole paragraph.",
      acceptedAnswers: [
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — She made him rewrite the whole paragraph",
      ],
      explanation:
        "Duyulan ifade: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-listen-12",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Causative Patterns",
      answer: "Causative Patterns",
      acceptedAnswers: ["Causative Patterns"],
      explanation: "Duyulan ifade: Causative Patterns.",
    },
    {
      id: "156-listen-13",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Have Done — I had the mechanic check the brakes.",
      answer: "Have Done — I had the mechanic check the brakes.",
      acceptedAnswers: [
        "Have Done — I had the mechanic check the brakes.",
        "have done — i had the mechanic check the brakes.",
        "Have Done — I had the mechanic check the brakes",
      ],
      explanation:
        "Duyulan ifade: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-listen-14",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Have Done — We will have the documents translated by Friday.",
      answer: "Have Done — We will have the documents translated by Friday.",
      acceptedAnswers: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — We will have the documents translated by Friday",
      ],
      explanation:
        "Duyulan ifade: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "156-listen-15",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Get Done",
      answer: "Get Done",
      acceptedAnswers: ["Get Done"],
      explanation: "Duyulan ifade: Get Done.",
    },
    {
      id: "156-listen-16",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Get Done — They got the roof repaired after the hail.",
      answer: "Get Done — They got the roof repaired after the hail.",
      acceptedAnswers: [
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — They got the roof repaired after the hail",
      ],
      explanation:
        "Duyulan ifade: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-listen-17",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Causative Patterns — She made him rewrite the whole paragraph.",
      answer: "Causative Patterns — She made him rewrite the whole paragraph.",
      acceptedAnswers: [
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — She made him rewrite the whole paragraph",
      ],
      explanation:
        "Duyulan ifade: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-listen-18",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Causative Patterns",
      answer: "Causative Patterns",
      acceptedAnswers: ["Causative Patterns"],
      explanation: "Duyulan ifade: Causative Patterns.",
    },
    {
      id: "156-listen-19",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Have Done — I had the mechanic check the brakes.",
      answer: "Have Done — I had the mechanic check the brakes.",
      acceptedAnswers: [
        "Have Done — I had the mechanic check the brakes.",
        "have done — i had the mechanic check the brakes.",
        "Have Done — I had the mechanic check the brakes",
      ],
      explanation:
        "Duyulan ifade: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "156-listen-20",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Have Done — We will have the documents translated by Friday.",
      answer: "Have Done — We will have the documents translated by Friday.",
      acceptedAnswers: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — We will have the documents translated by Friday",
      ],
      explanation:
        "Duyulan ifade: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "156-listen-21",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Get Done",
      answer: "Get Done",
      acceptedAnswers: ["Get Done"],
      explanation: "Duyulan ifade: Get Done.",
    },
    {
      id: "156-listen-22",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Get Done — They got the roof repaired after the hail.",
      answer: "Get Done — They got the roof repaired after the hail.",
      acceptedAnswers: [
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — They got the roof repaired after the hail",
      ],
      explanation:
        "Duyulan ifade: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "156-listen-23",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Causative Patterns — She made him rewrite the whole paragraph.",
      answer: "Causative Patterns — She made him rewrite the whole paragraph.",
      acceptedAnswers: [
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — She made him rewrite the whole paragraph",
      ],
      explanation:
        "Duyulan ifade: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "156-listen-24",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Causative Patterns",
      answer: "Causative Patterns",
      acceptedAnswers: ["Causative Patterns"],
      explanation: "Duyulan ifade: Causative Patterns.",
    },
    {
      id: "156-listen-25",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Have Done — I had the mechanic check the brakes.",
      answer: "Have Done — I had the mechanic check the brakes.",
      acceptedAnswers: [
        "Have Done — I had the mechanic check the brakes.",
        "have done — i had the mechanic check the brakes.",
        "Have Done — I had the mechanic check the brakes",
      ],
      explanation:
        "Duyulan ifade: Have Done — I had the mechanic check the brakes..",
    },
  ],
  quiz: [
    {
      id: "quiz-156-mc-1",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Dolu sonrası çatıyı onarttılar." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — They got the roof repaired after the hail.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — Let me have them send the invoice again.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "quiz-156-mc-2",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Tüm paragrafı yeniden yazmasını sağladı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Causative Patterns — Let me have them send the invoice again.",
        "Have Done — I had the mechanic check the brakes.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Get Done — They got the roof repaired after the hail.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "quiz-156-mc-3",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Faturayı yeniden göndermelerini sağlayayım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — They got the roof repaired after the hail.",
        "Have Done — I had the mechanic check the brakes.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — Let me have them send the invoice again.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "quiz-156-mc-4",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Frenleri kontrol ettirmek için tamirciye verdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Have Done — I had the mechanic check the brakes.",
        "Get Done — They got the roof repaired after the hail.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — Let me have them send the invoice again.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "quiz-156-mc-5",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Belgeleri Cuma\'ya kadar çevirtiriz." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Causative Patterns — Let me have them send the invoice again.",
        "Have Done — We will have the documents translated by Friday.",
        "Get Done — They got the roof repaired after the hail.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "quiz-156-mc-6",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Görüşmeden önce saçımı yaptırmam lazım." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Get Done — I need to get my hair done before the interview.",
        "Causative Patterns — Let me have them send the invoice again.",
        "Get Done — They got the roof repaired after the hail.",
        "Causative Patterns — She made him rewrite the whole paragraph.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Get Done — I need to get my hair done before the interview..",
    },
    {
      id: "quiz-156-mc-7",
      subtopicId: "156-1",
      type: "multiple_choice",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ne demektir?',
      options: [
        "Faturayı yeniden göndermelerini sağlayayım.",
        "Frenleri kontrol ettirmek için tamirciye verdim.",
        "Dolu sonrası çatıyı onarttılar.",
        "Tüm paragrafı yeniden yazmasını sağladı.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Dolu sonrası çatıyı onarttılar..",
    },
    {
      id: "quiz-156-fb-1",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Done",
      answer: "Get",
      acceptedAnswers: ["Get"],
      explanation: "Tam cümle: Get Done.",
    },
    {
      id: "quiz-156-fb-2",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative _____ — She made him rewrite the whole paragraph.",
      answer: "Patterns",
      acceptedAnswers: ["Patterns"],
      explanation:
        "Tam cümle: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "quiz-156-fb-3",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Causative Patterns — _____ me have them send the invoice again.",
      answer: "Let",
      acceptedAnswers: ["Let"],
      explanation:
        "Tam cümle: Causative Patterns — Let me have them send the invoice again..",
    },
    {
      id: "quiz-156-fb-4",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Have _____",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation: "Tam cümle: Have Done.",
    },
    {
      id: "quiz-156-fb-5",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Have _____ — I had the mechanic check the brakes.",
      answer: "Done",
      acceptedAnswers: ["Done"],
      explanation:
        "Tam cümle: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "quiz-156-fb-6",
      subtopicId: "156-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Get Done — They got the roof repaired _____ the hail.",
      answer: "after",
      acceptedAnswers: ["after"],
      explanation:
        "Tam cümle: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "quiz-156-tf-1",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — They got the roof repaired after the hail." ifadesinin Türkçesi "Dolu sonrası çatıyı onarttılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Dolu sonrası çatıyı onarttılar..",
    },
    {
      id: "quiz-156-tf-2",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — She made him rewrite the whole paragraph." ifadesinin Türkçesi "Dolu sonrası çatıyı onarttılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Tüm paragrafı yeniden yazmasını sağladı.".',
    },
    {
      id: "quiz-156-tf-3",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Causative Patterns — Let me have them send the invoice again." ifadesinin Türkçesi "Faturayı yeniden göndermelerini sağlayayım.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Faturayı yeniden göndermelerini sağlayayım..",
    },
    {
      id: "quiz-156-tf-4",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — I had the mechanic check the brakes." ifadesinin Türkçesi "Dolu sonrası çatıyı onarttılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Frenleri kontrol ettirmek için tamirciye verdim.".',
    },
    {
      id: "quiz-156-tf-5",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Have Done — We will have the documents translated by Friday." ifadesinin Türkçesi "Belgeleri Cuma\'ya kadar çevirtiriz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Belgeleri Cuma'ya kadar çevirtiriz..",
    },
    {
      id: "quiz-156-tf-6",
      subtopicId: "156-1",
      type: "true_false",
      prompt:
        '"Get Done — I need to get my hair done before the interview." ifadesinin Türkçesi "Dolu sonrası çatıyı onarttılar.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Görüşmeden önce saçımı yaptırmam lazım.".',
    },
    {
      id: "quiz-156-listen-1",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Get Done — They got the roof repaired after the hail.",
      answer: "Get Done — They got the roof repaired after the hail.",
      acceptedAnswers: [
        "Get Done — They got the roof repaired after the hail.",
        "Get Done — They got the roof repaired after the hail",
      ],
      explanation:
        "Duyulan ifade: Get Done — They got the roof repaired after the hail..",
    },
    {
      id: "quiz-156-listen-2",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Causative Patterns — She made him rewrite the whole paragraph.",
      answer: "Causative Patterns — She made him rewrite the whole paragraph.",
      acceptedAnswers: [
        "Causative Patterns — She made him rewrite the whole paragraph.",
        "Causative Patterns — She made him rewrite the whole paragraph",
      ],
      explanation:
        "Duyulan ifade: Causative Patterns — She made him rewrite the whole paragraph..",
    },
    {
      id: "quiz-156-listen-3",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Causative Patterns",
      answer: "Causative Patterns",
      acceptedAnswers: ["Causative Patterns"],
      explanation: "Duyulan ifade: Causative Patterns.",
    },
    {
      id: "quiz-156-listen-4",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Have Done — I had the mechanic check the brakes.",
      answer: "Have Done — I had the mechanic check the brakes.",
      acceptedAnswers: [
        "Have Done — I had the mechanic check the brakes.",
        "have done — i had the mechanic check the brakes.",
        "Have Done — I had the mechanic check the brakes",
      ],
      explanation:
        "Duyulan ifade: Have Done — I had the mechanic check the brakes..",
    },
    {
      id: "quiz-156-listen-5",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Have Done — We will have the documents translated by Friday.",
      answer: "Have Done — We will have the documents translated by Friday.",
      acceptedAnswers: [
        "Have Done — We will have the documents translated by Friday.",
        "Have Done — We will have the documents translated by Friday",
      ],
      explanation:
        "Duyulan ifade: Have Done — We will have the documents translated by Friday..",
    },
    {
      id: "quiz-156-listen-6",
      subtopicId: "156-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Get Done",
      answer: "Get Done",
      acceptedAnswers: ["Get Done"],
      explanation: "Duyulan ifade: Get Done.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Ettirgen Yapılar bölümünü pekiştiren quiz. Başarılar.",
};
