import type { TopicContent } from "@/data/grammar/types";

export const topicContent196: TopicContent = {
  topicId: "196",
  level: "C2",
  title: "İleri Bilgi Yapısı",
  titleEng: "Advanced Information Structure",
  titleEx: "Given, New, Topic, Focus",
  intro:
    "Bu bölümde **İleri Bilgi Yapısı** bölümünde **\\Given\\**, **\\New\\**, **\\Topic\\** ve **\\Focus\\** yapılarını kullanarak verilen–yeni bilgi ve odak düzenini öğreneceksin.",
  lesson: {
    parts: [
      {
        id: "196-1",
        title: "İleri Bilgi Yapısı",
        titleEn: "Advanced Information Structure",
        paragraphs: [
          "**İleri Bilgi Yapısı** ****\\Given\\**, **\\New\\**, **\\Topic\\**, **\\Focus\\**** dinleyicinin bildiği ve yeni bilgiyi ayırır.",
          "**\\Given\\** ve **\\New\\** bilgi sırası cümle sonunda yeni bilgiyle biter ( **\\End-Focus\\** ). **\\Focus\\** ve **\\Prominence\\** vurgu araçlarıyla birleşir.",
          "**\\Theme\\** cümle başında konuyu sabitler; Türkçe SOV akışıyla karşılaştır.",
          "Aynı olayı iki cümleyle ver: birinde **\\Given\\** önce, diğerinde **\\new\\** bilgi sonda.",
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
            en: "\\Given\\ the risks, we postponed launch.",
            tr: "Riskler göz önüne alındığında lansmanı erteledik.",
            note: "Given",
          },
          {
            en: "\\Given\\ what you said, I changed my mind.",
            tr: "Söylediklerine göre fikrimi değiştirdim.",
            note: "Given",
          },
          {
            en: "Place \\new\\ information after given information.",
            tr: "Yeni bilgiyi verilen bilgiden sonra koy.",
            note: "New",
          },
          {
            en: "The last stress often falls on \\new\\ words.",
            tr: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
            note: "New",
          },
          {
            en: "As for the \\topic\\ of fees, we will decide later.",
            tr: "Ücret konusuna gelince sonra karar vereceğiz.",
            note: "Topic",
          },
          {
            en: "The main \\topic\\ kept shifting during the debate.",
            tr: "Ana konu tartışma boyunca sürekli değişti.",
            note: "Topic",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "196-mc-1",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Riskler göz önüne alındığında lansmanı erteledik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Place new information after given information.",
        "The last stress often falls on new words.",
        "Given what you said, I changed my mind.",
        "Given the risks, we postponed launch.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Given the risks, we postponed launch..",
    },
    {
      id: "196-mc-2",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Söylediklerine göre fikrimi değiştirdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Given what you said, I changed my mind.",
        "Place new information after given information.",
        "Given the risks, we postponed launch.",
        "The last stress often falls on new words.",
      ],
      correctIndex: 0,
      explanation: "Doğru İngilizce: Given what you said, I changed my mind..",
    },
    {
      id: "196-mc-3",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bilgiyi verilen bilgiden sonra koy." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The last stress often falls on new words.",
        "Given the risks, we postponed launch.",
        "Place new information after given information.",
        "Given what you said, I changed my mind.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Place new information after given information..",
    },
    {
      id: "196-mc-4",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Son vurgu çoğu zaman yeni sözcüklerdedir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The last stress often falls on new words.",
        "Place new information after given information.",
        "Given what you said, I changed my mind.",
        "Given the risks, we postponed launch.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: The last stress often falls on new words..",
    },
    {
      id: "196-mc-5",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Ücret konusuna gelince sonra karar vereceğiz." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Place new information after given information.",
        "As for the topic of fees, we will decide later.",
        "Given what you said, I changed my mind.",
        "Given the risks, we postponed launch.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-mc-6",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Ana konu tartışma boyunca sürekli değişti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Place new information after given information.",
        "Given what you said, I changed my mind.",
        "Given the risks, we postponed launch.",
        "The main topic kept shifting during the debate.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: The main topic kept shifting during the debate..",
    },
    {
      id: "196-mc-7",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"Given the risks, we postponed launch." ne demektir?',
      options: [
        "Söylediklerine göre fikrimi değiştirdim.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Riskler göz önüne alındığında lansmanı erteledik..",
    },
    {
      id: "196-mc-8",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"Given what you said, I changed my mind." ne demektir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Söylediklerine göre fikrimi değiştirdim..",
    },
    {
      id: "196-mc-9",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"Place new information after given information." ne demektir?',
      options: [
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Yeni bilgiyi verilen bilgiden sonra koy..",
    },
    {
      id: "196-mc-10",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"The last stress often falls on new words." ne demektir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Son vurgu çoğu zaman yeni sözcüklerdedir..",
    },
    {
      id: "196-mc-11",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"As for the topic of fees, we will decide later." ne demektir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru Türkçe: Ücret konusuna gelince sonra karar vereceğiz..",
    },
    {
      id: "196-mc-12",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"The main topic kept shifting during the debate." ne demektir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Söylediklerine göre fikrimi değiştirdim.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Ana konu tartışma boyunca sürekli değişti..",
    },
    {
      id: "196-mc-13",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Riskler göz önüne alındığında lansmanı erteledik." için doğru İngilizce hangisi?',
      options: [
        "Place new information after given information.",
        "Given the risks, we postponed launch.",
        "Given what you said, I changed my mind.",
        "The last stress often falls on new words.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Given the risks, we postponed launch..",
    },
    {
      id: "196-mc-14",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Söylediklerine göre fikrimi değiştirdim." için doğru İngilizce hangisi?',
      options: [
        "The last stress often falls on new words.",
        "Given the risks, we postponed launch.",
        "Place new information after given information.",
        "Given what you said, I changed my mind.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Given what you said, I changed my mind..",
    },
    {
      id: "196-mc-15",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bilgiyi verilen bilgiden sonra koy." için doğru İngilizce hangisi?',
      options: [
        "Given the risks, we postponed launch.",
        "The last stress often falls on new words.",
        "Place new information after given information.",
        "Given what you said, I changed my mind.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: Place new information after given information..",
    },
    {
      id: "196-mc-16",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Son vurgu çoğu zaman yeni sözcüklerdedir." için doğru İngilizce hangisi?',
      options: [
        "The last stress often falls on new words.",
        "Given what you said, I changed my mind.",
        "Given the risks, we postponed launch.",
        "Place new information after given information.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: The last stress often falls on new words..",
    },
    {
      id: "196-mc-17",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Ücret konusuna gelince sonra karar vereceğiz." için doğru İngilizce hangisi?',
      options: [
        "Given what you said, I changed my mind.",
        "Place new information after given information.",
        "Given the risks, we postponed launch.",
        "As for the topic of fees, we will decide later.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-mc-18",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Ana konu tartışma boyunca sürekli değişti." için doğru İngilizce hangisi?',
      options: [
        "Place new information after given information.",
        "Given the risks, we postponed launch.",
        "Given what you said, I changed my mind.",
        "The main topic kept shifting during the debate.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru İngilizce: The main topic kept shifting during the debate..",
    },
    {
      id: "196-mc-19",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Given the risks, we postponed launch." için Türkçesi hangisidir?',
      options: [
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru Türkçe: Riskler göz önüne alındığında lansmanı erteledik..",
    },
    {
      id: "196-mc-20",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Given what you said, I changed my mind." için Türkçesi hangisidir?',
      options: [
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 1,
      explanation: "Doğru Türkçe: Söylediklerine göre fikrimi değiştirdim..",
    },
    {
      id: "196-mc-21",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Place new information after given information." için Türkçesi hangisidir?',
      options: [
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
      ],
      correctIndex: 3,
      explanation: "Doğru Türkçe: Yeni bilgiyi verilen bilgiden sonra koy..",
    },
    {
      id: "196-mc-22",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"The last stress often falls on new words." için Türkçesi hangisidir?',
      options: [
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
      ],
      correctIndex: 0,
      explanation: "Doğru Türkçe: Son vurgu çoğu zaman yeni sözcüklerdedir..",
    },
    {
      id: "196-mc-23",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"As for the topic of fees, we will decide later." için Türkçesi hangisidir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Söylediklerine göre fikrimi değiştirdim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru Türkçe: Ücret konusuna gelince sonra karar vereceğiz..",
    },
    {
      id: "196-mc-24",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"The main topic kept shifting during the debate." için Türkçesi hangisidir?',
      options: [
        "Söylediklerine göre fikrimi değiştirdim.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Ana konu tartışma boyunca sürekli değişti..",
    },
    {
      id: "196-mc-25",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Riskler göz önüne alındığında lansmanı erteledik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The last stress often falls on new words.",
        "Place new information after given information.",
        "Given the risks, we postponed launch.",
        "Given what you said, I changed my mind.",
      ],
      correctIndex: 2,
      explanation: "Doğru İngilizce: Given the risks, we postponed launch..",
    },
  ],
  exercisesFillBlank: [
    {
      id: "196-fb-1",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ the risks, we postponed launch.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given the risks, we postponed launch..",
    },
    {
      id: "196-fb-2",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ what you said, I changed my mind.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given what you said, I changed my mind..",
    },
    {
      id: "196-fb-3",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ information after given information.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: Place new information after given information..",
    },
    {
      id: "196-fb-4",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The last stress often falls on _____ words.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: The last stress often falls on new words..",
    },
    {
      id: "196-fb-5",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: As for the _____ of fees, we will decide later.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-fb-6",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The main _____ kept shifting during the debate.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: The main topic kept shifting during the debate..",
    },
    {
      id: "196-fb-7",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ the risks, we postponed launch.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given the risks, we postponed launch..",
    },
    {
      id: "196-fb-8",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ what you said, I changed my mind.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given what you said, I changed my mind..",
    },
    {
      id: "196-fb-9",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ information after given information.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: Place new information after given information..",
    },
    {
      id: "196-fb-10",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The last stress often falls on _____ words.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: The last stress often falls on new words..",
    },
    {
      id: "196-fb-11",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: As for the _____ of fees, we will decide later.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-fb-12",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The main _____ kept shifting during the debate.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: The main topic kept shifting during the debate..",
    },
    {
      id: "196-fb-13",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ the risks, we postponed launch.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given the risks, we postponed launch..",
    },
    {
      id: "196-fb-14",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ what you said, I changed my mind.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given what you said, I changed my mind..",
    },
    {
      id: "196-fb-15",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ information after given information.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: Place new information after given information..",
    },
    {
      id: "196-fb-16",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The last stress often falls on _____ words.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: The last stress often falls on new words..",
    },
    {
      id: "196-fb-17",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: As for the _____ of fees, we will decide later.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-fb-18",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The main _____ kept shifting during the debate.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: The main topic kept shifting during the debate..",
    },
    {
      id: "196-fb-19",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ the risks, we postponed launch.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given the risks, we postponed launch..",
    },
    {
      id: "196-fb-20",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ what you said, I changed my mind.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given what you said, I changed my mind..",
    },
    {
      id: "196-fb-21",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ information after given information.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: Place new information after given information..",
    },
    {
      id: "196-fb-22",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The last stress often falls on _____ words.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: The last stress often falls on new words..",
    },
    {
      id: "196-fb-23",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: As for the _____ of fees, we will decide later.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-fb-24",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The main _____ kept shifting during the debate.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: The main topic kept shifting during the debate..",
    },
    {
      id: "196-fb-25",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ the risks, we postponed launch.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given the risks, we postponed launch..",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "196-tf-1",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Riskler göz önüne alındığında lansmanı erteledik..",
    },
    {
      id: "196-tf-2",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given what you said, I changed my mind." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Söylediklerine göre fikrimi değiştirdim.".',
    },
    {
      id: "196-tf-3",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Place new information after given information." ifadesinin Türkçesi "Yeni bilgiyi verilen bilgiden sonra koy.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yeni bilgiyi verilen bilgiden sonra koy..",
    },
    {
      id: "196-tf-4",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The last stress often falls on new words." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
    },
    {
      id: "196-tf-5",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi "Ücret konusuna gelince sonra karar vereceğiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ücret konusuna gelince sonra karar vereceğiz..",
    },
    {
      id: "196-tf-6",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ana konu tartışma boyunca sürekli değişti.".',
    },
    {
      id: "196-tf-7",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Riskler göz önüne alındığında lansmanı erteledik..",
    },
    {
      id: "196-tf-8",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given what you said, I changed my mind." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Söylediklerine göre fikrimi değiştirdim.".',
    },
    {
      id: "196-tf-9",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Place new information after given information." ifadesinin Türkçesi "Yeni bilgiyi verilen bilgiden sonra koy.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yeni bilgiyi verilen bilgiden sonra koy..",
    },
    {
      id: "196-tf-10",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The last stress often falls on new words." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
    },
    {
      id: "196-tf-11",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi "Ücret konusuna gelince sonra karar vereceğiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ücret konusuna gelince sonra karar vereceğiz..",
    },
    {
      id: "196-tf-12",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ana konu tartışma boyunca sürekli değişti.".',
    },
    {
      id: "196-tf-13",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Riskler göz önüne alındığında lansmanı erteledik..",
    },
    {
      id: "196-tf-14",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given what you said, I changed my mind." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Söylediklerine göre fikrimi değiştirdim.".',
    },
    {
      id: "196-tf-15",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Place new information after given information." ifadesinin Türkçesi "Yeni bilgiyi verilen bilgiden sonra koy.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yeni bilgiyi verilen bilgiden sonra koy..",
    },
    {
      id: "196-tf-16",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The last stress often falls on new words." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
    },
    {
      id: "196-tf-17",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi "Ücret konusuna gelince sonra karar vereceğiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ücret konusuna gelince sonra karar vereceğiz..",
    },
    {
      id: "196-tf-18",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ana konu tartışma boyunca sürekli değişti.".',
    },
    {
      id: "196-tf-19",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Riskler göz önüne alındığında lansmanı erteledik..",
    },
    {
      id: "196-tf-20",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given what you said, I changed my mind." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Söylediklerine göre fikrimi değiştirdim.".',
    },
    {
      id: "196-tf-21",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Place new information after given information." ifadesinin Türkçesi "Yeni bilgiyi verilen bilgiden sonra koy.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Yeni bilgiyi verilen bilgiden sonra koy..",
    },
    {
      id: "196-tf-22",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The last stress often falls on new words." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
    },
    {
      id: "196-tf-23",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi "Ücret konusuna gelince sonra karar vereceğiz.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ücret konusuna gelince sonra karar vereceğiz..",
    },
    {
      id: "196-tf-24",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Ana konu tartışma boyunca sürekli değişti.".',
    },
    {
      id: "196-tf-25",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi "Riskler göz önüne alındığında lansmanı erteledik.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Riskler göz önüne alındığında lansmanı erteledik..",
    },
  ],
  exercisesMatching: [
    {
      id: "196-match-1",
      subtopicId: "196-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "new",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
      ],
    },
    {
      id: "196-match-2",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "new",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "topic",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
      ],
    },
    {
      id: "196-match-3",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "new",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "topic",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
    {
      id: "196-match-4",
      subtopicId: "196-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "topic",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
      ],
    },
    {
      id: "196-match-5",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "topic",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
      ],
    },
    {
      id: "196-match-6",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "new",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
      ],
    },
    {
      id: "196-match-7",
      subtopicId: "196-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "new",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
      ],
    },
    {
      id: "196-match-8",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "new",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "topic",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
      ],
    },
    {
      id: "196-match-9",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "new",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "topic",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
    {
      id: "196-match-10",
      subtopicId: "196-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "topic",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
      ],
    },
    {
      id: "196-match-11",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "topic",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
      ],
    },
    {
      id: "196-match-12",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "new",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
      ],
    },
    {
      id: "196-match-13",
      subtopicId: "196-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "new",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
      ],
    },
    {
      id: "196-match-14",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Soldaki kalıbı sağdaki anlamıyla eşleştir.",
      pairs: [
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "new",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "topic",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
      ],
    },
    {
      id: "196-match-15",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "new",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "topic",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "196-cw-1",
      subtopicId: "196-1",
      type: "crossword",
      rows: 15,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '"Riskler göz önüne alındığında lansmanı erteledik." karşılığındaki kelime',
          answer: "GIVEN",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '"Riskler göz önüne alındığında lansmanı erteledik." karşılığındaki kelime',
          answer: "RISKS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '"Riskler göz önüne alındığında lansmanı erteledik." karşılığındaki kelime',
          answer: "POSTPONED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: '"Riskler göz önüne alındığında lansmanı erteledik." karşılığındaki kelime',
          answer: "LAUNCH",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: '"Söylediklerine göre fikrimi değiştirdim." karşılığındaki kelime',
          answer: "SAID",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '"Söylediklerine göre fikrimi değiştirdim." karşılığındaki kelime',
          answer: "CHANGED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: '"Söylediklerine göre fikrimi değiştirdim." karşılığındaki kelime',
          answer: "MIND",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: '"Yeni bilgiyi verilen bilgiden sonra koy." karşılığındaki kelime',
          answer: "PLACE",
          row: 7,
          col: 0,
        },
        {
          number: 9,
          direction: "across",
          text: '"Yeni bilgiyi verilen bilgiden sonra koy." karşılığındaki kelime',
          answer: "NEW",
          row: 8,
          col: 0,
        },
        {
          number: 10,
          direction: "across",
          text: '"Yeni bilgiyi verilen bilgiden sonra koy." karşılığındaki kelime',
          answer: "INFORMATION",
          row: 9,
          col: 0,
        },
        {
          number: 11,
          direction: "across",
          text: '"Yeni bilgiyi verilen bilgiden sonra koy." karşılığındaki kelime',
          answer: "AFTER",
          row: 10,
          col: 0,
        },
        {
          number: 12,
          direction: "across",
          text: '"Son vurgu çoğu zaman yeni sözcüklerdedir." karşılığındaki kelime',
          answer: "LAST",
          row: 11,
          col: 0,
        },
        {
          number: 13,
          direction: "across",
          text: '"Son vurgu çoğu zaman yeni sözcüklerdedir." karşılığındaki kelime',
          answer: "STRESS",
          row: 12,
          col: 0,
        },
        {
          number: 14,
          direction: "across",
          text: '"Son vurgu çoğu zaman yeni sözcüklerdedir." karşılığındaki kelime',
          answer: "OFTEN",
          row: 13,
          col: 0,
        },
        {
          number: 15,
          direction: "across",
          text: '"Son vurgu çoğu zaman yeni sözcüklerdedir." karşılığındaki kelime',
          answer: "FALLS",
          row: 14,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "196-listen-1",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation: "Duyulan ifade: Given the risks, we postponed launch..",
    },
    {
      id: "196-listen-2",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Given what you said, I changed my mind.",
      answer: "Given what you said, I changed my mind.",
      acceptedAnswers: [
        "Given what you said, I changed my mind.",
        "given what you said, i changed my mind.",
        "Given what you said, I changed my mind",
      ],
      explanation: "Duyulan ifade: Given what you said, I changed my mind..",
    },
    {
      id: "196-listen-3",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "new",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Duyulan ifade: new.",
    },
    {
      id: "196-listen-4",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The last stress often falls on new words.",
      answer: "The last stress often falls on new words.",
      acceptedAnswers: [
        "The last stress often falls on new words.",
        "The last stress often falls on new words",
      ],
      explanation: "Duyulan ifade: The last stress often falls on new words..",
    },
    {
      id: "196-listen-5",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees, we will decide later",
      ],
      explanation:
        "Duyulan ifade: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-listen-6",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "topic",
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation: "Duyulan ifade: topic.",
    },
    {
      id: "196-listen-7",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation: "Duyulan ifade: Given the risks, we postponed launch..",
    },
    {
      id: "196-listen-8",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Given what you said, I changed my mind.",
      answer: "Given what you said, I changed my mind.",
      acceptedAnswers: [
        "Given what you said, I changed my mind.",
        "given what you said, i changed my mind.",
        "Given what you said, I changed my mind",
      ],
      explanation: "Duyulan ifade: Given what you said, I changed my mind..",
    },
    {
      id: "196-listen-9",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "new",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Duyulan ifade: new.",
    },
    {
      id: "196-listen-10",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The last stress often falls on new words.",
      answer: "The last stress often falls on new words.",
      acceptedAnswers: [
        "The last stress often falls on new words.",
        "The last stress often falls on new words",
      ],
      explanation: "Duyulan ifade: The last stress often falls on new words..",
    },
    {
      id: "196-listen-11",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees, we will decide later",
      ],
      explanation:
        "Duyulan ifade: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-listen-12",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "topic",
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation: "Duyulan ifade: topic.",
    },
    {
      id: "196-listen-13",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation: "Duyulan ifade: Given the risks, we postponed launch..",
    },
    {
      id: "196-listen-14",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Given what you said, I changed my mind.",
      answer: "Given what you said, I changed my mind.",
      acceptedAnswers: [
        "Given what you said, I changed my mind.",
        "given what you said, i changed my mind.",
        "Given what you said, I changed my mind",
      ],
      explanation: "Duyulan ifade: Given what you said, I changed my mind..",
    },
    {
      id: "196-listen-15",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "new",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Duyulan ifade: new.",
    },
    {
      id: "196-listen-16",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The last stress often falls on new words.",
      answer: "The last stress often falls on new words.",
      acceptedAnswers: [
        "The last stress often falls on new words.",
        "The last stress often falls on new words",
      ],
      explanation: "Duyulan ifade: The last stress often falls on new words..",
    },
    {
      id: "196-listen-17",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees, we will decide later",
      ],
      explanation:
        "Duyulan ifade: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-listen-18",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "topic",
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation: "Duyulan ifade: topic.",
    },
    {
      id: "196-listen-19",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation: "Duyulan ifade: Given the risks, we postponed launch..",
    },
    {
      id: "196-listen-20",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Given what you said, I changed my mind.",
      answer: "Given what you said, I changed my mind.",
      acceptedAnswers: [
        "Given what you said, I changed my mind.",
        "given what you said, i changed my mind.",
        "Given what you said, I changed my mind",
      ],
      explanation: "Duyulan ifade: Given what you said, I changed my mind..",
    },
    {
      id: "196-listen-21",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "new",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Duyulan ifade: new.",
    },
    {
      id: "196-listen-22",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The last stress often falls on new words.",
      answer: "The last stress often falls on new words.",
      acceptedAnswers: [
        "The last stress often falls on new words.",
        "The last stress often falls on new words",
      ],
      explanation: "Duyulan ifade: The last stress often falls on new words..",
    },
    {
      id: "196-listen-23",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees, we will decide later",
      ],
      explanation:
        "Duyulan ifade: As for the topic of fees, we will decide later..",
    },
    {
      id: "196-listen-24",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "topic",
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation: "Duyulan ifade: topic.",
    },
    {
      id: "196-listen-25",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation: "Duyulan ifade: Given the risks, we postponed launch..",
    },
  ],
  quiz: [
    {
      id: "quiz-196-mc-1",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Son vurgu çoğu zaman yeni sözcüklerdedir." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Given the risks, we postponed launch.",
        "The last stress often falls on new words.",
        "As for the topic of fees, we will decide later.",
        "The main topic kept shifting during the debate.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru İngilizce: The last stress often falls on new words..",
    },
    {
      id: "quiz-196-mc-2",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Ücret konusuna gelince sonra karar vereceğiz." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The main topic kept shifting during the debate.",
        "Given the risks, we postponed launch.",
        "As for the topic of fees, we will decide later.",
        "The last stress often falls on new words.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: As for the topic of fees, we will decide later..",
    },
    {
      id: "quiz-196-mc-3",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Ana konu tartışma boyunca sürekli değişti." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Given the risks, we postponed launch.",
        "As for the topic of fees, we will decide later.",
        "The main topic kept shifting during the debate.",
        "The last stress often falls on new words.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru İngilizce: The main topic kept shifting during the debate..",
    },
    {
      id: "quiz-196-mc-4",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Riskler göz önüne alındığında lansmanı erteledik." ifadesinin İngilizcesi hangisidir?',
      options: [
        "The main topic kept shifting during the debate.",
        "The last stress often falls on new words.",
        "As for the topic of fees, we will decide later.",
        "Given the risks, we postponed launch.",
      ],
      correctIndex: 3,
      explanation: "Doğru İngilizce: Given the risks, we postponed launch..",
    },
    {
      id: "quiz-196-mc-5",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Söylediklerine göre fikrimi değiştirdim." ifadesinin İngilizcesi hangisidir?',
      options: [
        "As for the topic of fees, we will decide later.",
        "Given what you said, I changed my mind.",
        "The last stress often falls on new words.",
        "The main topic kept shifting during the debate.",
      ],
      correctIndex: 1,
      explanation: "Doğru İngilizce: Given what you said, I changed my mind..",
    },
    {
      id: "quiz-196-mc-6",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bilgiyi verilen bilgiden sonra koy." ifadesinin İngilizcesi hangisidir?',
      options: [
        "Place new information after given information.",
        "The main topic kept shifting during the debate.",
        "The last stress often falls on new words.",
        "As for the topic of fees, we will decide later.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru İngilizce: Place new information after given information..",
    },
    {
      id: "quiz-196-mc-7",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt: '"The last stress often falls on new words." ne demektir?',
      options: [
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
      ],
      correctIndex: 2,
      explanation: "Doğru Türkçe: Son vurgu çoğu zaman yeni sözcüklerdedir..",
    },
    {
      id: "quiz-196-fb-1",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: Place _____ information after given information.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: Place new information after given information..",
    },
    {
      id: "quiz-196-fb-2",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The main _____ kept shifting during the debate.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: The main topic kept shifting during the debate..",
    },
    {
      id: "quiz-196-fb-3",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: As for the _____ of fees, we will decide later.",
      answer: "topic",
      acceptedAnswers: ["topic", "TOPIC"],
      explanation:
        "Tam cümle: As for the topic of fees, we will decide later..",
    },
    {
      id: "quiz-196-fb-4",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ the risks, we postponed launch.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given the risks, we postponed launch..",
    },
    {
      id: "quiz-196-fb-5",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: _____ what you said, I changed my mind.",
      answer: "Given",
      acceptedAnswers: ["Given", "GIVEN"],
      explanation: "Tam cümle: Given what you said, I changed my mind..",
    },
    {
      id: "quiz-196-fb-6",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        "Cümledeki boşluğu tamamla: The last stress often falls on _____ words.",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Tam cümle: The last stress often falls on new words..",
    },
    {
      id: "quiz-196-tf-1",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The last stress often falls on new words." ifadesinin Türkçesi "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Son vurgu çoğu zaman yeni sözcüklerdedir..",
    },
    {
      id: "quiz-196-tf-2",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Ücret konusuna gelince sonra karar vereceğiz.".',
    },
    {
      id: "quiz-196-tf-3",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi "Ana konu tartışma boyunca sürekli değişti.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Ana konu tartışma boyunca sürekli değişti..",
    },
    {
      id: "quiz-196-tf-4",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        'Doğru Türkçe "Riskler göz önüne alındığında lansmanı erteledik.".',
    },
    {
      id: "quiz-196-tf-5",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given what you said, I changed my mind." ifadesinin Türkçesi "Söylediklerine göre fikrimi değiştirdim.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Bu eşleşme doğru: Söylediklerine göre fikrimi değiştirdim..",
    },
    {
      id: "quiz-196-tf-6",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Place new information after given information." ifadesinin Türkçesi "Son vurgu çoğu zaman yeni sözcüklerdedir.".',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: 'Doğru Türkçe "Yeni bilgiyi verilen bilgiden sonra koy.".',
    },
    {
      id: "quiz-196-listen-1",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "The last stress often falls on new words.",
      answer: "The last stress often falls on new words.",
      acceptedAnswers: [
        "The last stress often falls on new words.",
        "The last stress often falls on new words",
      ],
      explanation: "Duyulan ifade: The last stress often falls on new words..",
    },
    {
      id: "quiz-196-listen-2",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees, we will decide later",
      ],
      explanation:
        "Duyulan ifade: As for the topic of fees, we will decide later..",
    },
    {
      id: "quiz-196-listen-3",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "topic",
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation: "Duyulan ifade: topic.",
    },
    {
      id: "quiz-196-listen-4",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğini İngilizce yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation: "Duyulan ifade: Given the risks, we postponed launch..",
    },
    {
      id: "quiz-196-listen-5",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun ifadeyi yaz.",
      speakText: "Given what you said, I changed my mind.",
      answer: "Given what you said, I changed my mind.",
      acceptedAnswers: [
        "Given what you said, I changed my mind.",
        "given what you said, i changed my mind.",
        "Given what you said, I changed my mind",
      ],
      explanation: "Duyulan ifade: Given what you said, I changed my mind..",
    },
    {
      id: "quiz-196-listen-6",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki İngilizceyi yaz.",
      speakText: "new",
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Duyulan ifade: new.",
    },
  ],
  viewMinutes: 10,
  quizIntro: "İleri Bilgi Yapısı bölümünü pekiştiren quiz. Başarılar.",
};
