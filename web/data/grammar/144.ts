import type { TopicContent } from "@/data/grammar/types";

export const topicContent144: TopicContent = {
  topicId: "144",
  level: "C1",
  title: "Karmaşık Perfect Yapıları",
  titleEng: "Complex Perfect Structures",
  titleEx: "Complex Perfect, Layered Tenses",
  intro:
    "Bu bölümde **Karmaşık Perfect Yapıları** bölümünde **\\Complex Perfect\\**, **\\Layered Tenses\\** kullanarak zaman ve görünüş ince ayrımlarını öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "144-1",
        title: "Karmaşık Perfect Yapıları",
        titleEn: "Complex Perfect Structures",
        paragraphs: [
          "**Karmaşık Perfect Yapıları** ****\\Complex Perfect\\**, **\\Layered Tenses\\**** eylemin sürekliliği, tamamlanması ve alışkanlığı arasındaki ince farkları işler.",
          "**\\Aspect\\** biçimle «devam eden / bitmiş» anlamı birleştirir. **\\Ongoing\\** ve **\\Completed\\** anlatıda farklı his verir.",
          "**\\Complex Perfect\\** / **\\Layered Tenses\\** geçmişteki geçmişi katmanlar. **\\Habitual\\** düzenli eylemi gösterir.",
          "Aynı olayı iki cümleyle anlat: biri **\\Complex Perfect\\** sürekliliğinde, diğeri tamamlanmış.",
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
            en: "\\Complex Perfect\\ — By noon she had had enough of the noise.",
            tr: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
            note: "past perfect + have",
          },
          {
            en: "\\Complex Perfect\\ — They had been waiting for hours before help arrived.",
            tr: "Yardım gelmeden önce saatlerce bekliyorlardı.",
            note: "Complex Perfect",
          },
          {
            en: "\\Layered Tenses\\ — He said he would call when he had finished.",
            tr: "Bitirince arayacağını söyledi.",
            note: "reported + perfect",
          },
          {
            en: "\\Layered Tenses\\ — She knew they had been living abroad for years.",
            tr: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
            note: "Layered Tenses",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "144-mc-1",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-mc-2",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yardım gelmeden önce saatlerce bekliyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — He said he would call when he had finished.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-mc-3",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Bitirince arayacağını söyledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — He said he would call when he had finished.",
        "Complex Perfect — By noon she had had enough of the noise.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-mc-4",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yıllardır yurtdışında yaşadıklarını biliyordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-mc-5",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ne demektir?',
      options: [
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-mc-6",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ne demektir?',
      options: [
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Bitirince arayacağını söyledi.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Yardım gelmeden önce saatlerce bekliyorlardı..",
    },
    {
      id: "144-mc-7",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ne demektir?',
      options: [
        "Bitirince arayacağını söyledi.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-mc-8",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ne demektir?',
      options: [
        "Bitirince arayacağını söyledi.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Yıllardır yurtdışında yaşadıklarını biliyordu..",
    },
    {
      id: "144-mc-9",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." için doğru İngilizce hangisi?',
      options: [
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-mc-10",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yardım gelmeden önce saatlerce bekliyorlardı." için doğru İngilizce hangisi?',
      options: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — He said he would call when he had finished.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-mc-11",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt: '"Bitirince arayacağını söyledi." için doğru İngilizce hangisi?',
      options: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-mc-12",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yıllardır yurtdışında yaşadıklarını biliyordu." için doğru İngilizce hangisi?',
      options: [
        "Layered Tenses — He said he would call when he had finished.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — She knew they had been living abroad for years.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-mc-13",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." için Türkçesi hangisidir?',
      options: [
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-mc-14",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." için Türkçesi hangisidir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Yardım gelmeden önce saatlerce bekliyorlardı..",
    },
    {
      id: "144-mc-15",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." için Türkçesi hangisidir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-mc-16",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." için Türkçesi hangisidir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Yıllardır yurtdışında yaşadıklarını biliyordu..",
    },
    {
      id: "144-mc-17",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — He said he would call when he had finished.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-mc-18",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yardım gelmeden önce saatlerce bekliyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-mc-19",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Bitirince arayacağını söyledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-mc-20",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yıllardır yurtdışında yaşadıklarını biliyordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — He said he would call when he had finished.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-mc-21",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ne demektir?',
      options: [
        "Bitirince arayacağını söyledi.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-mc-22",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ne demektir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Yardım gelmeden önce saatlerce bekliyorlardı..",
    },
    {
      id: "144-mc-23",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ne demektir?',
      options: [
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Bitirince arayacağını söyledi.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-mc-24",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ne demektir?',
      options: [
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Yıllardır yurtdışında yaşadıklarını biliyordu..",
    },
    {
      id: "144-mc-25",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." için doğru İngilizce hangisi?',
      options: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — He said he would call when he had finished.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Complex Perfect — By noon she had had enough of the noise..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "144-fb-1",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Perfect",
      answer: "Complex",
      acceptedAnswers: ["Complex"],
      explanation: "Tam cümle: Complex Perfect.",
    },
    {
      id: "144-fb-2",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex _____ — By noon she had had enough of the noise.",
      answer: "Perfect",
      acceptedAnswers: ["Perfect"],
      explanation:
        "Tam cümle: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-fb-3",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered Tenses — She _____ they had been living abroad for years.",
      answer: "knew",
      acceptedAnswers: ["knew"],
      explanation:
        "Tam cümle: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-fb-4",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Layered _____",
      answer: "Tenses",
      acceptedAnswers: ["Tenses"],
      explanation: "Tam cümle: Layered Tenses.",
    },
    {
      id: "144-fb-5",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex Perfect — By noon she had had enough of the _____.",
      answer: "noise",
      acceptedAnswers: ["noise", "NOISE"],
      explanation:
        "Tam cümle: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-fb-6",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex Perfect — They had been waiting for hours _____ help arrived.",
      answer: "before",
      acceptedAnswers: ["before"],
      explanation:
        "Tam cümle: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-fb-7",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Tenses",
      answer: "Layered",
      acceptedAnswers: ["Layered"],
      explanation: "Tam cümle: Layered Tenses.",
    },
    {
      id: "144-fb-8",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered _____ — He said he would call when he had finished.",
      answer: "Tenses",
      acceptedAnswers: ["Tenses"],
      explanation:
        "Tam cümle: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-fb-9",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ Perfect — They had been waiting for hours before help arrived.",
      answer: "Complex",
      acceptedAnswers: ["Complex"],
      explanation:
        "Tam cümle: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-fb-10",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Complex _____",
      answer: "Perfect",
      acceptedAnswers: ["Perfect"],
      explanation: "Tam cümle: Complex Perfect.",
    },
    {
      id: "144-fb-11",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered Tenses — He said he would _____ when he had finished.",
      answer: "call",
      acceptedAnswers: ["call"],
      explanation:
        "Tam cümle: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-fb-12",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered Tenses — She knew they had been _____ abroad for years.",
      answer: "living",
      acceptedAnswers: ["living", "LIVING"],
      explanation:
        "Tam cümle: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-fb-13",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Perfect",
      answer: "Complex",
      acceptedAnswers: ["Complex"],
      explanation: "Tam cümle: Complex Perfect.",
    },
    {
      id: "144-fb-14",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex Perfect — By noon she had had _____ of the noise.",
      answer: "enough",
      acceptedAnswers: ["enough"],
      explanation:
        "Tam cümle: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-fb-15",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ Tenses — She knew they had been living abroad for years.",
      answer: "Layered",
      acceptedAnswers: ["Layered"],
      explanation:
        "Tam cümle: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-fb-16",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Layered _____",
      answer: "Tenses",
      acceptedAnswers: ["Tenses"],
      explanation: "Tam cümle: Layered Tenses.",
    },
    {
      id: "144-fb-17",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex _____ — By noon she had had enough of the noise.",
      answer: "Perfect",
      acceptedAnswers: ["Perfect"],
      explanation:
        "Tam cümle: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-fb-18",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex _____ — They had been waiting for hours before help arrived.",
      answer: "Perfect",
      acceptedAnswers: ["Perfect"],
      explanation:
        "Tam cümle: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-fb-19",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Tenses",
      answer: "Layered",
      acceptedAnswers: ["Layered"],
      explanation: "Tam cümle: Layered Tenses.",
    },
    {
      id: "144-fb-20",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered _____ — He said he would call when he had finished.",
      answer: "Tenses",
      acceptedAnswers: ["Tenses"],
      explanation:
        "Tam cümle: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-fb-21",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex Perfect — They had been waiting for _____ before help arrived.",
      answer: "hours",
      acceptedAnswers: ["hours"],
      explanation:
        "Tam cümle: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-fb-22",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Complex _____",
      answer: "Perfect",
      acceptedAnswers: ["Perfect"],
      explanation: "Tam cümle: Complex Perfect.",
    },
    {
      id: "144-fb-23",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered Tenses — He said he would _____ when he had finished.",
      answer: "call",
      acceptedAnswers: ["call"],
      explanation:
        "Tam cümle: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-fb-24",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered Tenses — She _____ they had been living abroad for years.",
      answer: "knew",
      acceptedAnswers: ["knew"],
      explanation:
        "Tam cümle: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-fb-25",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Perfect",
      answer: "Complex",
      acceptedAnswers: ["Complex"],
      explanation: "Tam cümle: Complex Perfect.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "144-tf-1",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-tf-2",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yardım gelmeden önce saatlerce bekliyorlardı.".',
    },
    {
      id: "144-tf-3",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Bitirince arayacağını söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-tf-4",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
    },
    {
      id: "144-tf-5",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-tf-6",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yardım gelmeden önce saatlerce bekliyorlardı.".',
    },
    {
      id: "144-tf-7",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Bitirince arayacağını söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-tf-8",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
    },
    {
      id: "144-tf-9",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-tf-10",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yardım gelmeden önce saatlerce bekliyorlardı.".',
    },
    {
      id: "144-tf-11",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Bitirince arayacağını söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-tf-12",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
    },
    {
      id: "144-tf-13",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-tf-14",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yardım gelmeden önce saatlerce bekliyorlardı.".',
    },
    {
      id: "144-tf-15",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Bitirince arayacağını söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-tf-16",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
    },
    {
      id: "144-tf-17",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-tf-18",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yardım gelmeden önce saatlerce bekliyorlardı.".',
    },
    {
      id: "144-tf-19",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Bitirince arayacağını söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-tf-20",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
    },
    {
      id: "144-tf-21",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "144-tf-22",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yardım gelmeden önce saatlerce bekliyorlardı.".',
    },
    {
      id: "144-tf-23",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Bitirince arayacağını söyledi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Bitirince arayacağını söyledi..",
    },
    {
      id: "144-tf-24",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
    },
    {
      id: "144-tf-25",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
  ],
  exercisesMatching: [
    {
      id: "144-match-1",
      subtopicId: "144-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
      ],
    },
    {
      id: "144-match-2",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
      ],
    },
    {
      id: "144-match-3",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
      ],
    },
    {
      id: "144-match-4",
      subtopicId: "144-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
      ],
    },
    {
      id: "144-match-5",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
      ],
    },
    {
      id: "144-match-6",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
      ],
    },
    {
      id: "144-match-7",
      subtopicId: "144-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
      ],
    },
    {
      id: "144-match-8",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
      ],
    },
    {
      id: "144-match-9",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
      ],
    },
    {
      id: "144-match-10",
      subtopicId: "144-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
      ],
    },
    {
      id: "144-match-11",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
      ],
    },
    {
      id: "144-match-12",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
      ],
    },
    {
      id: "144-match-13",
      subtopicId: "144-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
      ],
    },
    {
      id: "144-match-14",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Complex Perfect — They had been waiting for hours before help arrived.",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
        {
          left: "Layered Tenses",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses — She knew they had been living abroad for years.",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
      ],
    },
    {
      id: "144-match-15",
      subtopicId: "144-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Layered Tenses — He said he would call when he had finished.",
          right: "Bitirince arayacağını söyledi.",
        },
        {
          left: "Layered Tenses",
          right: "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        },
        {
          left: "Complex Perfect — By noon she had had enough of the noise.",
          right: "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        },
        {
          left: "Complex Perfect",
          right: "Yardım gelmeden önce saatlerce bekliyorlardı.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "144-cw-1",
      subtopicId: "144-1",
      type: "crossword",
      rows: 15,
      cols: 14,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." karşılığındaki kelime',
          answer: "COMPLEX",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." karşılığındaki kelime',
          answer: "PERFECT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." karşılığındaki kelime',
          answer: "NOON",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." karşılığındaki kelime',
          answer: "ENOUGH",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." karşılığındaki kelime',
          answer: "NOISE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." karşılığındaki kelime',
          answer: "COMPLEXPERFECT",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yardım gelmeden önce saatlerce bekliyorlardı." karşılığındaki kelime',
          answer: "BEEN",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Yardım gelmeden önce saatlerce bekliyorlardı." karşılığındaki kelime',
          answer: "WAITING",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Yardım gelmeden önce saatlerce bekliyorlardı." karşılığındaki kelime',
          answer: "HOURS",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Yardım gelmeden önce saatlerce bekliyorlardı." karşılığındaki kelime',
          answer: "BEFORE",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Yardım gelmeden önce saatlerce bekliyorlardı." karşılığındaki kelime',
          answer: "HELP",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Yardım gelmeden önce saatlerce bekliyorlardı." karşılığındaki kelime',
          answer: "ARRIVED",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Bitirince arayacağını söyledi." karşılığındaki kelime',
          answer: "LAYERED",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Bitirince arayacağını söyledi." karşılığındaki kelime',
          answer: "TENSES",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Bitirince arayacağını söyledi." karşılığındaki kelime',
          answer: "SAID",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "144-listen-1",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Complex Perfect — By noon she had had enough of the noise.",
      answer: "Complex Perfect — By noon she had had enough of the noise.",
      acceptedAnswers: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — By noon she had had enough of the noise",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-listen-2",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      answer:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      acceptedAnswers: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — They had been waiting for hours before help arrived",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-listen-3",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Layered Tenses",
      answer: "Layered Tenses",
      acceptedAnswers: ["Layered Tenses"],
      explanation: "Duyulan ifade: Layered Tenses.",
    },
    {
      id: "144-listen-4",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Layered Tenses — She knew they had been living abroad for years.",
      answer:
        "Layered Tenses — She knew they had been living abroad for years.",
      acceptedAnswers: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — She knew they had been living abroad for years",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-listen-5",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Complex Perfect — By noon she had had enough of the noise.",
      answer: "Complex Perfect — By noon she had had enough of the noise.",
      acceptedAnswers: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — By noon she had had enough of the noise",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-listen-6",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Complex Perfect",
      answer: "Complex Perfect",
      acceptedAnswers: ["Complex Perfect"],
      explanation: "Duyulan ifade: Complex Perfect.",
    },
    {
      id: "144-listen-7",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Layered Tenses — He said he would call when he had finished.",
      answer: "Layered Tenses — He said he would call when he had finished.",
      acceptedAnswers: [
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — He said he would call when he had finished",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-listen-8",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Layered Tenses — She knew they had been living abroad for years.",
      answer:
        "Layered Tenses — She knew they had been living abroad for years.",
      acceptedAnswers: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — She knew they had been living abroad for years",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-listen-9",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Complex Perfect",
      answer: "Complex Perfect",
      acceptedAnswers: ["Complex Perfect"],
      explanation: "Duyulan ifade: Complex Perfect.",
    },
    {
      id: "144-listen-10",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      answer:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      acceptedAnswers: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — They had been waiting for hours before help arrived",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-listen-11",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Layered Tenses — He said he would call when he had finished.",
      answer: "Layered Tenses — He said he would call when he had finished.",
      acceptedAnswers: [
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — He said he would call when he had finished",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-listen-12",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Layered Tenses",
      answer: "Layered Tenses",
      acceptedAnswers: ["Layered Tenses"],
      explanation: "Duyulan ifade: Layered Tenses.",
    },
    {
      id: "144-listen-13",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Complex Perfect — By noon she had had enough of the noise.",
      answer: "Complex Perfect — By noon she had had enough of the noise.",
      acceptedAnswers: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — By noon she had had enough of the noise",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-listen-14",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      answer:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      acceptedAnswers: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — They had been waiting for hours before help arrived",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-listen-15",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Layered Tenses",
      answer: "Layered Tenses",
      acceptedAnswers: ["Layered Tenses"],
      explanation: "Duyulan ifade: Layered Tenses.",
    },
    {
      id: "144-listen-16",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Layered Tenses — She knew they had been living abroad for years.",
      answer:
        "Layered Tenses — She knew they had been living abroad for years.",
      acceptedAnswers: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — She knew they had been living abroad for years",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-listen-17",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Complex Perfect — By noon she had had enough of the noise.",
      answer: "Complex Perfect — By noon she had had enough of the noise.",
      acceptedAnswers: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — By noon she had had enough of the noise",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "144-listen-18",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Complex Perfect",
      answer: "Complex Perfect",
      acceptedAnswers: ["Complex Perfect"],
      explanation: "Duyulan ifade: Complex Perfect.",
    },
    {
      id: "144-listen-19",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Layered Tenses — He said he would call when he had finished.",
      answer: "Layered Tenses — He said he would call when he had finished.",
      acceptedAnswers: [
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — He said he would call when he had finished",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-listen-20",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Layered Tenses — She knew they had been living abroad for years.",
      answer:
        "Layered Tenses — She knew they had been living abroad for years.",
      acceptedAnswers: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — She knew they had been living abroad for years",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "144-listen-21",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Complex Perfect",
      answer: "Complex Perfect",
      acceptedAnswers: ["Complex Perfect"],
      explanation: "Duyulan ifade: Complex Perfect.",
    },
    {
      id: "144-listen-22",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      answer:
        "Complex Perfect — They had been waiting for hours before help arrived.",
      acceptedAnswers: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Complex Perfect — They had been waiting for hours before help arrived",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "144-listen-23",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Layered Tenses — He said he would call when he had finished.",
      answer: "Layered Tenses — He said he would call when he had finished.",
      acceptedAnswers: [
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — He said he would call when he had finished",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "144-listen-24",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Layered Tenses",
      answer: "Layered Tenses",
      acceptedAnswers: ["Layered Tenses"],
      explanation: "Duyulan ifade: Layered Tenses.",
    },
    {
      id: "144-listen-25",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Complex Perfect — By noon she had had enough of the noise.",
      answer: "Complex Perfect — By noon she had had enough of the noise.",
      acceptedAnswers: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — By noon she had had enough of the noise",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — By noon she had had enough of the noise..",
    },
  ],
  quiz: [
    {
      id: "quiz-144-mc-1",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yıllardır yurtdışında yaşadıklarını biliyordu." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — He said he would call when he had finished.",
        "Complex Perfect — By noon she had had enough of the noise.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "quiz-144-mc-2",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Öğlene kadar gürültüden fazlasıyla bıkmıştı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — He said he would call when he had finished.",
        "Complex Perfect — By noon she had had enough of the noise.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "quiz-144-mc-3",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Yardım gelmeden önce saatlerce bekliyorlardı." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — By noon she had had enough of the noise.",
        "Layered Tenses — He said he would call when he had finished.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "quiz-144-mc-4",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Bitirince arayacağını söyledi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Complex Perfect — They had been waiting for hours before help arrived.",
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — She knew they had been living abroad for years.",
        "Complex Perfect — By noon she had had enough of the noise.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "quiz-144-mc-5",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ne demektir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Bitirince arayacağını söyledi.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Yıllardır yurtdışında yaşadıklarını biliyordu..",
    },
    {
      id: "quiz-144-mc-6",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ne demektir?',
      options: [
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
        "Bitirince arayacağını söyledi.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Öğlene kadar gürültüden fazlasıyla bıkmıştı..",
    },
    {
      id: "quiz-144-mc-7",
      subtopicId: "144-1",
      type: "multiple_choice",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ne demektir?',
      options: [
        "Yardım gelmeden önce saatlerce bekliyorlardı.",
        "Yıllardır yurtdışında yaşadıklarını biliyordu.",
        "Bitirince arayacağını söyledi.",
        "Öğlene kadar gürültüden fazlasıyla bıkmıştı.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Yardım gelmeden önce saatlerce bekliyorlardı..",
    },
    {
      id: "quiz-144-fb-1",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ Tenses",
      answer: "Layered",
      acceptedAnswers: ["Layered"],
      explanation: "Tam cümle: Layered Tenses.",
    },
    {
      id: "quiz-144-fb-2",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex _____ — By noon she had had enough of the noise.",
      answer: "Perfect",
      acceptedAnswers: ["Perfect"],
      explanation:
        "Tam cümle: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "quiz-144-fb-3",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex Perfect — They had _____ waiting for hours before help arrived.",
      answer: "been",
      acceptedAnswers: ["been"],
      explanation:
        "Tam cümle: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "quiz-144-fb-4",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Layered _____",
      answer: "Tenses",
      acceptedAnswers: ["Tenses"],
      explanation: "Tam cümle: Layered Tenses.",
    },
    {
      id: "quiz-144-fb-5",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Layered Tenses — He said he would _____ when he had finished.",
      answer: "call",
      acceptedAnswers: ["call"],
      explanation:
        "Tam cümle: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "quiz-144-fb-6",
      subtopicId: "144-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Complex Perfect — They had been waiting for hours _____ help arrived.",
      answer: "before",
      acceptedAnswers: ["before"],
      explanation:
        "Tam cümle: Complex Perfect — They had been waiting for hours before help arrived..",
    },
    {
      id: "quiz-144-tf-1",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yıllardır yurtdışında yaşadıklarını biliyordu..",
    },
    {
      id: "quiz-144-tf-2",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
    },
    {
      id: "quiz-144-tf-3",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — They had been waiting for hours before help arrived." ifadesinin Türkçesi "Yardım gelmeden önce saatlerce bekliyorlardı.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yardım gelmeden önce saatlerce bekliyorlardı..",
    },
    {
      id: "quiz-144-tf-4",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — He said he would call when he had finished." ifadesinin Türkçesi "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Bitirince arayacağını söyledi.".',
    },
    {
      id: "quiz-144-tf-5",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Layered Tenses — She knew they had been living abroad for years." ifadesinin Türkçesi "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yıllardır yurtdışında yaşadıklarını biliyordu..",
    },
    {
      id: "quiz-144-tf-6",
      subtopicId: "144-1",
      type: "true_false",
      prompt:
        '"Complex Perfect — By noon she had had enough of the noise." ifadesinin Türkçesi "Yıllardır yurtdışında yaşadıklarını biliyordu.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Öğlene kadar gürültüden fazlasıyla bıkmıştı.".',
    },
    {
      id: "quiz-144-listen-1",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText:
        "Layered Tenses — She knew they had been living abroad for years.",
      answer:
        "Layered Tenses — She knew they had been living abroad for years.",
      acceptedAnswers: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — She knew they had been living abroad for years",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "quiz-144-listen-2",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Complex Perfect — By noon she had had enough of the noise.",
      answer: "Complex Perfect — By noon she had had enough of the noise.",
      acceptedAnswers: [
        "Complex Perfect — By noon she had had enough of the noise.",
        "Complex Perfect — By noon she had had enough of the noise",
      ],
      explanation:
        "Duyulan ifade: Complex Perfect — By noon she had had enough of the noise..",
    },
    {
      id: "quiz-144-listen-3",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Complex Perfect",
      answer: "Complex Perfect",
      acceptedAnswers: ["Complex Perfect"],
      explanation: "Duyulan ifade: Complex Perfect.",
    },
    {
      id: "quiz-144-listen-4",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Layered Tenses — He said he would call when he had finished.",
      answer: "Layered Tenses — He said he would call when he had finished.",
      acceptedAnswers: [
        "Layered Tenses — He said he would call when he had finished.",
        "Layered Tenses — He said he would call when he had finished",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — He said he would call when he had finished..",
    },
    {
      id: "quiz-144-listen-5",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText:
        "Layered Tenses — She knew they had been living abroad for years.",
      answer:
        "Layered Tenses — She knew they had been living abroad for years.",
      acceptedAnswers: [
        "Layered Tenses — She knew they had been living abroad for years.",
        "Layered Tenses — She knew they had been living abroad for years",
      ],
      explanation:
        "Duyulan ifade: Layered Tenses — She knew they had been living abroad for years..",
    },
    {
      id: "quiz-144-listen-6",
      subtopicId: "144-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Complex Perfect",
      answer: "Complex Perfect",
      acceptedAnswers: ["Complex Perfect"],
      explanation: "Duyulan ifade: Complex Perfect.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "Karmaşık Perfect Yapıları bölümünü pekiştiren quiz. Başarılar.",
};
