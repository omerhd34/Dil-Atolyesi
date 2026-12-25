import type { TopicContent } from "@/data/grammar/types";

export const topicContent196: TopicContent = {
  topicId: "196",
  level: "C2",
  title: "İleri Bilgi Yapısı",
  titleEng: "Advanced Information Structure",
  titleEx: "Given, New, Topic, Focus",
  intro:
    "Her cümle, okurun zaten bildiği bir şeyden yeni bir şeye doğru yol alır. Bilinen bilgi (**given**) genellikle başta, yeni bilgi (**new**) sonda durur; **topic** neden söz edildiğini, **focus** ise asıl söylenmek isteneni gösterir. **\\A man came in. He was carrying a box.\\** dizisinde **\\a\\** yeniyi, **\\he\\** bilineni işaretler. Bu düzen bozulduğunda cümleler doğru olsa bile metin akmaz.",
  testIntro:
    "Bu test, **İleri Bilgi Yapısı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "196-1",
        title: "İleri Bilgi Yapısı",
        titleEn: "Advanced Information Structure",
        paragraphs: [
          "**İleri Bilgi Yapısı** **\\Given\\**, **\\New\\**, **\\Topic\\**, **\\Focus\\** dinleyicinin bildiği ve yeni bilgiyi ayırır.",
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
        '"Given what you said, I changed my mind." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Söylediklerine göre fikrimi değiştirdim.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Söylediklerine göre fikrimi değiştirdim.**",
      speakText: "Given what you said, I changed my mind.",
    },
    {
      id: "196-mc-2",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"As for the topic of fees, we will decide later." ifadesinin Türkçesi hangisidir?',
      options: [
        "Söylediklerine göre fikrimi değiştirdim.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Ana konu tartışma boyunca sürekli değişti.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Ücret konusuna gelince sonra karar vereceğiz.**",
      speakText: "As for the topic of fees, we will decide later.",
    },
    {
      id: "196-mc-3",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Place new information after given information." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ana konu tartışma boyunca sürekli değişti.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yeni bilgiyi verilen bilgiden sonra koy.**",
      speakText: "Place new information after given information.",
    },
    {
      id: "196-mc-4",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"The main topic kept shifting during the debate." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Söylediklerine göre fikrimi değiştirdim.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Ana konu tartışma boyunca sürekli değişti.**",
      speakText: "The main topic kept shifting during the debate.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "196-fb-1",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (give) what you said, I changed my mind.** ("Söylediklerine göre fikrimi değiştirdim.")',
      answer: "Given",
      acceptedAnswers: ["Given"],
      explanation:
        "Doğru cevap **Given**: Given what you said, I changed my mind. (Given)",
      speakText: "Given what you said, I changed my mind.",
    },
    {
      id: "196-fb-2",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **As for the _____ of fees, we will decide later.** ("Ücret konusuna gelince sonra karar vereceğiz.")',
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation:
        "Doğru cevap **topic**: As for the topic of fees, we will decide later. (Topic)",
      speakText: "As for the topic of fees, we will decide later.",
    },
    {
      id: "196-fb-3",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The main _____ kept shifting during the debate.** ("Ana konu tartışma boyunca sürekli değişti.")',
      answer: "topic",
      acceptedAnswers: ["topic"],
      explanation:
        "Doğru cevap **topic**: The main topic kept shifting during the debate. (Topic)",
      speakText: "The main topic kept shifting during the debate.",
    },
    {
      id: "196-fb-4",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The last stress often falls on _____ words.** ("Son vurgu çoğu zaman yeni sözcüklerdedir.")',
      answer: "new",
      acceptedAnswers: ["new"],
      explanation:
        "Doğru cevap **new**: The last stress often falls on new words. (New)",
      speakText: "The last stress often falls on new words.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "196-tf-1",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given what you said, I changed my mind." cümlesi ("Söylediklerine göre fikrimi değiştirdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Given what you said, I changed my mind.** (Given)",
      speakText: "Given what you said, I changed my mind.",
    },
    {
      id: "196-tf-2",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Place new information after given information." cümlesi ("Yeni bilgiyi verilen bilgiden sonra koy.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Place new information after given information.** (New)",
      speakText: "Place new information after given information.",
    },
    {
      id: "196-tf-3",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"Given the risks, we postponed launch." cümlesi ("Riskler göz önüne alındığında lansmanı erteledik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Given the risks, we postponed launch.** (Given)",
      speakText: "Given the risks, we postponed launch.",
    },
    {
      id: "196-tf-4",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"As for the topic of fees, we will decide later." cümlesi ("Ücret konusuna gelince sonra karar vereceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **As for the topic of fees, we will decide later.** (Topic)",
      speakText: "As for the topic of fees, we will decide later.",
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
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
      ],
    },
    {
      id: "196-match-2",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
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
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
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
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
      ],
    },
    {
      id: "196-match-5",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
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
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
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
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
      ],
    },
    {
      id: "196-match-8",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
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
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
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
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
      ],
    },
    {
      id: "196-match-11",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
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
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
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
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
      ],
    },
    {
      id: "196-match-14",
      subtopicId: "196-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "As for the topic of fees, we will decide later.",
          right: "Ücret konusuna gelince sonra karar vereceğiz.",
        },
        {
          left: "The main topic kept shifting during the debate.",
          right: "Ana konu tartışma boyunca sürekli değişti.",
        },
        {
          left: "Given what you said, I changed my mind.",
          right: "Söylediklerine göre fikrimi değiştirdim.",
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
          left: "Given the risks, we postponed launch.",
          right: "Riskler göz önüne alındığında lansmanı erteledik.",
        },
        {
          left: "The last stress often falls on new words.",
          right: "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        },
        {
          left: "Place new information after given information.",
          right: "Yeni bilgiyi verilen bilgiden sonra koy.",
        },
        {
          left: "The main topic kept shifting during the debate.",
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
      rows: 3,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ (give) the risks, we postponed launch. ("Riskler göz önüne alındığında lansmanı erteledik.")',
          answer: "GIVEN",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Place _____ information after given information. ("Yeni bilgiyi verilen bilgiden sonra koy.")',
          answer: "NEW",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'As for the _____ of fees, we will decide later. ("Ücret konusuna gelince sonra karar vereceğiz.")',
          answer: "TOPIC",
          row: 2,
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
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The last stress often falls on new words.",
      answer: "The last stress often falls on new words.",
      acceptedAnswers: [
        "The last stress often falls on new words.",
        "The last stress often falls on new words",
      ],
      explanation:
        'Duyulan cümle: **The last stress often falls on new words.** ("Son vurgu çoğu zaman yeni sözcüklerdedir.")',
    },
    {
      id: "196-listen-2",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Given the risks, we postponed launch.",
      answer: "Given the risks, we postponed launch.",
      acceptedAnswers: [
        "Given the risks, we postponed launch.",
        "Given the risks we postponed launch.",
        "Given the risks, we postponed launch",
      ],
      explanation:
        'Duyulan cümle: **Given the risks, we postponed launch.** ("Riskler göz önüne alındığında lansmanı erteledik.")',
    },
    {
      id: "196-listen-3",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "As for the topic of fees, we will decide later.",
      answer: "As for the topic of fees, we will decide later.",
      acceptedAnswers: [
        "As for the topic of fees, we will decide later.",
        "As for the topic of fees we will decide later.",
        "As for the topic of fees, we will decide later",
        "As for the topic of fees, we'll decide later.",
        "As for the topic of fees we'll decide later.",
        "As for the topic of fees, we'll decide later",
      ],
      explanation:
        'Duyulan cümle: **As for the topic of fees, we will decide later.** ("Ücret konusuna gelince sonra karar vereceğiz.")',
    },
    {
      id: "196-listen-4",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Place new information after given information.",
      answer: "Place new information after given information.",
      acceptedAnswers: [
        "Place new information after given information.",
        "Place new information after given information",
      ],
      explanation:
        'Duyulan cümle: **Place new information after given information.** ("Yeni bilgiyi verilen bilgiden sonra koy.")',
    },
  ],
  test: [
    {
      id: "test-196-mc-1",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"The last stress often falls on new words." ifadesinin Türkçesi hangisidir?',
      options: [
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Ana konu tartışma boyunca sürekli değişti.",
        "Ücret konusuna gelince sonra karar vereceğiz.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Son vurgu çoğu zaman yeni sözcüklerdedir.**",
      speakText: "The last stress often falls on new words.",
    },
    {
      id: "test-196-mc-2",
      subtopicId: "196-1",
      type: "multiple_choice",
      prompt:
        '"Given the risks, we postponed launch." ifadesinin Türkçesi hangisidir?',
      options: [
        "Son vurgu çoğu zaman yeni sözcüklerdedir.",
        "Riskler göz önüne alındığında lansmanı erteledik.",
        "Yeni bilgiyi verilen bilgiden sonra koy.",
        "Söylediklerine göre fikrimi değiştirdim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Riskler göz önüne alındığında lansmanı erteledik.**",
      speakText: "Given the risks, we postponed launch.",
    },
    {
      id: "test-196-fb-1",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (give) the risks, we postponed launch.** ("Riskler göz önüne alındığında lansmanı erteledik.")',
      answer: "Given",
      acceptedAnswers: ["Given"],
      explanation:
        "Doğru cevap **Given**: Given the risks, we postponed launch. (Given)",
      speakText: "Given the risks, we postponed launch.",
    },
    {
      id: "test-196-fb-2",
      subtopicId: "196-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Place _____ information after given information.** ("Yeni bilgiyi verilen bilgiden sonra koy.")',
      answer: "new",
      acceptedAnswers: ["new"],
      explanation:
        "Doğru cevap **new**: Place new information after given information. (New)",
      speakText: "Place new information after given information.",
    },
    {
      id: "test-196-tf-1",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The main topic kept shifting during the debate." cümlesi ("Ana konu tartışma boyunca sürekli değişti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The main topic kept shifting during the debate.** (Topic)",
      speakText: "The main topic kept shifting during the debate.",
    },
    {
      id: "test-196-tf-2",
      subtopicId: "196-1",
      type: "true_false",
      prompt:
        '"The last stress often falls on new words." cümlesi ("Son vurgu çoğu zaman yeni sözcüklerdedir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The last stress often falls on new words.** (New)",
      speakText: "The last stress often falls on new words.",
    },
    {
      id: "test-196-listen-1",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The main topic kept shifting during the debate.",
      answer: "The main topic kept shifting during the debate.",
      acceptedAnswers: [
        "The main topic kept shifting during the debate.",
        "The main topic kept shifting during the debate",
      ],
      explanation:
        'Duyulan cümle: **The main topic kept shifting during the debate.** ("Ana konu tartışma boyunca sürekli değişti.")',
    },
    {
      id: "test-196-listen-2",
      subtopicId: "196-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Given what you said, I changed my mind.",
      answer: "Given what you said, I changed my mind.",
      acceptedAnswers: [
        "Given what you said, I changed my mind.",
        "Given what you said I changed my mind.",
        "Given what you said, I changed my mind",
      ],
      explanation:
        'Duyulan cümle: **Given what you said, I changed my mind.** ("Söylediklerine göre fikrimi değiştirdim.")',
    },
  ],
};
