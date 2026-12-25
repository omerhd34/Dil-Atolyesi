import type { TopicContent } from "@/data/grammar/types";

export const topicContent113: TopicContent = {
  topicId: "113",
  level: "B2",
  title: "İleri Modal Fiiller",
  titleEng: "Advanced Modal Verbs",
  titleEx: "Might, Could, Ought To, Need, Dare",
  intro:
    "İleri düzeyde modal fiiller yalnızca izin ya da yetenek değil, konuşanın tavrını da taşır. **\\Ought to\\** **\\should\\** gibi tavsiye verir ama ahlaki bir ton ekler. **\\Might\\** ve **\\could\\** çekingen önerilerde kullanılır: **\\You might want to check that.\\** **\\Need\\** ve **\\dare\\** ise hem modal hem normal fiil gibi davranabilir: **\\You needn't worry\\** ve **\\You don't need to worry\\** ikisi de doğrudur.",
  testIntro:
    "Bu test, **İleri Modal Fiiller** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "113-1",
        title: "İleri Modal Fiiller",
        titleEn: "Advanced Modal Verbs",
        paragraphs: [
          "**\\Ought to\\** zayıf zorunluluk / tavsiye: **\\You ought to see a doctor.\\**",
          "**\\Need\\** modal (olumsuz/soru): **\\Need you go?\\** / **\\You needn't worry.\\**",
          "**\\Dare\\** cesaret: **\\How dare you!\\** **\\Dare not\\** eski/kurgu tonu.",
          "Her modalden bir örnek cümle topla.",
        ],
        examplesTitle: "İleri modallar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "You \\ought to\\ be more polite.",
            tr: "Daha kibar olmalısın.",
            note: "ought to",
          },
          {
            en: "You \\needn't\\ bring a gift.",
            tr: "Hediye getirmek zorunda değilsin.",
            note: "needn't",
          },
          {
            en: "\\How dare\\ you \\say\\ that!",
            tr: "Bunu söylemeye nasıl cüret edersin!",
            note: "dare",
          },
          {
            en: "It \\might\\ rain later.",
            tr: "Daha sonra yağmur yağabilir.",
            note: "might",
          },
          {
            en: "\\Could\\ you \\pass\\ the salt?",
            tr: "Tuzu uzatabilir misiniz?",
            note: "could (rica)",
          },
          {
            en: "He \\dare not\\ tell the truth.",
            tr: "Gerçeği söylemeye cesaret edemiyor.",
            note: "dare not",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "113-mc-1",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you pass the salt?** ("Tuzu uzatabilir misiniz?")',
      options: ["Does could", "Coulds", "Could to", "Could"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **Could**: Could you pass the salt? (could (rica))",
      speakText: "Could you pass the salt?",
    },
    {
      id: "113-mc-2",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        '"Daha sonra yağmur yağabilir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It mights rain later.",
        "Could you pass the salt?",
        "It might to rain later.",
        "It might rain later.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **It might rain later.** (might)",
    },
    {
      id: "113-mc-3",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt: '"You needn\'t bring a gift." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tuzu uzatabilir misiniz?",
        "Gerçeği söylemeye cesaret edemiyor.",
        "Hediye getirmek zorunda değilsin.",
        "Daha sonra yağmur yağabilir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hediye getirmek zorunda değilsin.**",
      speakText: "You needn't bring a gift.",
    },
    {
      id: "113-mc-4",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt: '"Could you pass the salt?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Tuzu uzatabilir misiniz?",
        "Hediye getirmek zorunda değilsin.",
        "Daha kibar olmalısın.",
        "Gerçeği söylemeye cesaret edemiyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Tuzu uzatabilir misiniz?**",
      speakText: "Could you pass the salt?",
    },
    {
      id: "113-mc-5",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt: '"You ought to be more polite." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha kibar olmalısın.",
        "Hediye getirmek zorunda değilsin.",
        "Tuzu uzatabilir misiniz?",
        "Gerçeği söylemeye cesaret edemiyor.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Daha kibar olmalısın.**",
      speakText: "You ought to be more polite.",
    },
    {
      id: "113-mc-6",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt: '"How dare you say that!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Bunu söylemeye nasıl cüret edersin!",
        "Daha sonra yağmur yağabilir.",
        "Daha kibar olmalısın.",
        "Hediye getirmek zorunda değilsin.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bunu söylemeye nasıl cüret edersin!**",
      speakText: "How dare you say that!",
    },
    {
      id: "113-mc-7",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **How dare you _____ that!** ("Bunu söylemeye nasıl cüret edersin!")',
      options: ["to say", "saying", "says", "say"],
      correctIndex: 3,
      explanation: "Doğru cevap **say**: How dare you say that! (dare)",
      speakText: "How dare you say that!",
    },
    {
      id: "113-mc-8",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt: '"He dare not tell the truth." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha kibar olmalısın.",
        "Tuzu uzatabilir misiniz?",
        "Gerçeği söylemeye cesaret edemiyor.",
        "Daha sonra yağmur yağabilir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gerçeği söylemeye cesaret edemiyor.**",
      speakText: "He dare not tell the truth.",
    },
    {
      id: "113-mc-9",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        '"Bunu söylemeye nasıl cüret edersin!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Who dare you say that!",
        "How dare you says that!",
        "How dare you say that!",
        "What dare you say that!",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **How dare you say that!** (dare)",
    },
    {
      id: "113-mc-10",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt: '"It might rain later." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha kibar olmalısın.",
        "Daha sonra yağmur yağabilir.",
        "Gerçeği söylemeye cesaret edemiyor.",
        "Hediye getirmek zorunda değilsin.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Daha sonra yağmur yağabilir.**",
      speakText: "It might rain later.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "113-fb-1",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ be more polite.** ("Daha kibar olmalısın.")',
      answer: "ought to",
      acceptedAnswers: ["ought to"],
      explanation:
        "Doğru cevap **ought to**: You ought to be more polite. (ought to)",
      speakText: "You ought to be more polite.",
    },
    {
      id: "113-fb-2",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you pass the salt?** ("Tuzu uzatabilir misiniz?")',
      answer: "Could",
      acceptedAnswers: ["Could"],
      explanation:
        "Doğru cevap **Could**: Could you pass the salt? (could (rica))",
      speakText: "Could you pass the salt?",
    },
    {
      id: "113-fb-3",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Could you _____ the salt?** ("Tuzu uzatabilir misiniz?")',
      answer: "pass",
      acceptedAnswers: ["pass"],
      explanation:
        "Doğru cevap **pass**: Could you pass the salt? (could (rica))",
      speakText: "Could you pass the salt?",
    },
    {
      id: "113-fb-4",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ bring a gift.** ("Hediye getirmek zorunda değilsin.")',
      answer: "needn't",
      acceptedAnswers: ["needn't", "need not"],
      explanation:
        "Doğru cevap **needn't**: You needn't bring a gift. (needn't)",
      speakText: "You needn't bring a gift.",
    },
    {
      id: "113-fb-5",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It _____ rain later.** ("Daha sonra yağmur yağabilir.")',
      answer: "might",
      acceptedAnswers: ["might"],
      explanation: "Doğru cevap **might**: It might rain later. (might)",
      speakText: "It might rain later.",
    },
    {
      id: "113-fb-6",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ tell the truth.** ("Gerçeği söylemeye cesaret edemiyor.")',
      answer: "dare not",
      acceptedAnswers: ["dare not"],
      explanation:
        "Doğru cevap **dare not**: He dare not tell the truth. (dare not)",
      speakText: "He dare not tell the truth.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "113-tf-1",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"Could you pass the salt?" cümlesi ("Tuzu uzatabilir misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Could you pass the salt?** (could (rica))",
      speakText: "Could you pass the salt?",
    },
    {
      id: "113-tf-2",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"Could you passes the salt?" cümlesi ("Tuzu uzatabilir misiniz?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **passes** yerine **pass** gelmeli: Could you pass the salt?",
    },
    {
      id: "113-tf-3",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"It might rain later." cümlesi ("Daha sonra yağmur yağabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It might rain later.** (might)",
      speakText: "It might rain later.",
    },
    {
      id: "113-tf-4",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"It mights rain later." cümlesi ("Daha sonra yağmur yağabilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **mights** yerine **might** gelmeli: It might rain later.",
    },
    {
      id: "113-tf-5",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"You ought to be more polite." cümlesi ("Daha kibar olmalısın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You ought to be more polite.** (ought to)",
      speakText: "You ought to be more polite.",
    },
    {
      id: "113-tf-6",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"How dare you say that!" cümlesi ("Bunu söylemeye nasıl cüret edersin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **How dare you say that!** (dare)",
      speakText: "How dare you say that!",
    },
  ],
  exercisesMatching: [
    {
      id: "113-match-1",
      subtopicId: "113-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
      ],
    },
    {
      id: "113-match-2",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
      ],
    },
    {
      id: "113-match-3",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
      ],
    },
    {
      id: "113-match-4",
      subtopicId: "113-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
      ],
    },
    {
      id: "113-match-5",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
      ],
    },
    {
      id: "113-match-6",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
      ],
    },
    {
      id: "113-match-7",
      subtopicId: "113-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
      ],
    },
    {
      id: "113-match-8",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
      ],
    },
    {
      id: "113-match-9",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
      ],
    },
    {
      id: "113-match-10",
      subtopicId: "113-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
      ],
    },
    {
      id: "113-match-11",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
      ],
    },
    {
      id: "113-match-12",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
      ],
    },
    {
      id: "113-match-13",
      subtopicId: "113-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
      ],
    },
    {
      id: "113-match-14",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "You ought to be more polite.",
          right: "Daha kibar olmalısın.",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "It might rain later.",
          right: "Daha sonra yağmur yağabilir.",
        },
      ],
    },
    {
      id: "113-match-15",
      subtopicId: "113-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "How dare you say that!",
          right: "Bunu söylemeye nasıl cüret edersin!",
        },
        {
          left: "Could you pass the salt?",
          right: "Tuzu uzatabilir misiniz?",
        },
        {
          left: "You needn't bring a gift.",
          right: "Hediye getirmek zorunda değilsin.",
        },
        {
          left: "He dare not tell the truth.",
          right: "Gerçeği söylemeye cesaret edemiyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "113-cw-1",
      subtopicId: "113-1",
      type: "crossword",
      rows: 4,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'How dare you _____ that! ("Bunu söylemeye nasıl cüret edersin!")',
          answer: "SAY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'It _____ rain later. ("Daha sonra yağmur yağabilir.")',
          answer: "MIGHT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ you pass the salt? ("Tuzu uzatabilir misiniz?")',
          answer: "COULD",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Could you _____ the salt? ("Tuzu uzatabilir misiniz?")',
          answer: "PASS",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "113-listen-1",
      subtopicId: "113-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You needn't bring a gift.",
      answer: "You needn't bring a gift.",
      acceptedAnswers: [
        "You needn't bring a gift.",
        "You needn't bring a gift",
        "You need not bring a gift.",
        "You need not bring a gift",
      ],
      explanation:
        'Duyulan cümle: **You needn\'t bring a gift.** ("Hediye getirmek zorunda değilsin.")',
    },
    {
      id: "113-listen-2",
      subtopicId: "113-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "How dare you say that!",
      answer: "How dare you say that!",
      acceptedAnswers: ["How dare you say that!", "How dare you say that"],
      explanation:
        'Duyulan cümle: **How dare you say that!** ("Bunu söylemeye nasıl cüret edersin!")',
    },
    {
      id: "113-listen-3",
      subtopicId: "113-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You ought to be more polite.",
      answer: "You ought to be more polite.",
      acceptedAnswers: [
        "You ought to be more polite.",
        "You ought to be more polite",
      ],
      explanation:
        'Duyulan cümle: **You ought to be more polite.** ("Daha kibar olmalısın.")',
    },
    {
      id: "113-listen-4",
      subtopicId: "113-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Could you pass the salt?",
      answer: "Could you pass the salt?",
      acceptedAnswers: ["Could you pass the salt?", "Could you pass the salt"],
      explanation:
        'Duyulan cümle: **Could you pass the salt?** ("Tuzu uzatabilir misiniz?")',
    },
  ],
  test: [
    {
      id: "test-113-mc-1",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        '"Tuzu uzatabilir misiniz?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Could you pass the salt?",
        "Could you passes the salt?",
        "Could you passing the salt?",
        "Coulds you pass the salt?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Could you pass the salt?** (could (rica))",
    },
    {
      id: "test-113-mc-2",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you say that!** ("Bunu söylemeye nasıl cüret edersin!")',
      options: ["How dare", "What dare", "Who dare", "Where dare"],
      correctIndex: 0,
      explanation: "Doğru cevap **How dare**: How dare you say that! (dare)",
      speakText: "How dare you say that!",
    },
    {
      id: "test-113-mc-3",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It _____ rain later.** ("Daha sonra yağmur yağabilir.")',
      options: ["might to", "does might", "mights", "might"],
      correctIndex: 3,
      explanation: "Doğru cevap **might**: It might rain later. (might)",
      speakText: "It might rain later.",
    },
    {
      id: "test-113-mc-4",
      subtopicId: "113-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Could you _____ the salt?** ("Tuzu uzatabilir misiniz?")',
      options: ["to pass", "passing", "pass", "passes"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **pass**: Could you pass the salt? (could (rica))",
      speakText: "Could you pass the salt?",
    },
    {
      id: "test-113-fb-1",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **How dare you _____ that!** ("Bunu söylemeye nasıl cüret edersin!")',
      answer: "say",
      acceptedAnswers: ["say"],
      explanation: "Doğru cevap **say**: How dare you say that! (dare)",
      speakText: "How dare you say that!",
    },
    {
      id: "test-113-fb-2",
      subtopicId: "113-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you say that!** ("Bunu söylemeye nasıl cüret edersin!")',
      answer: "How dare",
      acceptedAnswers: ["How dare"],
      explanation: "Doğru cevap **How dare**: How dare you say that! (dare)",
      speakText: "How dare you say that!",
    },
    {
      id: "test-113-tf-1",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"What dare you say that!" cümlesi ("Bunu söylemeye nasıl cüret edersin!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **What dare** yerine **How dare** gelmeli: How dare you say that!",
    },
    {
      id: "test-113-tf-2",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"He dare not tell the truth." cümlesi ("Gerçeği söylemeye cesaret edemiyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He dare not tell the truth.** (dare not)",
      speakText: "He dare not tell the truth.",
    },
    {
      id: "test-113-tf-3",
      subtopicId: "113-1",
      type: "true_false",
      prompt:
        '"You needn\'t bring a gift." cümlesi ("Hediye getirmek zorunda değilsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You needn't bring a gift.** (needn't)",
      speakText: "You needn't bring a gift.",
    },
    {
      id: "test-113-listen-1",
      subtopicId: "113-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He dare not tell the truth.",
      answer: "He dare not tell the truth.",
      acceptedAnswers: [
        "He dare not tell the truth.",
        "He dare not tell the truth",
      ],
      explanation:
        'Duyulan cümle: **He dare not tell the truth.** ("Gerçeği söylemeye cesaret edemiyor.")',
    },
    {
      id: "test-113-listen-2",
      subtopicId: "113-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It might rain later.",
      answer: "It might rain later.",
      acceptedAnswers: ["It might rain later.", "It might rain later"],
      explanation:
        'Duyulan cümle: **It might rain later.** ("Daha sonra yağmur yağabilir.")',
    },
  ],
};
