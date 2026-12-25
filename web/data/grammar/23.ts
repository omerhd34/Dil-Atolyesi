import type { TopicContent } from "@/data/grammar/types";

export const topicContent23: TopicContent = {
  topicId: "23",
  level: "A1",
  title: "Temel Bağlaçlar",
  titleEng: "Basic Conjunctions",
  titleEx: "And, But, Or, Because",
  intro:
    "Bağlaçlar kelimeleri ve cümleleri birbirine bağlar. **\\And\\** (ve) ekleme yapar, **\\but\\** (ama) zıtlık kurar, **\\or\\** (veya) seçenek sunar, **\\because\\** (çünkü) sebep bildirir: **\\I am tired because I worked all day.\\** Bu dört küçük kelime, kısa ve kopuk cümleleri tek bir akıcı cümleye dönüştürür.",
  testIntro:
    "Bu test, **Temel Bağlaçlar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "23-1",
        title: "Temel Bağlaçlar",
        titleEn: "Basic Conjunctions",
        paragraphs: [
          "Bağlaçlar kelime, öbek veya cümleleri birbirine bağlar. **\\And\\** ekler veya sıralar: **\\I have a brother and a sister.\\** **\\But\\** zıtlık getirir: **\\I am tired but happy.\\**",
          "**\\Or\\** seçenek veya alternatif sunar: **\\Tea or coffee?\\** **\\Because\\** sebep açıklar ve genelde **cevap cümlesi** rolünde kullanılır: **\\I stayed home because I was ill.\\**",
          "A1 düzeyinde bağlaçlar çoğu zaman **iki yüklem** veya **iki özne** arasında durur; virgül kullanımı ileri seviyede ayrıntılanır. **\\Because\\** ile başlayan cümle tek başına soru cevabı olabilir.",
          "İki kısa cümleyi bir **\\and\\** veya **\\but\\** ile birleştirerek pratik yap. Neden sorusuna **\\because\\** ile yanıt ver.",
        ],
        examplesTitle: "Bağlaçlar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "Bread \\and\\ butter",
            tr: "Ekmek ve tereyağı",
            note: "and — ekleme",
          },
          {
            en: "Small \\but\\ cosy",
            tr: "Küçük ama rahat",
            note: "but — zıtlık",
          },
          {
            en: "Walk \\or\\ take the bus?",
            tr: "Yürüyelim mi otobüs mü?",
            note: "or — seçenek",
          },
          {
            en: "I'm late \\because\\ traffic was bad.",
            tr: "Trafik kötüydü diye geç kaldım.",
            note: "because — sebep",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "23-mc-1",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt: '"Small but cosy" ifadesinin Türkçesi hangisidir?',
      options: [
        "Yürüyelim mi otobüs mü?",
        "Ekmek ve tereyağı",
        "Küçük ama rahat",
        "Trafik kötüydü diye geç kaldım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Küçük ama rahat**",
      speakText: "Small but cosy",
    },
    {
      id: "23-mc-2",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt: '"Walk or take the bus?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Trafik kötüydü diye geç kaldım.",
        "Ekmek ve tereyağı",
        "Yürüyelim mi otobüs mü?",
        "Küçük ama rahat",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yürüyelim mi otobüs mü?**",
      speakText: "Walk or take the bus?",
    },
    {
      id: "23-mc-3",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt: '"Ekmek ve tereyağı" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Small but cosy",
        "Bread or butter",
        "Bread but butter",
        "Bread and butter",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Bread and butter** (and — ekleme)",
    },
    {
      id: "23-mc-4",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Bread _____ butter** ("Ekmek ve tereyağı")',
      options: ["but", "and", "or"],
      correctIndex: 1,
      explanation: "Doğru cevap **and**: Bread and butter (and — ekleme)",
      speakText: "Bread and butter",
    },
    {
      id: "23-mc-5",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Walk _____ take the bus?** ("Yürüyelim mi otobüs mü?")',
      options: ["or", "but", "and"],
      correctIndex: 0,
      explanation: "Doğru cevap **or**: Walk or take the bus? (or — seçenek)",
      speakText: "Walk or take the bus?",
    },
    {
      id: "23-mc-6",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt: '"Bread and butter" ifadesinin Türkçesi hangisidir?',
      options: [
        "Ekmek ve tereyağı",
        "Trafik kötüydü diye geç kaldım.",
        "Küçük ama rahat",
        "Yürüyelim mi otobüs mü?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Ekmek ve tereyağı**",
      speakText: "Bread and butter",
    },
    {
      id: "23-mc-7",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'m late _____ traffic was bad.** ("Trafik kötüydü diye geç kaldım.")',
      options: ["because", "because of"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **because**: I'm late because traffic was bad. (because — sebep)",
      speakText: "I'm late because traffic was bad.",
    },
    {
      id: "23-mc-8",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        '"I\'m late because traffic was bad." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yürüyelim mi otobüs mü?",
        "Ekmek ve tereyağı",
        "Küçük ama rahat",
        "Trafik kötüydü diye geç kaldım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Trafik kötüydü diye geç kaldım.**",
      speakText: "I'm late because traffic was bad.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "23-fb-1",
      subtopicId: "23-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Walk _____ take the bus?** ("Yürüyelim mi otobüs mü?")',
      answer: "or",
      acceptedAnswers: ["or"],
      explanation: "Doğru cevap **or**: Walk or take the bus? (or — seçenek)",
      speakText: "Walk or take the bus?",
    },
    {
      id: "23-fb-2",
      subtopicId: "23-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **Small _____ cosy** ("Küçük ama rahat")',
      answer: "but",
      acceptedAnswers: ["but"],
      explanation: "Doğru cevap **but**: Small but cosy (but — zıtlık)",
      speakText: "Small but cosy",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "23-tf-1",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"Walk and take the bus?" cümlesi ("Yürüyelim mi otobüs mü?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **and** yerine **or** gelmeli: Walk or take the bus?",
    },
    {
      id: "23-tf-2",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"Small and cosy" cümlesi ("Küçük ama rahat") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **and** yerine **but** gelmeli: Small but cosy",
    },
    {
      id: "23-tf-3",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"Small but cosy" cümlesi ("Küçük ama rahat") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Small but cosy** (but — zıtlık)",
      speakText: "Small but cosy",
    },
    {
      id: "23-tf-4",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"Bread and butter" cümlesi ("Ekmek ve tereyağı") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Bread and butter** (and — ekleme)",
      speakText: "Bread and butter",
    },
    {
      id: "23-tf-5",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"I\'m late because traffic was bad." cümlesi ("Trafik kötüydü diye geç kaldım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I'm late because traffic was bad.** (because — sebep)",
      speakText: "I'm late because traffic was bad.",
    },
    {
      id: "23-tf-6",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"Bread but butter" cümlesi ("Ekmek ve tereyağı") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation: "Yanlış. **but** yerine **and** gelmeli: Bread and butter",
    },
  ],
  exercisesMatching: [
    {
      id: "23-match-1",
      subtopicId: "23-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Small but cosy",
          right: "Küçük ama rahat",
        },
        {
          left: "Walk or take the bus?",
          right: "Yürüyelim mi otobüs mü?",
        },
        {
          left: "Bread and butter",
          right: "Ekmek ve tereyağı",
        },
        {
          left: "I'm late because traffic was bad.",
          right: "Trafik kötüydü diye geç kaldım.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "23-cw-1",
      subtopicId: "23-1",
      type: "crossword",
      rows: 4,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Walk _____ take the bus? ("Yürüyelim mi otobüs mü?")',
          answer: "OR",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Small _____ cosy ("Küçük ama rahat")',
          answer: "BUT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Bread _____ butter ("Ekmek ve tereyağı")',
          answer: "AND",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I\'m late _____ traffic was bad. ("Trafik kötüydü diye geç kaldım.")',
          answer: "BECAUSE",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "23-listen-1",
      subtopicId: "23-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Small but cosy",
      answer: "Small but cosy",
      acceptedAnswers: ["Small but cosy"],
      explanation: 'Duyulan cümle: **Small but cosy** ("Küçük ama rahat")',
    },
    {
      id: "23-listen-2",
      subtopicId: "23-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Walk or take the bus?",
      answer: "Walk or take the bus?",
      acceptedAnswers: ["Walk or take the bus?", "Walk or take the bus"],
      explanation:
        'Duyulan cümle: **Walk or take the bus?** ("Yürüyelim mi otobüs mü?")',
    },
  ],
  test: [
    {
      id: "test-23-mc-1",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Small _____ cosy** ("Küçük ama rahat")',
      options: ["and", "but", "or"],
      correctIndex: 1,
      explanation: "Doğru cevap **but**: Small but cosy (but — zıtlık)",
      speakText: "Small but cosy",
    },
    {
      id: "test-23-mc-2",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt: '"Küçük ama rahat" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'm late because traffic was bad.",
        "Small and cosy",
        "Small but cosy",
        "Small or cosy",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **Small but cosy** (but — zıtlık)",
    },
    {
      id: "test-23-mc-3",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        '"Trafik kötüydü diye geç kaldım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Bread and butter",
        "Small but cosy",
        "I'm late because of traffic was bad.",
        "I'm late because traffic was bad.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I'm late because traffic was bad.** (because — sebep)",
    },
    {
      id: "test-23-mc-4",
      subtopicId: "23-1",
      type: "multiple_choice",
      prompt:
        '"Yürüyelim mi otobüs mü?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Walk or take the bus?",
        "Walk but take the bus?",
        "Walk and take the bus?",
        "Small but cosy",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Walk or take the bus?** (or — seçenek)",
    },
    {
      id: "test-23-fb-1",
      subtopicId: "23-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **Bread _____ butter** ("Ekmek ve tereyağı")',
      answer: "and",
      acceptedAnswers: ["and"],
      explanation: "Doğru cevap **and**: Bread and butter (and — ekleme)",
      speakText: "Bread and butter",
    },
    {
      id: "test-23-fb-2",
      subtopicId: "23-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'m late _____ traffic was bad.** ("Trafik kötüydü diye geç kaldım.")',
      answer: "because",
      acceptedAnswers: ["because"],
      explanation:
        "Doğru cevap **because**: I'm late because traffic was bad. (because — sebep)",
      speakText: "I'm late because traffic was bad.",
    },
    {
      id: "test-23-tf-1",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"I\'m late because of traffic was bad." cümlesi ("Trafik kötüydü diye geç kaldım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **because of** yerine **because** gelmeli: I'm late because traffic was bad.",
    },
    {
      id: "test-23-tf-2",
      subtopicId: "23-1",
      type: "true_false",
      prompt:
        '"Walk or take the bus?" cümlesi ("Yürüyelim mi otobüs mü?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Walk or take the bus?** (or — seçenek)",
      speakText: "Walk or take the bus?",
    },
    {
      id: "test-23-listen-1",
      subtopicId: "23-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Bread and butter",
      answer: "Bread and butter",
      acceptedAnswers: ["Bread and butter"],
      explanation: 'Duyulan cümle: **Bread and butter** ("Ekmek ve tereyağı")',
    },
    {
      id: "test-23-listen-2",
      subtopicId: "23-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I'm late because traffic was bad.",
      answer: "I'm late because traffic was bad.",
      acceptedAnswers: [
        "I'm late because traffic was bad.",
        "I'm late because traffic was bad",
        "I am late because traffic was bad.",
        "I am late because traffic was bad",
      ],
      explanation:
        'Duyulan cümle: **I\'m late because traffic was bad.** ("Trafik kötüydü diye geç kaldım.")',
    },
  ],
};
