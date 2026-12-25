import type { TopicContent } from "@/data/grammar/types";

export const topicContent76: TopicContent = {
  topicId: "76",
  level: "B1",
  title: "Koşul Bağlaçları",
  titleEng: "Conditional Conjunctions",
  titleEx: "Unless, As Long As, Provided That",
  intro:
    "Koşul kurmanın tek yolu **\\if\\** değildir. **\\Unless\\** «-medikçe» anlamına gelir ve olumsuzluğu kendi içinde taşır: **\\Unless you hurry, you will be late.\\** **\\As long as\\** «-diği sürece», **\\provided that\\** ise «-mesi şartıyla» demektir; ikisi de şartı daha belirgin kılar. **\\Provided that\\** daha resmîdir ve sözleşme, kural gibi metinlerde sık görülür. **\\If\\** gibi bunlardan sonra da gelecek için geniş zaman kullanılır.",
  testIntro:
    "Bu test, **Koşul Bağlaçları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "76-1",
        title: "Koşul Bağlaçları",
        titleEn: "Conditional Conjunctions",
        paragraphs: [
          "**\\Unless\\** = **\\if not\\**: **\\Unless you study, you won't pass.\\** = **\\If you don't study…\\**",
          "**\\As long as\\** / **\\so long as\\** «şu koşulla»: **\\You can stay as long as you are quiet.\\**",
          "**\\Provided (that)\\** / **\\providing (that)\\** «şartıyla, tabii ki»: **\\I'll help, provided that you try first.\\**",
          "Aynı koşulu **\\if\\** ve **\\unless\\** ile iki farklı cümlede ifade et.",
        ],
        examplesTitle: "Koşul bağlaçları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Unless\\ it \\rains\\, we'll go hiking.",
            tr: "Yağmur yağmazsa yürüyüşe gideceğiz.",
            note: "unless",
          },
          {
            en: "You \\can borrow\\ my book \\as long as\\ you \\return\\ it.",
            tr: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
            note: "as long as",
          },
          {
            en: "I'll come \\provided that\\ I \\finish\\ work early.",
            tr: "İşi erken bitirirsem gelirim.",
            note: "provided that",
          },
          {
            en: "\\As long as\\ you \\try\\, I'll support you.",
            tr: "Denediğin sürece seni desteklerim.",
            note: "destek",
          },
          {
            en: "She won't leave \\unless\\ you \\apologise\\.",
            tr: "Özür dilemezsen gitmeyecek.",
            note: "unless + olumsuz",
          },
          {
            en: "We can stay here \\so long as\\ the weather \\is\\ fine.",
            tr: "Hava güzel olduğu sürece burada kalabiliriz.",
            note: "so long as",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "76-mc-1",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"You can borrow my book as long as you return it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hava güzel olduğu sürece burada kalabiliriz.",
        "Yağmur yağmazsa yürüyüşe gideceğiz.",
        "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        "Denediğin sürece seni desteklerim.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Geri verdiğin sürece kitabımı ödünç alabilirsin.**",
      speakText: "You can borrow my book as long as you return it.",
    },
    {
      id: "76-mc-2",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"Denediğin sürece seni desteklerim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She won't leave unless you apologise.",
        "As long as you tries, I'll support you.",
        "As long as you trying, I'll support you.",
        "As long as you try, I'll support you.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **As long as you try, I'll support you.** (destek)",
    },
    {
      id: "76-mc-3",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"Geri verdiğin sürece kitabımı ödünç alabilirsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You can borrows my book as long as you return it.",
        "You can borrow my book as long as you returns it.",
        "You can borrow my book as long as you return it.",
        "You can to borrow my book as long as you return it.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **You can borrow my book as long as you return it.** (as long as)",
    },
    {
      id: "76-mc-4",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"We can stay here so long as the weather is fine." ifadesinin Türkçesi hangisidir?',
      options: [
        "Denediğin sürece seni desteklerim.",
        "Özür dilemezsen gitmeyecek.",
        "Hava güzel olduğu sürece burada kalabiliriz.",
        "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Hava güzel olduğu sürece burada kalabiliriz.**",
      speakText: "We can stay here so long as the weather is fine.",
    },
    {
      id: "76-mc-5",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"She won\'t leave unless you apologise." ifadesinin Türkçesi hangisidir?',
      options: [
        "Özür dilemezsen gitmeyecek.",
        "İşi erken bitirirsem gelirim.",
        "Hava güzel olduğu sürece burada kalabiliriz.",
        "Yağmur yağmazsa yürüyüşe gideceğiz.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Özür dilemezsen gitmeyecek.**",
      speakText: "She won't leave unless you apologise.",
    },
    {
      id: "76-mc-6",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"Özür dilemezsen gitmeyecek." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She won't leave unless you apologises.",
        "As long as you try, I'll support you.",
        "She won't leave unless you apologise.",
        "She won't leave unless you apologising.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She won't leave unless you apologise.** (unless + olumsuz)",
    },
    {
      id: "76-mc-7",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'ll come _____ I finish work early.** ("İşi erken bitirirsem gelirim.")',
      options: ["provided that", "provided what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **provided that**: I'll come provided that I finish work early. (provided that)",
      speakText: "I'll come provided that I finish work early.",
    },
    {
      id: "76-mc-8",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"İşi erken bitirirsem gelirim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'll come provided what I finish work early.",
        "I'll come provided that I finish work early.",
        "I'll come provided that I finishes work early.",
        "I'll come provided that I finishing work early.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I'll come provided that I finish work early.** (provided that)",
    },
    {
      id: "76-mc-9",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"I\'ll come provided that I finish work early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Denediğin sürece seni desteklerim.",
        "Yağmur yağmazsa yürüyüşe gideceğiz.",
        "Hava güzel olduğu sürece burada kalabiliriz.",
        "İşi erken bitirirsem gelirim.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İşi erken bitirirsem gelirim.**",
      speakText: "I'll come provided that I finish work early.",
    },
    {
      id: "76-mc-10",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"Unless it rains, we\'ll go hiking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmur yağmazsa yürüyüşe gideceğiz.",
        "Özür dilemezsen gitmeyecek.",
        "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        "İşi erken bitirirsem gelirim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yağmur yağmazsa yürüyüşe gideceğiz.**",
      speakText: "Unless it rains, we'll go hiking.",
    },
    {
      id: "76-mc-11",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We can stay here _____ the weather is fine.** ("Hava güzel olduğu sürece burada kalabiliriz.")',
      options: ["so long as", "such long as"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **so long as**: We can stay here so long as the weather is fine. (so long as)",
      speakText: "We can stay here so long as the weather is fine.",
    },
    {
      id: "76-mc-12",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Unless it _____, we\'ll go hiking.** ("Yağmur yağmazsa yürüyüşe gideceğiz.")',
      options: ["rains", "raining", "is rain", "rain"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **rains**: Unless it rains, we'll go hiking. (unless)",
      speakText: "Unless it rains, we'll go hiking.",
    },
    {
      id: "76-mc-13",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"As long as you try, I\'ll support you." ifadesinin Türkçesi hangisidir?',
      options: [
        "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        "Hava güzel olduğu sürece burada kalabiliriz.",
        "Özür dilemezsen gitmeyecek.",
        "Denediğin sürece seni desteklerim.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Denediğin sürece seni desteklerim.**",
      speakText: "As long as you try, I'll support you.",
    },
    {
      id: "76-mc-14",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ my book as long as you return it.** ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
      options: ["can borrowing", "can to borrow", "can borrows", "can borrow"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **can borrow**: You can borrow my book as long as you return it. (as long as)",
      speakText: "You can borrow my book as long as you return it.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "76-fb-1",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can borrow my book _____ you return it.** ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
      answer: "as long as",
      acceptedAnswers: ["as long as"],
      explanation:
        "Doğru cevap **as long as**: You can borrow my book as long as you return it. (as long as)",
      speakText: "You can borrow my book as long as you return it.",
    },
    {
      id: "76-fb-2",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'ll come provided that I _____ work early.** ("İşi erken bitirirsem gelirim.")',
      answer: "finish",
      acceptedAnswers: ["finish"],
      explanation:
        "Doğru cevap **finish**: I'll come provided that I finish work early. (provided that)",
      speakText: "I'll come provided that I finish work early.",
    },
    {
      id: "76-fb-3",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you try, I\'ll support you.** ("Denediğin sürece seni desteklerim.")',
      answer: "As long as",
      acceptedAnswers: ["As long as"],
      explanation:
        "Doğru cevap **As long as**: As long as you try, I'll support you. (destek)",
      speakText: "As long as you try, I'll support you.",
    },
    {
      id: "76-fb-4",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can borrow my book as long as you _____ it.** ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
      answer: "return",
      acceptedAnswers: ["return"],
      explanation:
        "Doğru cevap **return**: You can borrow my book as long as you return it. (as long as)",
      speakText: "You can borrow my book as long as you return it.",
    },
    {
      id: "76-fb-5",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We can stay here _____ the weather is fine.** ("Hava güzel olduğu sürece burada kalabiliriz.")',
      answer: "so long as",
      acceptedAnswers: ["so long as"],
      explanation:
        "Doğru cevap **so long as**: We can stay here so long as the weather is fine. (so long as)",
      speakText: "We can stay here so long as the weather is fine.",
    },
    {
      id: "76-fb-6",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She won\'t leave _____ you apologise.** ("Özür dilemezsen gitmeyecek.")',
      answer: "unless",
      acceptedAnswers: ["unless"],
      explanation:
        "Doğru cevap **unless**: She won't leave unless you apologise. (unless + olumsuz)",
      speakText: "She won't leave unless you apologise.",
    },
    {
      id: "76-fb-7",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She won\'t leave unless you _____.** ("Özür dilemezsen gitmeyecek.")',
      answer: "apologise",
      acceptedAnswers: ["apologise"],
      explanation:
        "Doğru cevap **apologise**: She won't leave unless you apologise. (unless + olumsuz)",
      speakText: "She won't leave unless you apologise.",
    },
    {
      id: "76-fb-8",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'ll come _____ I finish work early.** ("İşi erken bitirirsem gelirim.")',
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation:
        "Doğru cevap **provided that**: I'll come provided that I finish work early. (provided that)",
      speakText: "I'll come provided that I finish work early.",
    },
    {
      id: "76-fb-9",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Unless it _____ (rain), we\'ll go hiking.** ("Yağmur yağmazsa yürüyüşe gideceğiz.")',
      answer: "rains",
      acceptedAnswers: ["rains"],
      explanation:
        "Doğru cevap **rains**: Unless it rains, we'll go hiking. (unless)",
      speakText: "Unless it rains, we'll go hiking.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "76-tf-1",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"We can stay here so long as the weather is fine." cümlesi ("Hava güzel olduğu sürece burada kalabiliriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We can stay here so long as the weather is fine.** (so long as)",
      speakText: "We can stay here so long as the weather is fine.",
    },
    {
      id: "76-tf-2",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"As long as you tries, I\'ll support you." cümlesi ("Denediğin sürece seni desteklerim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **tries** yerine **try** gelmeli: As long as you try, I'll support you.",
    },
    {
      id: "76-tf-3",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"She won\'t leave unless you apologises." cümlesi ("Özür dilemezsen gitmeyecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **apologises** yerine **apologise** gelmeli: She won't leave unless you apologise.",
    },
    {
      id: "76-tf-4",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"Unless it rain, we\'ll go hiking." cümlesi ("Yağmur yağmazsa yürüyüşe gideceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **rain** yerine **rains** gelmeli: Unless it rains, we'll go hiking.",
    },
    {
      id: "76-tf-5",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"I\'ll come provided that I finish work early." cümlesi ("İşi erken bitirirsem gelirim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I'll come provided that I finish work early.** (provided that)",
      speakText: "I'll come provided that I finish work early.",
    },
    {
      id: "76-tf-6",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"Unless it rains, we\'ll go hiking." cümlesi ("Yağmur yağmazsa yürüyüşe gideceğiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Unless it rains, we'll go hiking.** (unless)",
      speakText: "Unless it rains, we'll go hiking.",
    },
    {
      id: "76-tf-7",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"I\'ll come provided what I finish work early." cümlesi ("İşi erken bitirirsem gelirim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **provided what** yerine **provided that** gelmeli: I'll come provided that I finish work early.",
    },
    {
      id: "76-tf-8",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"As long as you try, I\'ll support you." cümlesi ("Denediğin sürece seni desteklerim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **As long as you try, I'll support you.** (destek)",
      speakText: "As long as you try, I'll support you.",
    },
  ],
  exercisesMatching: [
    {
      id: "76-match-1",
      subtopicId: "76-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
      ],
    },
    {
      id: "76-match-2",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
      ],
    },
    {
      id: "76-match-3",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
      ],
    },
    {
      id: "76-match-4",
      subtopicId: "76-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
      ],
    },
    {
      id: "76-match-5",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
      ],
    },
    {
      id: "76-match-6",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
      ],
    },
    {
      id: "76-match-7",
      subtopicId: "76-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
      ],
    },
    {
      id: "76-match-8",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
      ],
    },
    {
      id: "76-match-9",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
      ],
    },
    {
      id: "76-match-10",
      subtopicId: "76-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
      ],
    },
    {
      id: "76-match-11",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
      ],
    },
    {
      id: "76-match-12",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
      ],
    },
    {
      id: "76-match-13",
      subtopicId: "76-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
      ],
    },
    {
      id: "76-match-14",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You can borrow my book as long as you return it.",
          right: "Geri verdiğin sürece kitabımı ödünç alabilirsin.",
        },
        {
          left: "She won't leave unless you apologise.",
          right: "Özür dilemezsen gitmeyecek.",
        },
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
      ],
    },
    {
      id: "76-match-15",
      subtopicId: "76-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Unless it rains, we'll go hiking.",
          right: "Yağmur yağmazsa yürüyüşe gideceğiz.",
        },
        {
          left: "I'll come provided that I finish work early.",
          right: "İşi erken bitirirsem gelirim.",
        },
        {
          left: "As long as you try, I'll support you.",
          right: "Denediğin sürece seni desteklerim.",
        },
        {
          left: "We can stay here so long as the weather is fine.",
          right: "Hava güzel olduğu sürece burada kalabiliriz.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "76-cw-1",
      subtopicId: "76-1",
      type: "crossword",
      rows: 7,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Unless it _____ (rain), we\'ll go hiking. ("Yağmur yağmazsa yürüyüşe gideceğiz.")',
          answer: "RAINS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ it rains, we\'ll go hiking. ("Yağmur yağmazsa yürüyüşe gideceğiz.")',
          answer: "UNLESS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She won\'t leave unless you _____. ("Özür dilemezsen gitmeyecek.")',
          answer: "APOLOGISE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'As long as you _____, I\'ll support you. ("Denediğin sürece seni desteklerim.")',
          answer: "TRY",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'You can borrow my book as long as you _____ it. ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
          answer: "RETURN",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'I\'ll come provided that I _____ work early. ("İşi erken bitirirsem gelirim.")',
          answer: "FINISH",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'We can stay here so long as the weather _____ (be) fine. ("Hava güzel olduğu sürece burada kalabiliriz.")',
          answer: "IS",
          row: 6,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "76-listen-1",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I'll come provided that I finish work early.",
      answer: "I'll come provided that I finish work early.",
      acceptedAnswers: [
        "I'll come provided that I finish work early.",
        "I'll come provided that I finish work early",
        "I will come provided that I finish work early.",
        "I will come provided that I finish work early",
      ],
      explanation:
        'Duyulan cümle: **I\'ll come provided that I finish work early.** ("İşi erken bitirirsem gelirim.")',
    },
    {
      id: "76-listen-2",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Unless it rains, we'll go hiking.",
      answer: "Unless it rains, we'll go hiking.",
      acceptedAnswers: [
        "Unless it rains, we'll go hiking.",
        "Unless it rains we'll go hiking.",
        "Unless it rains, we'll go hiking",
        "Unless it rains, we will go hiking.",
        "Unless it rains we will go hiking.",
        "Unless it rains, we will go hiking",
      ],
      explanation:
        'Duyulan cümle: **Unless it rains, we\'ll go hiking.** ("Yağmur yağmazsa yürüyüşe gideceğiz.")',
    },
    {
      id: "76-listen-3",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "As long as you try, I'll support you.",
      answer: "As long as you try, I'll support you.",
      acceptedAnswers: [
        "As long as you try, I'll support you.",
        "As long as you try I'll support you.",
        "As long as you try, I'll support you",
        "As long as you try, I will support you.",
        "As long as you try I will support you.",
        "As long as you try, I will support you",
      ],
      explanation:
        'Duyulan cümle: **As long as you try, I\'ll support you.** ("Denediğin sürece seni desteklerim.")',
    },
    {
      id: "76-listen-4",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "You can borrow my book as long as you return it.",
      answer: "You can borrow my book as long as you return it.",
      acceptedAnswers: [
        "You can borrow my book as long as you return it.",
        "You can borrow my book as long as you return it",
      ],
      explanation:
        'Duyulan cümle: **You can borrow my book as long as you return it.** ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
    },
  ],
  test: [
    {
      id: "test-76-mc-1",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"Hava güzel olduğu sürece burada kalabiliriz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We can stay here such long as the weather is fine.",
        "We can stay here so long as the weather am fine.",
        "We can stay here so long as the weather is fine.",
        "We can stay here so long as the weather are fine.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **We can stay here so long as the weather is fine.** (so long as)",
    },
    {
      id: "test-76-mc-2",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You can borrow my book as long as you _____ it.** ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
      options: ["to return", "return", "returning", "returns"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **return**: You can borrow my book as long as you return it. (as long as)",
      speakText: "You can borrow my book as long as you return it.",
    },
    {
      id: "test-76-mc-3",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We can stay here so long as the weather _____ fine.** ("Hava güzel olduğu sürece burada kalabiliriz.")',
      options: ["be", "am", "is", "are"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **is**: We can stay here so long as the weather is fine. (so long as)",
      speakText: "We can stay here so long as the weather is fine.",
    },
    {
      id: "test-76-mc-4",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **As long as you _____, I\'ll support you.** ("Denediğin sürece seni desteklerim.")',
      options: ["try", "to try", "tries", "trying"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **try**: As long as you try, I'll support you. (destek)",
      speakText: "As long as you try, I'll support you.",
    },
    {
      id: "test-76-mc-5",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'ll come provided that I _____ work early.** ("İşi erken bitirirsem gelirim.")',
      options: ["finishes", "finish", "to finish", "finishing"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **finish**: I'll come provided that I finish work early. (provided that)",
      speakText: "I'll come provided that I finish work early.",
    },
    {
      id: "test-76-mc-6",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She won\'t leave unless you _____.** ("Özür dilemezsen gitmeyecek.")',
      options: ["apologise", "to apologise", "apologises", "apologising"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **apologise**: She won't leave unless you apologise. (unless + olumsuz)",
      speakText: "She won't leave unless you apologise.",
    },
    {
      id: "test-76-mc-7",
      subtopicId: "76-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağmazsa yürüyüşe gideceğiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Unless it rain, we'll go hiking.",
        "Unless it rains, we'll go hiking.",
        "She won't leave unless you apologise.",
        "Unless it raining, we'll go hiking.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Unless it rains, we'll go hiking.** (unless)",
    },
    {
      id: "test-76-fb-1",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **As long as you _____, I\'ll support you.** ("Denediğin sürece seni desteklerim.")',
      answer: "try",
      acceptedAnswers: ["try"],
      explanation:
        "Doğru cevap **try**: As long as you try, I'll support you. (destek)",
      speakText: "As long as you try, I'll support you.",
    },
    {
      id: "test-76-fb-2",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ (borrow) my book as long as you return it.** ("Geri verdiğin sürece kitabımı ödünç alabilirsin.")',
      answer: "can borrow",
      acceptedAnswers: ["can borrow"],
      explanation:
        "Doğru cevap **can borrow**: You can borrow my book as long as you return it. (as long as)",
      speakText: "You can borrow my book as long as you return it.",
    },
    {
      id: "test-76-fb-3",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ it rains, we\'ll go hiking.** ("Yağmur yağmazsa yürüyüşe gideceğiz.")',
      answer: "Unless",
      acceptedAnswers: ["Unless"],
      explanation:
        "Doğru cevap **Unless**: Unless it rains, we'll go hiking. (unless)",
      speakText: "Unless it rains, we'll go hiking.",
    },
    {
      id: "test-76-fb-4",
      subtopicId: "76-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We can stay here so long as the weather _____ (be) fine.** ("Hava güzel olduğu sürece burada kalabiliriz.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: We can stay here so long as the weather is fine. (so long as)",
      speakText: "We can stay here so long as the weather is fine.",
    },
    {
      id: "test-76-tf-1",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"She won\'t leave unless you apologise." cümlesi ("Özür dilemezsen gitmeyecek.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She won't leave unless you apologise.** (unless + olumsuz)",
      speakText: "She won't leave unless you apologise.",
    },
    {
      id: "test-76-tf-2",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"You can borrow my book as long as you return it." cümlesi ("Geri verdiğin sürece kitabımı ödünç alabilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **You can borrow my book as long as you return it.** (as long as)",
      speakText: "You can borrow my book as long as you return it.",
    },
    {
      id: "test-76-tf-3",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"We can stay here so long as the weather am fine." cümlesi ("Hava güzel olduğu sürece burada kalabiliriz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: We can stay here so long as the weather is fine.",
    },
    {
      id: "test-76-tf-4",
      subtopicId: "76-1",
      type: "true_false",
      prompt:
        '"You can borrow my book as long as you returns it." cümlesi ("Geri verdiğin sürece kitabımı ödünç alabilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **returns** yerine **return** gelmeli: You can borrow my book as long as you return it.",
    },
    {
      id: "test-76-listen-1",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She won't leave unless you apologise.",
      answer: "She won't leave unless you apologise.",
      acceptedAnswers: [
        "She won't leave unless you apologise.",
        "She won't leave unless you apologise",
        "She will not leave unless you apologise.",
        "She will not leave unless you apologise",
        "She'll not leave unless you apologise.",
        "She'll not leave unless you apologise",
      ],
      explanation:
        'Duyulan cümle: **She won\'t leave unless you apologise.** ("Özür dilemezsen gitmeyecek.")',
    },
    {
      id: "test-76-listen-2",
      subtopicId: "76-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We can stay here so long as the weather is fine.",
      answer: "We can stay here so long as the weather is fine.",
      acceptedAnswers: [
        "We can stay here so long as the weather is fine.",
        "We can stay here so long as the weather is fine",
      ],
      explanation:
        'Duyulan cümle: **We can stay here so long as the weather is fine.** ("Hava güzel olduğu sürece burada kalabiliriz.")',
    },
  ],
};
