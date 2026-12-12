import type { TopicContent } from "@/data/grammar/types";

export const topicContent150: TopicContent = {
  topicId: "150",
  level: "C1",
  title: "İleri Subjunctive",
  titleEng: "Advanced Subjunctive Mood",
  titleEx: "Subjunctive, Were, Be, Mandative",
  intro:
    "Bu bölümde **İleri Subjunctive** bölümünde **\\Subjunctive\\**, **\\Were\\**, **\\Be\\** ve **\\Mandative\\** yapılarını kullanarak subjunctive ile öneri, istek ve resmî ifadeyi öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "150-1",
        title: "İleri Subjunctive",
        titleEn: "Advanced Subjunctive Mood",
        paragraphs: [
          "**İleri Subjunctive** ****\\Subjunctive\\**, **\\Were\\**, **\\Be\\**, **\\Mandative\\**** resmî istek, öneri ve sabit kalıplarda kullanılır.",
          "**\\Subjunctive\\** özellikle **\\that\\** yan cümlesinde **yalın fiil** ister. **\\Were\\** ve **\\Be\\** hayali durumlarda görülür.",
          "**\\Suggest That He Be\\** / **\\Insist That She Go\\** mandative örnekleridir. **\\Fixed Subjunctive\\** deyimsel kalıplarda kalır.",
          "Toplantı notu yaz: bir **\\Subjunctive\\** önerisi ve bir **\\were\\** hayali cümle ekle.",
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
            en: "\\Subjunctive\\ — It is vital that every student be present.",
            tr: "Her öğrencinin hazır bulunması şarttır.",
            note: "Subjunctive",
          },
          {
            en: "\\Subjunctive\\ — They requested that the fee be reduced.",
            tr: "Ücretin düşürülmesini talep ettiler.",
            note: "Subjunctive",
          },
          {
            en: "\\Were\\ I in your place, I would decline.",
            tr: "Senin yerinde olsam reddederdim.",
            note: "Were",
          },
          {
            en: "If she \\were\\ here, she would agree.",
            tr: "Burada olsaydı kabul ederdi.",
            note: "Were",
          },
          {
            en: "It is essential that he \\be\\ informed immediately.",
            tr: "Derhal bilgilendirilmesi şarttır.",
            note: "Be",
          },
          {
            en: "The rules require that all guests \\be\\ escorted.",
            tr: "Kurallar tüm konukların refakat edilmesini gerektirir.",
            note: "Be",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "150-mc-1",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Her öğrencinin hazır bulunması şarttır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Were I in your place, I would decline.",
        "Subjunctive — It is vital that every student be present.",
        "Subjunctive — They requested that the fee be reduced.",
        "If she were here, she would agree.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-mc-2",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Ücretin düşürülmesini talep ettiler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Were I in your place, I would decline.",
        "Subjunctive — It is vital that every student be present.",
        "Subjunctive — They requested that the fee be reduced.",
        "If she were here, she would agree.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-mc-3",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam reddederdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If she were here, she would agree.",
        "Were I in your place, I would decline.",
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — It is vital that every student be present.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Were I in your place, I would decline..",
    },
    {
      id: "150-mc-4",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Burada olsaydı kabul ederdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Were I in your place, I would decline.",
        "Subjunctive — It is vital that every student be present.",
        "Subjunctive — They requested that the fee be reduced.",
        "If she were here, she would agree.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: If she were here, she would agree..",
    },
    {
      id: "150-mc-5",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Derhal bilgilendirilmesi şarttır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Subjunctive — They requested that the fee be reduced.",
        "It is essential that he be informed immediately.",
        "Subjunctive — It is vital that every student be present.",
        "Were I in your place, I would decline.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It is essential that he be informed immediately..",
    },
    {
      id: "150-mc-6",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Kurallar tüm konukların refakat edilmesini gerektirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Were I in your place, I would decline.",
        "Subjunctive — It is vital that every student be present.",
        "The rules require that all guests be escorted.",
        "Subjunctive — They requested that the fee be reduced.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: The rules require that all guests be escorted..",
    },
    {
      id: "150-mc-7",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Subjunctive — It is vital that every student be present." ne demektir?',
      options: [
        "Ücretin düşürülmesini talep ettiler.",
        "Burada olsaydı kabul ederdi.",
        "Senin yerinde olsam reddederdim.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Her öğrencinin hazır bulunması şarttır..",
    },
    {
      id: "150-mc-8",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." ne demektir?',
      options: [
        "Burada olsaydı kabul ederdi.",
        "Senin yerinde olsam reddederdim.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Ücretin düşürülmesini talep ettiler.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Ücretin düşürülmesini talep ettiler..",
    },
    {
      id: "150-mc-9",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"Were I in your place, I would decline." ne demektir?',
      options: [
        "Her öğrencinin hazır bulunması şarttır.",
        "Burada olsaydı kabul ederdi.",
        "Senin yerinde olsam reddederdim.",
        "Ücretin düşürülmesini talep ettiler.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Senin yerinde olsam reddederdim..",
    },
    {
      id: "150-mc-10",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"If she were here, she would agree." ne demektir?',
      options: [
        "Burada olsaydı kabul ederdi.",
        "Senin yerinde olsam reddederdim.",
        "Ücretin düşürülmesini talep ettiler.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Burada olsaydı kabul ederdi..",
    },
    {
      id: "150-mc-11",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"It is essential that he be informed immediately." ne demektir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Derhal bilgilendirilmesi şarttır.",
        "Ücretin düşürülmesini talep ettiler.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Derhal bilgilendirilmesi şarttır..",
    },
    {
      id: "150-mc-12",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"The rules require that all guests be escorted." ne demektir?',
      options: [
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Senin yerinde olsam reddederdim.",
        "Ücretin düşürülmesini talep ettiler.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru Türkçe: Kurallar tüm konukların refakat edilmesini gerektirir..",
    },
    {
      id: "150-mc-13",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Her öğrencinin hazır bulunması şarttır." için doğru İngilizce hangisi?',
      options: [
        "Subjunctive — They requested that the fee be reduced.",
        "Were I in your place, I would decline.",
        "Subjunctive — It is vital that every student be present.",
        "If she were here, she would agree.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-mc-14",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Ücretin düşürülmesini talep ettiler." için doğru İngilizce hangisi?',
      options: [
        "Subjunctive — They requested that the fee be reduced.",
        "Were I in your place, I would decline.",
        "Subjunctive — It is vital that every student be present.",
        "If she were here, she would agree.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-mc-15",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam reddederdim." için doğru İngilizce hangisi?',
      options: [
        "Subjunctive — They requested that the fee be reduced.",
        "If she were here, she would agree.",
        "Subjunctive — It is vital that every student be present.",
        "Were I in your place, I would decline.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Were I in your place, I would decline..",
    },
    {
      id: "150-mc-16",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"Burada olsaydı kabul ederdi." için doğru İngilizce hangisi?',
      options: [
        "If she were here, she would agree.",
        "Were I in your place, I would decline.",
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — It is vital that every student be present.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: If she were here, she would agree..",
    },
    {
      id: "150-mc-17",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Derhal bilgilendirilmesi şarttır." için doğru İngilizce hangisi?',
      options: [
        "Subjunctive — It is vital that every student be present.",
        "It is essential that he be informed immediately.",
        "Were I in your place, I would decline.",
        "Subjunctive — They requested that the fee be reduced.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It is essential that he be informed immediately..",
    },
    {
      id: "150-mc-18",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Kurallar tüm konukların refakat edilmesini gerektirir." için doğru İngilizce hangisi?',
      options: [
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — It is vital that every student be present.",
        "The rules require that all guests be escorted.",
        "Were I in your place, I would decline.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: The rules require that all guests be escorted..",
    },
    {
      id: "150-mc-19",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Subjunctive — It is vital that every student be present." için Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Burada olsaydı kabul ederdi.",
        "Ücretin düşürülmesini talep ettiler.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Her öğrencinin hazır bulunması şarttır..",
    },
    {
      id: "150-mc-20",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." için Türkçesi hangisidir?',
      options: [
        "Burada olsaydı kabul ederdi.",
        "Senin yerinde olsam reddederdim.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Ücretin düşürülmesini talep ettiler.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Ücretin düşürülmesini talep ettiler..",
    },
    {
      id: "150-mc-21",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Were I in your place, I would decline." için Türkçesi hangisidir?',
      options: [
        "Burada olsaydı kabul ederdi.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Senin yerinde olsam reddederdim.",
        "Ücretin düşürülmesini talep ettiler.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Senin yerinde olsam reddederdim..",
    },
    {
      id: "150-mc-22",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"If she were here, she would agree." için Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Burada olsaydı kabul ederdi.",
        "Ücretin düşürülmesini talep ettiler.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Burada olsaydı kabul ederdi..",
    },
    {
      id: "150-mc-23",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"It is essential that he be informed immediately." için Türkçesi hangisidir?',
      options: [
        "Senin yerinde olsam reddederdim.",
        "Ücretin düşürülmesini talep ettiler.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Derhal bilgilendirilmesi şarttır.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Derhal bilgilendirilmesi şarttır..",
    },
    {
      id: "150-mc-24",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"The rules require that all guests be escorted." için Türkçesi hangisidir?',
      options: [
        "Ücretin düşürülmesini talep ettiler.",
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
        "Her öğrencinin hazır bulunması şarttır.",
        "Senin yerinde olsam reddederdim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Kurallar tüm konukların refakat edilmesini gerektirir..",
    },
    {
      id: "150-mc-25",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Her öğrencinin hazır bulunması şarttır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Subjunctive — It is vital that every student be present.",
        "If she were here, she would agree.",
        "Were I in your place, I would decline.",
        "Subjunctive — They requested that the fee be reduced.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Subjunctive — It is vital that every student be present..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "150-fb-1",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation: "Tam cümle: Fixed Subjunctive.",
    },
    {
      id: "150-fb-2",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is vital that every student be present.",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-fb-3",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Were I in your place, I would _____.",
      answer: "decline",
      acceptedAnswers: ["decline", "DECLINE"],
      explanation: "Tam cümle: Were I in your place, I would decline..",
    },
    {
      id: "150-fb-4",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If she were here, she would _____.",
      answer: "agree",
      acceptedAnswers: ["agree"],
      explanation: "Tam cümle: If she were here, she would agree..",
    },
    {
      id: "150-fb-5",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The rules require that all guests be _____.",
      answer: "escorted",
      acceptedAnswers: ["escorted"],
      explanation: "Tam cümle: The rules require that all guests be escorted..",
    },
    {
      id: "150-fb-6",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ That He Be",
      answer: "Suggest",
      acceptedAnswers: ["Suggest"],
      explanation: "Tam cümle: Suggest That He Be.",
    },
    {
      id: "150-fb-7",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation: "Tam cümle: Fixed Subjunctive.",
    },
    {
      id: "150-fb-8",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is vital that every student be present.",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-fb-9",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Were I in your place, I would _____.",
      answer: "decline",
      acceptedAnswers: ["decline", "DECLINE"],
      explanation: "Tam cümle: Were I in your place, I would decline..",
    },
    {
      id: "150-fb-10",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If she were _____, she would agree.",
      answer: "here",
      acceptedAnswers: ["here"],
      explanation: "Tam cümle: If she were here, she would agree..",
    },
    {
      id: "150-fb-11",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: _____ That He Be",
      answer: "Suggest",
      acceptedAnswers: ["Suggest"],
      explanation: "Tam cümle: Suggest That He Be.",
    },
    {
      id: "150-fb-12",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Subjunctive — It is _____ that every student be present.",
      answer: "vital",
      acceptedAnswers: ["vital", "VITAL"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-fb-13",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation: "Tam cümle: Fixed Subjunctive.",
    },
    {
      id: "150-fb-14",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is vital that every student be present.",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-fb-15",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Were I in your place, I would _____.",
      answer: "decline",
      acceptedAnswers: ["decline", "DECLINE"],
      explanation: "Tam cümle: Were I in your place, I would decline..",
    },
    {
      id: "150-fb-16",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If she were here, she would _____.",
      answer: "agree",
      acceptedAnswers: ["agree"],
      explanation: "Tam cümle: If she were here, she would agree..",
    },
    {
      id: "150-fb-17",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Subjunctive — It is _____ that every student be present.",
      answer: "vital",
      acceptedAnswers: ["vital", "VITAL"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-fb-18",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Subjunctive — They _____ that the fee be reduced.",
      answer: "requested",
      acceptedAnswers: ["requested"],
      explanation:
        "Tam cümle: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-fb-19",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation: "Tam cümle: Fixed Subjunctive.",
    },
    {
      id: "150-fb-20",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is vital that every student be present.",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-fb-21",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Were I in your place, I would _____.",
      answer: "decline",
      acceptedAnswers: ["decline", "DECLINE"],
      explanation: "Tam cümle: Were I in your place, I would decline..",
    },
    {
      id: "150-fb-22",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If she were _____, she would agree.",
      answer: "here",
      acceptedAnswers: ["here"],
      explanation: "Tam cümle: If she were here, she would agree..",
    },
    {
      id: "150-fb-23",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Subjunctive — They requested that the _____ be reduced.",
      answer: "fee",
      acceptedAnswers: ["fee"],
      explanation:
        "Tam cümle: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-fb-24",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: It is essential that he be informed _____.",
      answer: "immediately",
      acceptedAnswers: ["immediately", "IMMEDIATELY"],
      explanation:
        "Tam cümle: It is essential that he be informed immediately..",
    },
    {
      id: "150-fb-25",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation: "Tam cümle: Fixed Subjunctive.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "150-tf-1",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — It is vital that every student be present." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Her öğrencinin hazır bulunması şarttır..",
    },
    {
      id: "150-tf-2",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ücretin düşürülmesini talep ettiler.".',
    },
    {
      id: "150-tf-3",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi "Senin yerinde olsam reddederdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Senin yerinde olsam reddederdim..",
    },
    {
      id: "150-tf-4",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Burada olsaydı kabul ederdi.".',
    },
    {
      id: "150-tf-5",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is essential that he be informed immediately." ifadesinin Türkçesi "Derhal bilgilendirilmesi şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Derhal bilgilendirilmesi şarttır..",
    },
    {
      id: "150-tf-6",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"The rules require that all guests be escorted." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kurallar tüm konukların refakat edilmesini gerektirir.".',
    },
    {
      id: "150-tf-7",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — It is vital that every student be present." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Her öğrencinin hazır bulunması şarttır..",
    },
    {
      id: "150-tf-8",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ücretin düşürülmesini talep ettiler.".',
    },
    {
      id: "150-tf-9",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi "Senin yerinde olsam reddederdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Senin yerinde olsam reddederdim..",
    },
    {
      id: "150-tf-10",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Burada olsaydı kabul ederdi.".',
    },
    {
      id: "150-tf-11",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is essential that he be informed immediately." ifadesinin Türkçesi "Derhal bilgilendirilmesi şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Derhal bilgilendirilmesi şarttır..",
    },
    {
      id: "150-tf-12",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"The rules require that all guests be escorted." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kurallar tüm konukların refakat edilmesini gerektirir.".',
    },
    {
      id: "150-tf-13",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — It is vital that every student be present." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Her öğrencinin hazır bulunması şarttır..",
    },
    {
      id: "150-tf-14",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ücretin düşürülmesini talep ettiler.".',
    },
    {
      id: "150-tf-15",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi "Senin yerinde olsam reddederdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Senin yerinde olsam reddederdim..",
    },
    {
      id: "150-tf-16",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Burada olsaydı kabul ederdi.".',
    },
    {
      id: "150-tf-17",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is essential that he be informed immediately." ifadesinin Türkçesi "Derhal bilgilendirilmesi şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Derhal bilgilendirilmesi şarttır..",
    },
    {
      id: "150-tf-18",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"The rules require that all guests be escorted." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kurallar tüm konukların refakat edilmesini gerektirir.".',
    },
    {
      id: "150-tf-19",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — It is vital that every student be present." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Her öğrencinin hazır bulunması şarttır..",
    },
    {
      id: "150-tf-20",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ücretin düşürülmesini talep ettiler.".',
    },
    {
      id: "150-tf-21",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi "Senin yerinde olsam reddederdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Senin yerinde olsam reddederdim..",
    },
    {
      id: "150-tf-22",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Burada olsaydı kabul ederdi.".',
    },
    {
      id: "150-tf-23",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is essential that he be informed immediately." ifadesinin Türkçesi "Derhal bilgilendirilmesi şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Derhal bilgilendirilmesi şarttır..",
    },
    {
      id: "150-tf-24",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"The rules require that all guests be escorted." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Kurallar tüm konukların refakat edilmesini gerektirir.".',
    },
    {
      id: "150-tf-25",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — It is vital that every student be present." ifadesinin Türkçesi "Her öğrencinin hazır bulunması şarttır.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Her öğrencinin hazır bulunması şarttır..",
    },
  ],
  exercisesMatching: [
    {
      id: "150-match-1",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Subjunctive — It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "were",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "150-match-2",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Subjunctive — They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "be",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
    {
      id: "150-match-3",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "were",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "be",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
      ],
    },
    {
      id: "150-match-4",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "be",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Subjunctive",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
      ],
    },
    {
      id: "150-match-5",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "be",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Subjunctive — It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
      ],
    },
    {
      id: "150-match-6",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Subjunctive",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive — They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "150-match-7",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Subjunctive — It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "were",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "150-match-8",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Subjunctive — They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "be",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
    {
      id: "150-match-9",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "were",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "be",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
      ],
    },
    {
      id: "150-match-10",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "be",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Subjunctive",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
      ],
    },
    {
      id: "150-match-11",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "be",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Subjunctive — It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
      ],
    },
    {
      id: "150-match-12",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The rules require that all guests be escorted.",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
        {
          left: "Subjunctive",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive — They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were",
          right: "Senin yerinde olsam reddederdim.",
        },
      ],
    },
    {
      id: "150-match-13",
      subtopicId: "150-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Subjunctive — It is vital that every student be present.",
          right: "Her öğrencinin hazır bulunması şarttır.",
        },
        {
          left: "Subjunctive",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "were",
          right: "Burada olsaydı kabul ederdi.",
        },
      ],
    },
    {
      id: "150-match-14",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Subjunctive — They requested that the fee be reduced.",
          right: "Ücretin düşürülmesini talep ettiler.",
        },
        {
          left: "Were",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "If she were here, she would agree.",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "be",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
      ],
    },
    {
      id: "150-match-15",
      subtopicId: "150-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Were I in your place, I would decline.",
          right: "Senin yerinde olsam reddederdim.",
        },
        {
          left: "were",
          right: "Burada olsaydı kabul ederdi.",
        },
        {
          left: "It is essential that he be informed immediately.",
          right: "Derhal bilgilendirilmesi şarttır.",
        },
        {
          left: "be",
          right: "Kurallar tüm konukların refakat edilmesini gerektirir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "150-cw-1",
      subtopicId: "150-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Her öğrencinin hazır bulunması şarttır." karşılığındaki kelime',
          answer: "SUBJUNCTIVE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Her öğrencinin hazır bulunması şarttır." karşılığındaki kelime',
          answer: "VITAL",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Her öğrencinin hazır bulunması şarttır." karşılığındaki kelime',
          answer: "EVERY",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Her öğrencinin hazır bulunması şarttır." karşılığındaki kelime',
          answer: "STUDENT",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Her öğrencinin hazır bulunması şarttır." karşılığındaki kelime',
          answer: "PRESENT",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Ücretin düşürülmesini talep ettiler." karşılığındaki kelime',
          answer: "REQUESTED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Ücretin düşürülmesini talep ettiler." karşılığındaki kelime',
          answer: "FEE",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Ücretin düşürülmesini talep ettiler." karşılığındaki kelime',
          answer: "REDUCED",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Senin yerinde olsam reddederdim." karşılığındaki kelime',
          answer: "PLACE",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Senin yerinde olsam reddederdim." karşılığındaki kelime',
          answer: "WOULD",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Senin yerinde olsam reddederdim." karşılığındaki kelime',
          answer: "DECLINE",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Burada olsaydı kabul ederdi." karşılığındaki kelime',
          answer: "IF",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Burada olsaydı kabul ederdi." karşılığındaki kelime',
          answer: "HERE",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Burada olsaydı kabul ederdi." karşılığındaki kelime',
          answer: "AGREE",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Derhal bilgilendirilmesi şarttır." karşılığındaki kelime',
          answer: "ESSENTIAL",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "150-listen-1",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Subjunctive — It is vital that every student be present.",
      answer: "Subjunctive — It is vital that every student be present.",
      acceptedAnswers: [
        "Subjunctive — It is vital that every student be present.",
        "subjunctive — it is vital that every student be present.",
        "Subjunctive — It is vital that every student be present",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-listen-2",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Subjunctive — They requested that the fee be reduced.",
      answer: "Subjunctive — They requested that the fee be reduced.",
      acceptedAnswers: [
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — They requested that the fee be reduced",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-listen-3",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Were",
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation: "Duyulan ifade: Were.",
    },
    {
      id: "150-listen-4",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If she were here, she would agree.",
      answer: "If she were here, she would agree.",
      acceptedAnswers: [
        "If she were here, she would agree.",
        "if she were here, she would agree.",
        "If she were here, she would agree",
      ],
      explanation: "Duyulan ifade: If she were here, she would agree..",
    },
    {
      id: "150-listen-5",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It is essential that he be informed immediately.",
      answer: "It is essential that he be informed immediately.",
      acceptedAnswers: [
        "It is essential that he be informed immediately.",
        "it is essential that he be informed immediately.",
        "It is essential that he be informed immediately",
      ],
      explanation:
        "Duyulan ifade: It is essential that he be informed immediately..",
    },
    {
      id: "150-listen-6",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "be",
      answer: "be",
      acceptedAnswers: ["be"],
      explanation: "Duyulan ifade: be.",
    },
    {
      id: "150-listen-7",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Subjunctive — It is vital that every student be present.",
      answer: "Subjunctive — It is vital that every student be present.",
      acceptedAnswers: [
        "Subjunctive — It is vital that every student be present.",
        "subjunctive — it is vital that every student be present.",
        "Subjunctive — It is vital that every student be present",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-listen-8",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Subjunctive — They requested that the fee be reduced.",
      answer: "Subjunctive — They requested that the fee be reduced.",
      acceptedAnswers: [
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — They requested that the fee be reduced",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-listen-9",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Were",
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation: "Duyulan ifade: Were.",
    },
    {
      id: "150-listen-10",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If she were here, she would agree.",
      answer: "If she were here, she would agree.",
      acceptedAnswers: [
        "If she were here, she would agree.",
        "if she were here, she would agree.",
        "If she were here, she would agree",
      ],
      explanation: "Duyulan ifade: If she were here, she would agree..",
    },
    {
      id: "150-listen-11",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It is essential that he be informed immediately.",
      answer: "It is essential that he be informed immediately.",
      acceptedAnswers: [
        "It is essential that he be informed immediately.",
        "it is essential that he be informed immediately.",
        "It is essential that he be informed immediately",
      ],
      explanation:
        "Duyulan ifade: It is essential that he be informed immediately..",
    },
    {
      id: "150-listen-12",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "be",
      answer: "be",
      acceptedAnswers: ["be"],
      explanation: "Duyulan ifade: be.",
    },
    {
      id: "150-listen-13",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Subjunctive — It is vital that every student be present.",
      answer: "Subjunctive — It is vital that every student be present.",
      acceptedAnswers: [
        "Subjunctive — It is vital that every student be present.",
        "subjunctive — it is vital that every student be present.",
        "Subjunctive — It is vital that every student be present",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-listen-14",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Subjunctive — They requested that the fee be reduced.",
      answer: "Subjunctive — They requested that the fee be reduced.",
      acceptedAnswers: [
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — They requested that the fee be reduced",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-listen-15",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Were",
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation: "Duyulan ifade: Were.",
    },
    {
      id: "150-listen-16",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If she were here, she would agree.",
      answer: "If she were here, she would agree.",
      acceptedAnswers: [
        "If she were here, she would agree.",
        "if she were here, she would agree.",
        "If she were here, she would agree",
      ],
      explanation: "Duyulan ifade: If she were here, she would agree..",
    },
    {
      id: "150-listen-17",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It is essential that he be informed immediately.",
      answer: "It is essential that he be informed immediately.",
      acceptedAnswers: [
        "It is essential that he be informed immediately.",
        "it is essential that he be informed immediately.",
        "It is essential that he be informed immediately",
      ],
      explanation:
        "Duyulan ifade: It is essential that he be informed immediately..",
    },
    {
      id: "150-listen-18",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "be",
      answer: "be",
      acceptedAnswers: ["be"],
      explanation: "Duyulan ifade: be.",
    },
    {
      id: "150-listen-19",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Subjunctive — It is vital that every student be present.",
      answer: "Subjunctive — It is vital that every student be present.",
      acceptedAnswers: [
        "Subjunctive — It is vital that every student be present.",
        "subjunctive — it is vital that every student be present.",
        "Subjunctive — It is vital that every student be present",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "150-listen-20",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Subjunctive — They requested that the fee be reduced.",
      answer: "Subjunctive — They requested that the fee be reduced.",
      acceptedAnswers: [
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — They requested that the fee be reduced",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "150-listen-21",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Were",
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation: "Duyulan ifade: Were.",
    },
    {
      id: "150-listen-22",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If she were here, she would agree.",
      answer: "If she were here, she would agree.",
      acceptedAnswers: [
        "If she were here, she would agree.",
        "if she were here, she would agree.",
        "If she were here, she would agree",
      ],
      explanation: "Duyulan ifade: If she were here, she would agree..",
    },
    {
      id: "150-listen-23",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It is essential that he be informed immediately.",
      answer: "It is essential that he be informed immediately.",
      acceptedAnswers: [
        "It is essential that he be informed immediately.",
        "it is essential that he be informed immediately.",
        "It is essential that he be informed immediately",
      ],
      explanation:
        "Duyulan ifade: It is essential that he be informed immediately..",
    },
    {
      id: "150-listen-24",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "be",
      answer: "be",
      acceptedAnswers: ["be"],
      explanation: "Duyulan ifade: be.",
    },
    {
      id: "150-listen-25",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Subjunctive — It is vital that every student be present.",
      answer: "Subjunctive — It is vital that every student be present.",
      acceptedAnswers: [
        "Subjunctive — It is vital that every student be present.",
        "subjunctive — it is vital that every student be present.",
        "Subjunctive — It is vital that every student be present",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — It is vital that every student be present..",
    },
  ],
  quiz: [
    {
      id: "quiz-150-mc-1",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Burada olsaydı kabul ederdi." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The rules require that all guests be escorted.",
        "It is essential that he be informed immediately.",
        "Subjunctive — It is vital that every student be present.",
        "If she were here, she would agree.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: If she were here, she would agree..",
    },
    {
      id: "quiz-150-mc-2",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Derhal bilgilendirilmesi şarttır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If she were here, she would agree.",
        "It is essential that he be informed immediately.",
        "The rules require that all guests be escorted.",
        "Subjunctive — It is vital that every student be present.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: It is essential that he be informed immediately..",
    },
    {
      id: "quiz-150-mc-3",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Kurallar tüm konukların refakat edilmesini gerektirir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The rules require that all guests be escorted.",
        "If she were here, she would agree.",
        "Subjunctive — It is vital that every student be present.",
        "It is essential that he be informed immediately.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: The rules require that all guests be escorted..",
    },
    {
      id: "quiz-150-mc-4",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Her öğrencinin hazır bulunması şarttır." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The rules require that all guests be escorted.",
        "Subjunctive — It is vital that every student be present.",
        "If she were here, she would agree.",
        "It is essential that he be informed immediately.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "quiz-150-mc-5",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Ücretin düşürülmesini talep ettiler." ifadesinin İngilizcesi hangisidir?',
      options: [
        "It is essential that he be informed immediately.",
        "The rules require that all guests be escorted.",
        "Subjunctive — They requested that the fee be reduced.",
        "If she were here, she would agree.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "quiz-150-mc-6",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt:
        '"Senin yerinde olsam reddederdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "If she were here, she would agree.",
        "It is essential that he be informed immediately.",
        "The rules require that all guests be escorted.",
        "Were I in your place, I would decline.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Were I in your place, I would decline..",
    },
    {
      id: "quiz-150-mc-7",
      subtopicId: "150-1",
      type: "multiple_choice",
      prompt: '"If she were here, she would agree." ne demektir?',
      options: [
        "Burada olsaydı kabul ederdi.",
        "Derhal bilgilendirilmesi şarttır.",
        "Kurallar tüm konukların refakat edilmesini gerektirir.",
        "Her öğrencinin hazır bulunması şarttır.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Burada olsaydı kabul ederdi..",
    },
    {
      id: "quiz-150-fb-1",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Were I in your _____, I would decline.",
      answer: "place",
      acceptedAnswers: ["place"],
      explanation: "Tam cümle: Were I in your place, I would decline..",
    },
    {
      id: "quiz-150-fb-2",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Subjunctive — It is _____ that every student be present.",
      answer: "vital",
      acceptedAnswers: ["vital", "VITAL"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "quiz-150-fb-3",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Subjunctive — They requested that the _____ be reduced.",
      answer: "fee",
      acceptedAnswers: ["fee"],
      explanation:
        "Tam cümle: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "quiz-150-fb-4",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: Fixed _____",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation: "Tam cümle: Fixed Subjunctive.",
    },
    {
      id: "quiz-150-fb-5",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ — It is vital that every student be present.",
      answer: "Subjunctive",
      acceptedAnswers: ["Subjunctive", "SUBJUNCTIVE"],
      explanation:
        "Tam cümle: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "quiz-150-fb-6",
      subtopicId: "150-1",
      type: "fill_blank",
      prompt: "Cümledeki boşluğu tamamla: If she were _____, she would agree.",
      answer: "here",
      acceptedAnswers: ["here"],
      explanation: "Tam cümle: If she were here, she would agree..",
    },
    {
      id: "quiz-150-tf-1",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"If she were here, she would agree." ifadesinin Türkçesi "Burada olsaydı kabul ederdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Burada olsaydı kabul ederdi..",
    },
    {
      id: "quiz-150-tf-2",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"It is essential that he be informed immediately." ifadesinin Türkçesi "Burada olsaydı kabul ederdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Derhal bilgilendirilmesi şarttır.".',
    },
    {
      id: "quiz-150-tf-3",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"The rules require that all guests be escorted." ifadesinin Türkçesi "Kurallar tüm konukların refakat edilmesini gerektirir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Kurallar tüm konukların refakat edilmesini gerektirir..",
    },
    {
      id: "quiz-150-tf-4",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — It is vital that every student be present." ifadesinin Türkçesi "Burada olsaydı kabul ederdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Her öğrencinin hazır bulunması şarttır.".',
    },
    {
      id: "quiz-150-tf-5",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Subjunctive — They requested that the fee be reduced." ifadesinin Türkçesi "Ücretin düşürülmesini talep ettiler.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Bu eşleşme doğru: Ücretin düşürülmesini talep ettiler..",
    },
    {
      id: "quiz-150-tf-6",
      subtopicId: "150-1",
      type: "true_false",
      prompt:
        '"Were I in your place, I would decline." ifadesinin Türkçesi "Burada olsaydı kabul ederdi.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Senin yerinde olsam reddederdim.".',
    },
    {
      id: "quiz-150-listen-1",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "If she were here, she would agree.",
      answer: "If she were here, she would agree.",
      acceptedAnswers: [
        "If she were here, she would agree.",
        "if she were here, she would agree.",
        "If she were here, she would agree",
      ],
      explanation: "Duyulan ifade: If she were here, she would agree..",
    },
    {
      id: "quiz-150-listen-2",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "It is essential that he be informed immediately.",
      answer: "It is essential that he be informed immediately.",
      acceptedAnswers: [
        "It is essential that he be informed immediately.",
        "it is essential that he be informed immediately.",
        "It is essential that he be informed immediately",
      ],
      explanation:
        "Duyulan ifade: It is essential that he be informed immediately..",
    },
    {
      id: "quiz-150-listen-3",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "be",
      answer: "be",
      acceptedAnswers: ["be"],
      explanation: "Duyulan ifade: be.",
    },
    {
      id: "quiz-150-listen-4",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Subjunctive — It is vital that every student be present.",
      answer: "Subjunctive — It is vital that every student be present.",
      acceptedAnswers: [
        "Subjunctive — It is vital that every student be present.",
        "subjunctive — it is vital that every student be present.",
        "Subjunctive — It is vital that every student be present",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — It is vital that every student be present..",
    },
    {
      id: "quiz-150-listen-5",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Subjunctive — They requested that the fee be reduced.",
      answer: "Subjunctive — They requested that the fee be reduced.",
      acceptedAnswers: [
        "Subjunctive — They requested that the fee be reduced.",
        "Subjunctive — They requested that the fee be reduced",
      ],
      explanation:
        "Duyulan ifade: Subjunctive — They requested that the fee be reduced..",
    },
    {
      id: "quiz-150-listen-6",
      subtopicId: "150-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "Were",
      answer: "Were",
      acceptedAnswers: ["Were"],
      explanation: "Duyulan ifade: Were.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Subjunctive bölümünü pekiştiren quiz. Başarılar.",
};
