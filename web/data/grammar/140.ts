import type { TopicContent } from "@/data/grammar/types";

export const topicContent140: TopicContent = {
  topicId: "140",
  level: "B2",
  title: "İleri Bağlayıcı İfadeler",
  titleEng: "Advanced Linking Words",
  titleEx: "Nevertheless, Moreover, Conversely, Hence",
  intro:
    "Bu bölümde **İleri Bağlayıcı İfadeler** bölümünde **\\Nevertheless\\**, **\\Moreover\\**, **\\Conversely\\** ve **\\Hence\\** yapılarını kullanarak paragraf ve konuşma akışında bağlayıcı ifadeleri öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "140-1",
        title: "İleri Bağlayıcı İfadeler",
        titleEn: "Advanced Linking Words",
        paragraphs: [
          "**İleri Bağlayıcı İfadeler** ****\\Nevertheless\\**, **\\Moreover\\**, **\\Conversely\\**, **\\Hence\\**** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Nevertheless\\**, sonuçta **\\Hence\\** kullan.",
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
            en: "It was expensive. \\Nevertheless\\, we bought it.",
            tr: "Pahalıydı. Buna rağmen satın aldık.",
            note: "zıtlık",
          },
          {
            en: "She is talented. \\Moreover\\, she works hard.",
            tr: "Yetenekli. Üstelik çok çalışıyor.",
            note: "ek argüman",
          },
          {
            en: "Urban life is noisy. \\Conversely\\, villages are quiet.",
            tr: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
            note: "karşıt yön",
          },
          {
            en: "Demand rose; \\hence\\ the price increase.",
            tr: "Talep arttı; bu yüzden fiyat yükseldi.",
            note: "resmî sonuç",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "140-mc-1",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıydı. Buna rağmen satın aldık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She is talented. Moreover, she works hard.",
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "Demand rose; hence the price increase.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-mc-2",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Yetenekli. Üstelik çok çalışıyor." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She is talented. Moreover, she works hard.",
        "Demand rose; hence the price increase.",
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-mc-3",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Şehir hayatı gürültülü. Aksine köyler sakindir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was expensive. Nevertheless, we bought it.",
        "She is talented. Moreover, she works hard.",
        "Demand rose; hence the price increase.",
        "Urban life is noisy. Conversely, villages are quiet.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-mc-4",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Talep arttı; bu yüzden fiyat yükseldi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She is talented. Moreover, she works hard.",
        "It was expensive. Nevertheless, we bought it.",
        "Demand rose; hence the price increase.",
        "Urban life is noisy. Conversely, villages are quiet.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Demand rose; hence the price increase..",
    },
    {
      id: "140-mc-5",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"It was expensive. Nevertheless, we bought it." ne demektir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-mc-6",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"She is talented. Moreover, she works hard." ne demektir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Yetenekli. Üstelik çok çalışıyor..",
    },
    {
      id: "140-mc-7",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ne demektir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-mc-8",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"Demand rose; hence the price increase." ne demektir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Talep arttı; bu yüzden fiyat yükseldi..",
    },
    {
      id: "140-mc-9",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıydı. Buna rağmen satın aldık." için doğru İngilizce hangisi?',
      options: [
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "Demand rose; hence the price increase.",
        "She is talented. Moreover, she works hard.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-mc-10",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Yetenekli. Üstelik çok çalışıyor." için doğru İngilizce hangisi?',
      options: [
        "Demand rose; hence the price increase.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "It was expensive. Nevertheless, we bought it.",
        "She is talented. Moreover, she works hard.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-mc-11",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Şehir hayatı gürültülü. Aksine köyler sakindir." için doğru İngilizce hangisi?',
      options: [
        "It was expensive. Nevertheless, we bought it.",
        "Demand rose; hence the price increase.",
        "She is talented. Moreover, she works hard.",
        "Urban life is noisy. Conversely, villages are quiet.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-mc-12",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Talep arttı; bu yüzden fiyat yükseldi." için doğru İngilizce hangisi?',
      options: [
        "She is talented. Moreover, she works hard.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "Demand rose; hence the price increase.",
        "It was expensive. Nevertheless, we bought it.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Demand rose; hence the price increase..",
    },
    {
      id: "140-mc-13",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"It was expensive. Nevertheless, we bought it." için Türkçesi hangisidir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-mc-14",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"She is talented. Moreover, she works hard." için Türkçesi hangisidir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Yetenekli. Üstelik çok çalışıyor..",
    },
    {
      id: "140-mc-15",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." için Türkçesi hangisidir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-mc-16",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Demand rose; hence the price increase." için Türkçesi hangisidir?',
      options: [
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Yetenekli. Üstelik çok çalışıyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Talep arttı; bu yüzden fiyat yükseldi..",
    },
    {
      id: "140-mc-17",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıydı. Buna rağmen satın aldık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "It was expensive. Nevertheless, we bought it.",
        "She is talented. Moreover, she works hard.",
        "Demand rose; hence the price increase.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-mc-18",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Yetenekli. Üstelik çok çalışıyor." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Demand rose; hence the price increase.",
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "She is talented. Moreover, she works hard.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-mc-19",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Şehir hayatı gürültülü. Aksine köyler sakindir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was expensive. Nevertheless, we bought it.",
        "Demand rose; hence the price increase.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "She is talented. Moreover, she works hard.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-mc-20",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Talep arttı; bu yüzden fiyat yükseldi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Demand rose; hence the price increase.",
        "She is talented. Moreover, she works hard.",
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Demand rose; hence the price increase..",
    },
    {
      id: "140-mc-21",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"It was expensive. Nevertheless, we bought it." ne demektir?',
      options: [
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-mc-22",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"She is talented. Moreover, she works hard." ne demektir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yetenekli. Üstelik çok çalışıyor..",
    },
    {
      id: "140-mc-23",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ne demektir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-mc-24",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"Demand rose; hence the price increase." ne demektir?',
      options: [
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Talep arttı; bu yüzden fiyat yükseldi..",
    },
    {
      id: "140-mc-25",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıydı. Buna rağmen satın aldık." için doğru İngilizce hangisi?',
      options: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Demand rose; hence the price increase.",
        "She is talented. Moreover, she works hard.",
        "It was expensive. Nevertheless, we bought it.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: It was expensive. Nevertheless, we bought it..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "140-fb-1",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-fb-2",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-fb-3",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-fb-4",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "140-fb-5",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-fb-6",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-fb-7",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-fb-8",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "140-fb-9",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-fb-10",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-fb-11",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-fb-12",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "140-fb-13",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-fb-14",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-fb-15",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-fb-16",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "140-fb-17",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-fb-18",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-fb-19",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-fb-20",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "140-fb-21",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-fb-22",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-fb-23",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-fb-24",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "140-fb-25",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "140-tf-1",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-tf-2",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yetenekli. Üstelik çok çalışıyor.".',
    },
    {
      id: "140-tf-3",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-tf-4",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Talep arttı; bu yüzden fiyat yükseldi.".',
    },
    {
      id: "140-tf-5",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-tf-6",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yetenekli. Üstelik çok çalışıyor.".',
    },
    {
      id: "140-tf-7",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-tf-8",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Talep arttı; bu yüzden fiyat yükseldi.".',
    },
    {
      id: "140-tf-9",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-tf-10",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yetenekli. Üstelik çok çalışıyor.".',
    },
    {
      id: "140-tf-11",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-tf-12",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Talep arttı; bu yüzden fiyat yükseldi.".',
    },
    {
      id: "140-tf-13",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-tf-14",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yetenekli. Üstelik çok çalışıyor.".',
    },
    {
      id: "140-tf-15",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-tf-16",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Talep arttı; bu yüzden fiyat yükseldi.".',
    },
    {
      id: "140-tf-17",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-tf-18",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yetenekli. Üstelik çok çalışıyor.".',
    },
    {
      id: "140-tf-19",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-tf-20",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Talep arttı; bu yüzden fiyat yükseldi.".',
    },
    {
      id: "140-tf-21",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "140-tf-22",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yetenekli. Üstelik çok çalışıyor.".',
    },
    {
      id: "140-tf-23",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Şehir hayatı gürültülü. Aksine köyler sakindir..",
    },
    {
      id: "140-tf-24",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Talep arttı; bu yüzden fiyat yükseldi.".',
    },
    {
      id: "140-tf-25",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Pahalıydı. Buna rağmen satın aldık.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Pahalıydı. Buna rağmen satın aldık..",
    },
  ],
  exercisesMatching: [
    {
      id: "140-match-1",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
      ],
    },
    {
      id: "140-match-2",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
      ],
    },
    {
      id: "140-match-3",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
      ],
    },
    {
      id: "140-match-4",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
      ],
    },
    {
      id: "140-match-5",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
      ],
    },
    {
      id: "140-match-6",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
      ],
    },
    {
      id: "140-match-7",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
      ],
    },
    {
      id: "140-match-8",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
      ],
    },
    {
      id: "140-match-9",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
      ],
    },
    {
      id: "140-match-10",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
      ],
    },
    {
      id: "140-match-11",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
      ],
    },
    {
      id: "140-match-12",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
      ],
    },
    {
      id: "140-match-13",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
      ],
    },
    {
      id: "140-match-14",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
        {
          left: "Conversely",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "Nevertheless",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
      ],
    },
    {
      id: "140-match-15",
      subtopicId: "140-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "hence",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Moreover",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "140-cw-1",
      subtopicId: "140-1",
      type: "crossword",
      rows: 15,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Pahalıydı. Buna rağmen satın aldık." karşılığındaki kelime',
          answer: "EXPENSIVE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Pahalıydı. Buna rağmen satın aldık." karşılığındaki kelime',
          answer: "NEVERTHELESS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Pahalıydı. Buna rağmen satın aldık." karşılığındaki kelime',
          answer: "BOUGHT",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Yetenekli. Üstelik çok çalışıyor." karşılığındaki kelime',
          answer: "TALENTED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Yetenekli. Üstelik çok çalışıyor." karşılığındaki kelime',
          answer: "MOREOVER",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Yetenekli. Üstelik çok çalışıyor." karşılığındaki kelime',
          answer: "WORKS",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Yetenekli. Üstelik çok çalışıyor." karşılığındaki kelime',
          answer: "HARD",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Şehir hayatı gürültülü. Aksine köyler sakindir." karşılığındaki kelime',
          answer: "URBAN",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Şehir hayatı gürültülü. Aksine köyler sakindir." karşılığındaki kelime',
          answer: "LIFE",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Şehir hayatı gürültülü. Aksine köyler sakindir." karşılığındaki kelime',
          answer: "NOISY",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Şehir hayatı gürültülü. Aksine köyler sakindir." karşılığındaki kelime',
          answer: "CONVERSELY",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Şehir hayatı gürültülü. Aksine köyler sakindir." karşılığındaki kelime',
          answer: "VILLAGES",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Şehir hayatı gürültülü. Aksine köyler sakindir." karşılığındaki kelime',
          answer: "QUIET",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Talep arttı; bu yüzden fiyat yükseldi." karşılığındaki kelime',
          answer: "DEMAND",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Talep arttı; bu yüzden fiyat yükseldi." karşılığındaki kelime',
          answer: "ROSE",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "140-listen-1",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "it was expensive. nevertheless, we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        "Duyulan ifade: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-listen-2",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She is talented. Moreover, she works hard.",
      answer: "She is talented. Moreover, she works hard.",
      acceptedAnswers: [
        "She is talented. Moreover, she works hard.",
        "She is talented. Moreover, she works hard",
      ],
      explanation: "Duyulan ifade: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-listen-3",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Conversely",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation: "Duyulan ifade: Conversely.",
    },
    {
      id: "140-listen-4",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation: "Duyulan ifade: Demand rose; hence the price increase..",
    },
    {
      id: "140-listen-5",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "it was expensive. nevertheless, we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        "Duyulan ifade: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-listen-6",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Moreover",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Duyulan ifade: Moreover.",
    },
    {
      id: "140-listen-7",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
      answer: "Urban life is noisy. Conversely, villages are quiet.",
      acceptedAnswers: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Urban life is noisy. Conversely, villages are quiet",
      ],
      explanation:
        "Duyulan ifade: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-listen-8",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation: "Duyulan ifade: Demand rose; hence the price increase..",
    },
    {
      id: "140-listen-9",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nevertheless",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Duyulan ifade: Nevertheless.",
    },
    {
      id: "140-listen-10",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She is talented. Moreover, she works hard.",
      answer: "She is talented. Moreover, she works hard.",
      acceptedAnswers: [
        "She is talented. Moreover, she works hard.",
        "She is talented. Moreover, she works hard",
      ],
      explanation: "Duyulan ifade: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-listen-11",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
      answer: "Urban life is noisy. Conversely, villages are quiet.",
      acceptedAnswers: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Urban life is noisy. Conversely, villages are quiet",
      ],
      explanation:
        "Duyulan ifade: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-listen-12",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "hence",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Duyulan ifade: hence.",
    },
    {
      id: "140-listen-13",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "it was expensive. nevertheless, we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        "Duyulan ifade: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-listen-14",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "She is talented. Moreover, she works hard.",
      answer: "She is talented. Moreover, she works hard.",
      acceptedAnswers: [
        "She is talented. Moreover, she works hard.",
        "She is talented. Moreover, she works hard",
      ],
      explanation: "Duyulan ifade: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-listen-15",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Conversely",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation: "Duyulan ifade: Conversely.",
    },
    {
      id: "140-listen-16",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation: "Duyulan ifade: Demand rose; hence the price increase..",
    },
    {
      id: "140-listen-17",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "it was expensive. nevertheless, we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        "Duyulan ifade: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "140-listen-18",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Moreover",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Duyulan ifade: Moreover.",
    },
    {
      id: "140-listen-19",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
      answer: "Urban life is noisy. Conversely, villages are quiet.",
      acceptedAnswers: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Urban life is noisy. Conversely, villages are quiet",
      ],
      explanation:
        "Duyulan ifade: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-listen-20",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation: "Duyulan ifade: Demand rose; hence the price increase..",
    },
    {
      id: "140-listen-21",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nevertheless",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Duyulan ifade: Nevertheless.",
    },
    {
      id: "140-listen-22",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "She is talented. Moreover, she works hard.",
      answer: "She is talented. Moreover, she works hard.",
      acceptedAnswers: [
        "She is talented. Moreover, she works hard.",
        "She is talented. Moreover, she works hard",
      ],
      explanation: "Duyulan ifade: She is talented. Moreover, she works hard..",
    },
    {
      id: "140-listen-23",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
      answer: "Urban life is noisy. Conversely, villages are quiet.",
      acceptedAnswers: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Urban life is noisy. Conversely, villages are quiet",
      ],
      explanation:
        "Duyulan ifade: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "140-listen-24",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "hence",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Duyulan ifade: hence.",
    },
    {
      id: "140-listen-25",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "it was expensive. nevertheless, we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        "Duyulan ifade: It was expensive. Nevertheless, we bought it..",
    },
  ],
  quiz: [
    {
      id: "quiz-140-mc-1",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Talep arttı; bu yüzden fiyat yükseldi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Demand rose; hence the price increase.",
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "She is talented. Moreover, she works hard.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Demand rose; hence the price increase..",
    },
    {
      id: "quiz-140-mc-2",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Pahalıydı. Buna rağmen satın aldık." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It was expensive. Nevertheless, we bought it.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "She is talented. Moreover, she works hard.",
        "Demand rose; hence the price increase.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "quiz-140-mc-3",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Yetenekli. Üstelik çok çalışıyor." ifadesinin İngilizcesi hangisidir?',
      options: [
        "She is talented. Moreover, she works hard.",
        "It was expensive. Nevertheless, we bought it.",
        "Demand rose; hence the price increase.",
        "Urban life is noisy. Conversely, villages are quiet.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: She is talented. Moreover, she works hard..",
    },
    {
      id: "quiz-140-mc-4",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Şehir hayatı gürültülü. Aksine köyler sakindir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Demand rose; hence the price increase.",
        "She is talented. Moreover, she works hard.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "It was expensive. Nevertheless, we bought it.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "quiz-140-mc-5",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"Demand rose; hence the price increase." ne demektir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Talep arttı; bu yüzden fiyat yükseldi..",
    },
    {
      id: "quiz-140-mc-6",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"It was expensive. Nevertheless, we bought it." ne demektir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Pahalıydı. Buna rağmen satın aldık..",
    },
    {
      id: "quiz-140-mc-7",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt: '"She is talented. Moreover, she works hard." ne demektir?',
      options: [
        "Pahalıydı. Buna rağmen satın aldık.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Yetenekli. Üstelik çok çalışıyor..",
    },
    {
      id: "quiz-140-fb-1",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "quiz-140-fb-2",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "quiz-140-fb-3",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: She is talented. _____, she works hard.",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Tam cümle: She is talented. Moreover, she works hard..",
    },
    {
      id: "quiz-140-fb-4",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Urban life is noisy. _____, villages are quiet.",
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Tam cümle: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "quiz-140-fb-5",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Demand rose; _____ the price increase.",
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation: "Tam cümle: Demand rose; hence the price increase..",
    },
    {
      id: "quiz-140-fb-6",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It was expensive. _____, we bought it.",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Tam cümle: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "quiz-140-tf-1",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Talep arttı; bu yüzden fiyat yükseldi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Talep arttı; bu yüzden fiyat yükseldi..",
    },
    {
      id: "quiz-140-tf-2",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Talep arttı; bu yüzden fiyat yükseldi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Pahalıydı. Buna rağmen satın aldık.".',
    },
    {
      id: "quiz-140-tf-3",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi "Yetenekli. Üstelik çok çalışıyor.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Yetenekli. Üstelik çok çalışıyor..",
    },
    {
      id: "quiz-140-tf-4",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi "Talep arttı; bu yüzden fiyat yükseldi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Şehir hayatı gürültülü. Aksine köyler sakindir.".',
    },
    {
      id: "quiz-140-tf-5",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi "Talep arttı; bu yüzden fiyat yükseldi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Talep arttı; bu yüzden fiyat yükseldi..",
    },
    {
      id: "quiz-140-tf-6",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi "Talep arttı; bu yüzden fiyat yükseldi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Pahalıydı. Buna rağmen satın aldık.".',
    },
    {
      id: "quiz-140-listen-1",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation: "Duyulan ifade: Demand rose; hence the price increase..",
    },
    {
      id: "quiz-140-listen-2",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "it was expensive. nevertheless, we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        "Duyulan ifade: It was expensive. Nevertheless, we bought it..",
    },
    {
      id: "quiz-140-listen-3",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Moreover",
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation: "Duyulan ifade: Moreover.",
    },
    {
      id: "quiz-140-listen-4",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
      answer: "Urban life is noisy. Conversely, villages are quiet.",
      acceptedAnswers: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Urban life is noisy. Conversely, villages are quiet",
      ],
      explanation:
        "Duyulan ifade: Urban life is noisy. Conversely, villages are quiet..",
    },
    {
      id: "quiz-140-listen-5",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation: "Duyulan ifade: Demand rose; hence the price increase..",
    },
    {
      id: "quiz-140-listen-6",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Nevertheless",
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation: "Duyulan ifade: Nevertheless.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Bağlayıcı İfadeler bölümünü pekiştiren quiz. Başarılar.",
};
