import type { TopicContent } from "@/data/grammar/types";

export const topicContent107: TopicContent = {
  topicId: "107",
  level: "B2",
  title: "İleri Koşul Yapıları",
  titleEng: "Advanced Conditional Structures",
  titleEx: "Unless, Provided That, Supposing, Otherwise",
  intro:
    "Koşul bildiren ifadeler, şartın tonunu **\\if\\** kelimesinden daha ince ayarlar. **\\Unless\\** «-medikçe», **\\provided that\\** «-mesi koşuluyla» anlamı verir. **\\Supposing\\** dinleyeni bir varsayımı düşünmeye çağırır: **\\Supposing you lost your job, what would you do?\\** **\\Otherwise\\** ise şart yerine getirilmezse ne olacağını söyler: **\\Hurry up; otherwise, we'll miss the bus.\\**",
  testIntro:
    "Bu test, **İleri Koşul Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **18 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (5), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "107-1",
        title: "İleri Koşul Yapıları",
        titleEn: "Advanced Conditional Structures",
        paragraphs: [
          "**\\Supposing (that)\\** «diyelim ki»: **\\Supposing you won, what would you do?\\**",
          "**\\Otherwise\\** «aksi hâlde»: **\\Hurry, otherwise you'll be late.\\**",
          "**\\Provided that\\** şartı netleştirir; resmi sözleşme dilinde yaygındır.",
          "Aynı uyarıyı **\\unless\\** ve **\\otherwise\\** ile iki biçimde yaz.",
        ],
        examplesTitle: "İleri koşul yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Supposing\\ you \\lost\\ your passport, what \\would you do\\?",
            tr: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
            note: "supposing",
          },
          {
            en: "Leave now, \\otherwise\\ you \\will miss\\ the train.",
            tr: "Hemen çık, yoksa treni kaçırırsın.",
            note: "otherwise",
          },
          {
            en: "I'll sign \\provided that\\ the terms \\are\\ fair.",
            tr: "Şartlar adilse imzalarım.",
            note: "provided that",
          },
          {
            en: "You \\can't enter\\ \\unless\\ you \\have\\ a ticket.",
            tr: "Biletin yoksa giremezsin.",
            note: "unless",
          },
          {
            en: "\\Suppose\\ it \\rains\\ — \\shall we cancel\\?",
            tr: "Yağmur yağarsa iptal edelim mi?",
            note: "suppose",
          },
          {
            en: "Save your work; \\otherwise\\ you \\might lose\\ it.",
            tr: "İşini kaydet; yoksa kaybedebilirsin.",
            note: "otherwise + might",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "107-mc-1",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Hemen çık, yoksa treni kaçırırsın." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Leave now, otherwise you will miss the train.",
        "Supposing you lost your passport, what would you do?",
        "Leave now, otherwise you will to miss the train.",
        "Leave now, otherwise you will misses the train.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Leave now, otherwise you will miss the train.** (otherwise)",
    },
    {
      id: "107-mc-2",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Supposing you lost your passport, what _____?** ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
      options: [
        "would you does",
        "would you are",
        "woulds you do",
        "would you do",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **would you do**: Supposing you lost your passport, what would you do? (supposing)",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "107-mc-3",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'ll sign provided that the terms _____ fair.** ("Şartlar adilse imzalarım.")',
      options: ["am", "be", "is", "are"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **are**: I'll sign provided that the terms are fair. (provided that)",
      speakText: "I'll sign provided that the terms are fair.",
    },
    {
      id: "107-mc-4",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Suppose it _____ — shall we cancel?** ("Yağmur yağarsa iptal edelim mi?")',
      options: ["rain", "rains", "raining", "is rain"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **rains**: Suppose it rains — shall we cancel? (suppose)",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-mc-5",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"İşini kaydet; yoksa kaybedebilirsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Save your work; otherwise you might lose it.",
        "Save your work; otherwise you might to lose it.",
        "I'll sign provided that the terms are fair.",
        "Save your work; otherwise you might loses it.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Save your work; otherwise you might lose it.** (otherwise + might)",
    },
    {
      id: "107-mc-6",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Supposing you lost your passport, what would you do?" ifadesinin Türkçesi hangisidir?',
      options: [
        "İşini kaydet; yoksa kaybedebilirsin.",
        "Biletin yoksa giremezsin.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        "Yağmur yağarsa iptal edelim mi?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Diyelim ki pasaportunu kaybettin, ne yapardın?**",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "107-mc-7",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Suppose it rains — shall we cancel?" ifadesinin Türkçesi hangisidir?',
      options: [
        "İşini kaydet; yoksa kaybedebilirsin.",
        "Biletin yoksa giremezsin.",
        "Yağmur yağarsa iptal edelim mi?",
        "Hemen çık, yoksa treni kaçırırsın.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yağmur yağarsa iptal edelim mi?**",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-mc-8",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Save your work; otherwise you might lose it." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşini kaydet; yoksa kaybedebilirsin.",
        "Şartlar adilse imzalarım.",
        "Yağmur yağarsa iptal edelim mi?",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **İşini kaydet; yoksa kaybedebilirsin.**",
      speakText: "Save your work; otherwise you might lose it.",
    },
    {
      id: "107-mc-9",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Save your work; otherwise you _____ it.** ("İşini kaydet; yoksa kaybedebilirsin.")',
      options: ["might loses", "might losing", "might to lose", "might lose"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **might lose**: Save your work; otherwise you might lose it. (otherwise + might)",
      speakText: "Save your work; otherwise you might lose it.",
    },
    {
      id: "107-mc-10",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I\'ll sign _____ the terms are fair.** ("Şartlar adilse imzalarım.")',
      options: ["provided that", "provided what"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **provided that**: I'll sign provided that the terms are fair. (provided that)",
      speakText: "I'll sign provided that the terms are fair.",
    },
    {
      id: "107-mc-11",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"I\'ll sign provided that the terms are fair." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hemen çık, yoksa treni kaçırırsın.",
        "Şartlar adilse imzalarım.",
        "Yağmur yağarsa iptal edelim mi?",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Şartlar adilse imzalarım.**",
      speakText: "I'll sign provided that the terms are fair.",
    },
    {
      id: "107-mc-12",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Suppose it rains — _____?** ("Yağmur yağarsa iptal edelim mi?")',
      options: [
        "shall we canceling",
        "shall we cancels",
        "shall we to cancel",
        "shall we cancel",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **shall we cancel**: Suppose it rains — shall we cancel? (suppose)",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-mc-13",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Leave now, otherwise you will miss the train." ifadesinin Türkçesi hangisidir?',
      options: [
        "İşini kaydet; yoksa kaybedebilirsin.",
        "Yağmur yağarsa iptal edelim mi?",
        "Hemen çık, yoksa treni kaçırırsın.",
        "Diyelim ki pasaportunu kaybettin, ne yapardın?",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hemen çık, yoksa treni kaçırırsın.**",
      speakText: "Leave now, otherwise you will miss the train.",
    },
    {
      id: "107-mc-14",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Leave now, otherwise you _____ the train.** ("Hemen çık, yoksa treni kaçırırsın.")',
      options: ["will missing", "will to miss", "will misses", "will miss"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will miss**: Leave now, otherwise you will miss the train. (otherwise)",
      speakText: "Leave now, otherwise you will miss the train.",
    },
    {
      id: "107-mc-15",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"You can\'t enter unless you have a ticket." ifadesinin Türkçesi hangisidir?',
      options: [
        "Şartlar adilse imzalarım.",
        "Hemen çık, yoksa treni kaçırırsın.",
        "İşini kaydet; yoksa kaybedebilirsin.",
        "Biletin yoksa giremezsin.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Biletin yoksa giremezsin.**",
      speakText: "You can't enter unless you have a ticket.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "107-fb-1",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ it rains — shall we cancel?** ("Yağmur yağarsa iptal edelim mi?")',
      answer: "Suppose",
      acceptedAnswers: ["Suppose"],
      explanation:
        "Doğru cevap **Suppose**: Suppose it rains — shall we cancel? (suppose)",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-fb-2",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Supposing you lost your passport, what _____?** ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
      answer: "would you do",
      acceptedAnswers: ["would you do"],
      explanation:
        "Doğru cevap **would you do**: Supposing you lost your passport, what would you do? (supposing)",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "107-fb-3",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ (enter) unless you have a ticket.** ("Biletin yoksa giremezsin.")',
      answer: "can't enter",
      acceptedAnswers: ["can't enter", "cannot enter"],
      explanation:
        "Doğru cevap **can't enter**: You can't enter unless you have a ticket. (unless)",
      speakText: "You can't enter unless you have a ticket.",
    },
    {
      id: "107-fb-4",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can\'t enter _____ you have a ticket.** ("Biletin yoksa giremezsin.")',
      answer: "unless",
      acceptedAnswers: ["unless"],
      explanation:
        "Doğru cevap **unless**: You can't enter unless you have a ticket. (unless)",
      speakText: "You can't enter unless you have a ticket.",
    },
    {
      id: "107-fb-5",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Suppose it _____ (rain) — shall we cancel?** ("Yağmur yağarsa iptal edelim mi?")',
      answer: "rains",
      acceptedAnswers: ["rains"],
      explanation:
        "Doğru cevap **rains**: Suppose it rains — shall we cancel? (suppose)",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-fb-6",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Suppose it rains — _____ (cancel)?** ("Yağmur yağarsa iptal edelim mi?")',
      answer: "shall we cancel",
      acceptedAnswers: ["shall we cancel"],
      explanation:
        "Doğru cevap **shall we cancel**: Suppose it rains — shall we cancel? (suppose)",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-fb-7",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Leave now, _____ you will miss the train.** ("Hemen çık, yoksa treni kaçırırsın.")',
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation:
        "Doğru cevap **otherwise**: Leave now, otherwise you will miss the train. (otherwise)",
      speakText: "Leave now, otherwise you will miss the train.",
    },
    {
      id: "107-fb-8",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You can\'t enter unless you _____ a ticket.** ("Biletin yoksa giremezsin.")',
      answer: "have",
      acceptedAnswers: ["have"],
      explanation:
        "Doğru cevap **have**: You can't enter unless you have a ticket. (unless)",
      speakText: "You can't enter unless you have a ticket.",
    },
    {
      id: "107-fb-9",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you lost your passport, what would you do?** ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
      answer: "Supposing",
      acceptedAnswers: ["Supposing"],
      explanation:
        "Doğru cevap **Supposing**: Supposing you lost your passport, what would you do? (supposing)",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "107-fb-10",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Save your work; otherwise you _____ (lose) it.** ("İşini kaydet; yoksa kaybedebilirsin.")',
      answer: "might lose",
      acceptedAnswers: ["might lose"],
      explanation:
        "Doğru cevap **might lose**: Save your work; otherwise you might lose it. (otherwise + might)",
      speakText: "Save your work; otherwise you might lose it.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "107-tf-1",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t to enter unless you have a ticket." cümlesi ("Biletin yoksa giremezsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **can't to enter** yerine **can't enter** gelmeli: You can't enter unless you have a ticket.",
    },
    {
      id: "107-tf-2",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms am fair." cümlesi ("Şartlar adilse imzalarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **are** gelmeli: I'll sign provided that the terms are fair.",
    },
    {
      id: "107-tf-3",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might lose it." cümlesi ("İşini kaydet; yoksa kaybedebilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Save your work; otherwise you might lose it.** (otherwise + might)",
      speakText: "Save your work; otherwise you might lose it.",
    },
    {
      id: "107-tf-4",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you do?" cümlesi ("Diyelim ki pasaportunu kaybettin, ne yapardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Supposing you lost your passport, what would you do?** (supposing)",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "107-tf-5",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Supposing you lost your passport, what would you does?" cümlesi ("Diyelim ki pasaportunu kaybettin, ne yapardın?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **would you does** yerine **would you do** gelmeli: Supposing you lost your passport, what would you do?",
    },
    {
      id: "107-tf-6",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Save your work; otherwise you might to lose it." cümlesi ("İşini kaydet; yoksa kaybedebilirsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **might to lose** yerine **might lose** gelmeli: Save your work; otherwise you might lose it.",
    },
    {
      id: "107-tf-7",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancel?" cümlesi ("Yağmur yağarsa iptal edelim mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Suppose it rains — shall we cancel?** (suppose)",
      speakText: "Suppose it rains — shall we cancel?",
    },
    {
      id: "107-tf-8",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will miss the train." cümlesi ("Hemen çık, yoksa treni kaçırırsın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Leave now, otherwise you will miss the train.** (otherwise)",
      speakText: "Leave now, otherwise you will miss the train.",
    },
  ],
  exercisesMatching: [
    {
      id: "107-match-1",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-2",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
    {
      id: "107-match-3",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-4",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
      ],
    },
    {
      id: "107-match-5",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-6",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
    {
      id: "107-match-7",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
      ],
    },
    {
      id: "107-match-8",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
      ],
    },
    {
      id: "107-match-9",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
      ],
    },
    {
      id: "107-match-10",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
      ],
    },
    {
      id: "107-match-11",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
    {
      id: "107-match-12",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
      ],
    },
    {
      id: "107-match-13",
      subtopicId: "107-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Suppose it rains — shall we cancel?",
          right: "Yağmur yağarsa iptal edelim mi?",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
    {
      id: "107-match-14",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Supposing you lost your passport, what would you do?",
          right: "Diyelim ki pasaportunu kaybettin, ne yapardın?",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
    {
      id: "107-match-15",
      subtopicId: "107-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "You can't enter unless you have a ticket.",
          right: "Biletin yoksa giremezsin.",
        },
        {
          left: "Leave now, otherwise you will miss the train.",
          right: "Hemen çık, yoksa treni kaçırırsın.",
        },
        {
          left: "Save your work; otherwise you might lose it.",
          right: "İşini kaydet; yoksa kaybedebilirsin.",
        },
        {
          left: "I'll sign provided that the terms are fair.",
          right: "Şartlar adilse imzalarım.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "107-cw-1",
      subtopicId: "107-1",
      type: "crossword",
      rows: 8,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Leave now, _____ you will miss the train. ("Hemen çık, yoksa treni kaçırırsın.")',
          answer: "OTHERWISE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Supposing you _____ (lose) your passport, what would you do? ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
          answer: "LOST",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ it rains — shall we cancel? ("Yağmur yağarsa iptal edelim mi?")',
          answer: "SUPPOSE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'You can\'t enter unless you _____ a ticket. ("Biletin yoksa giremezsin.")',
          answer: "HAVE",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I\'ll sign provided that the terms _____ (be) fair. ("Şartlar adilse imzalarım.")',
          answer: "ARE",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '_____ you lost your passport, what would you do? ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
          answer: "SUPPOSING",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'You can\'t enter _____ you have a ticket. ("Biletin yoksa giremezsin.")',
          answer: "UNLESS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'Suppose it _____ (rain) — shall we cancel? ("Yağmur yağarsa iptal edelim mi?")',
          answer: "RAINS",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "107-listen-1",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Supposing you lost your passport, what would you do?",
      answer: "Supposing you lost your passport, what would you do?",
      acceptedAnswers: [
        "Supposing you lost your passport, what would you do?",
        "Supposing you lost your passport what would you do?",
        "Supposing you lost your passport, what would you do",
      ],
      explanation:
        'Duyulan cümle: **Supposing you lost your passport, what would you do?** ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
    },
    {
      id: "107-listen-2",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Save your work; otherwise you might lose it.",
      answer: "Save your work; otherwise you might lose it.",
      acceptedAnswers: [
        "Save your work; otherwise you might lose it.",
        "Save your work otherwise you might lose it.",
        "Save your work; otherwise you might lose it",
      ],
      explanation:
        'Duyulan cümle: **Save your work; otherwise you might lose it.** ("İşini kaydet; yoksa kaybedebilirsin.")',
    },
    {
      id: "107-listen-3",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Leave now, otherwise you will miss the train.",
      answer: "Leave now, otherwise you will miss the train.",
      acceptedAnswers: [
        "Leave now, otherwise you will miss the train.",
        "Leave now otherwise you will miss the train.",
        "Leave now, otherwise you will miss the train",
        "Leave now, otherwise you'll miss the train.",
        "Leave now otherwise you'll miss the train.",
        "Leave now, otherwise you'll miss the train",
      ],
      explanation:
        'Duyulan cümle: **Leave now, otherwise you will miss the train.** ("Hemen çık, yoksa treni kaçırırsın.")',
    },
    {
      id: "107-listen-4",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "I'll sign provided that the terms are fair.",
      answer: "I'll sign provided that the terms are fair.",
      acceptedAnswers: [
        "I'll sign provided that the terms are fair.",
        "I'll sign provided that the terms are fair",
        "I will sign provided that the terms are fair.",
        "I will sign provided that the terms are fair",
      ],
      explanation:
        'Duyulan cümle: **I\'ll sign provided that the terms are fair.** ("Şartlar adilse imzalarım.")',
    },
  ],
  test: [
    {
      id: "test-107-mc-1",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Yağmur yağarsa iptal edelim mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rain — shall we cancel?",
        "Suppose it rains — shall we canceling?",
        "Suppose it raining — shall we cancel?",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Suppose it rains — shall we cancel?** (suppose)",
    },
    {
      id: "test-107-mc-2",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Şartlar adilse imzalarım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I'll sign provided what the terms are fair.",
        "I'll sign provided that the terms are fair.",
        "I'll sign provided that the terms am fair.",
        "I'll sign provided that the terms is fair.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I'll sign provided that the terms are fair.** (provided that)",
    },
    {
      id: "test-107-mc-3",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____ unless you have a ticket.** ("Biletin yoksa giremezsin.")',
      options: [
        "can't entering",
        "can't enter",
        "can't enters",
        "can't to enter",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **can't enter**: You can't enter unless you have a ticket. (unless)",
      speakText: "You can't enter unless you have a ticket.",
    },
    {
      id: "test-107-mc-4",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You can\'t enter unless you _____ a ticket.** ("Biletin yoksa giremezsin.")',
      options: ["is", "has", "having", "have"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **have**: You can't enter unless you have a ticket. (unless)",
      speakText: "You can't enter unless you have a ticket.",
    },
    {
      id: "test-107-mc-5",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Biletin yoksa giremezsin." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You can't enters unless you have a ticket.",
        "You can't enter unless you has a ticket.",
        "You can't enter unless you having a ticket.",
        "You can't enter unless you have a ticket.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **You can't enter unless you have a ticket.** (unless)",
    },
    {
      id: "test-107-mc-6",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        '"Diyelim ki pasaportunu kaybettin, ne yapardın?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Supposing you losing your passport, what would you do?",
        "Supposing you lost your passport, what would you do?",
        "Supposing you losed your passport, what would you do?",
        "Supposing you lost your passport, what would you does?",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Supposing you lost your passport, what would you do?** (supposing)",
    },
    {
      id: "test-107-mc-7",
      subtopicId: "107-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Supposing you _____ your passport, what would you do?** ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
      options: ["losing", "losed", "lose", "lost"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **lost**: Supposing you lost your passport, what would you do? (supposing)",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "test-107-fb-1",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Leave now, otherwise you _____ (miss) the train.** ("Hemen çık, yoksa treni kaçırırsın.")',
      answer: "will miss",
      acceptedAnswers: ["will miss"],
      explanation:
        "Doğru cevap **will miss**: Leave now, otherwise you will miss the train. (otherwise)",
      speakText: "Leave now, otherwise you will miss the train.",
    },
    {
      id: "test-107-fb-2",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Save your work; _____ you might lose it.** ("İşini kaydet; yoksa kaybedebilirsin.")',
      answer: "otherwise",
      acceptedAnswers: ["otherwise"],
      explanation:
        "Doğru cevap **otherwise**: Save your work; otherwise you might lose it. (otherwise + might)",
      speakText: "Save your work; otherwise you might lose it.",
    },
    {
      id: "test-107-fb-3",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'ll sign _____ the terms are fair.** ("Şartlar adilse imzalarım.")',
      answer: "provided that",
      acceptedAnswers: ["provided that"],
      explanation:
        "Doğru cevap **provided that**: I'll sign provided that the terms are fair. (provided that)",
      speakText: "I'll sign provided that the terms are fair.",
    },
    {
      id: "test-107-fb-4",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Supposing you _____ (lose) your passport, what would you do?** ("Diyelim ki pasaportunu kaybettin, ne yapardın?")',
      answer: "lost",
      acceptedAnswers: ["lost"],
      explanation:
        "Doğru cevap **lost**: Supposing you lost your passport, what would you do? (supposing)",
      speakText: "Supposing you lost your passport, what would you do?",
    },
    {
      id: "test-107-fb-5",
      subtopicId: "107-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I\'ll sign provided that the terms _____ (be) fair.** ("Şartlar adilse imzalarım.")',
      answer: "are",
      acceptedAnswers: ["are"],
      explanation:
        "Doğru cevap **are**: I'll sign provided that the terms are fair. (provided that)",
      speakText: "I'll sign provided that the terms are fair.",
    },
    {
      id: "test-107-tf-1",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"I\'ll sign provided that the terms are fair." cümlesi ("Şartlar adilse imzalarım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I'll sign provided that the terms are fair.** (provided that)",
      speakText: "I'll sign provided that the terms are fair.",
    },
    {
      id: "test-107-tf-2",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Leave now, otherwise you will to miss the train." cümlesi ("Hemen çık, yoksa treni kaçırırsın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will to miss** yerine **will miss** gelmeli: Leave now, otherwise you will miss the train.",
    },
    {
      id: "test-107-tf-3",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"Suppose it rains — shall we cancels?" cümlesi ("Yağmur yağarsa iptal edelim mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **shall we cancels** yerine **shall we cancel** gelmeli: Suppose it rains — shall we cancel?",
    },
    {
      id: "test-107-tf-4",
      subtopicId: "107-1",
      type: "true_false",
      prompt:
        '"You can\'t enter unless you have a ticket." cümlesi ("Biletin yoksa giremezsin.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **You can't enter unless you have a ticket.** (unless)",
      speakText: "You can't enter unless you have a ticket.",
    },
    {
      id: "test-107-listen-1",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "You can't enter unless you have a ticket.",
      answer: "You can't enter unless you have a ticket.",
      acceptedAnswers: [
        "You can't enter unless you have a ticket.",
        "You can't enter unless you have a ticket",
        "You cannot enter unless you have a ticket.",
        "You cannot enter unless you have a ticket",
        "You can't enter unless you've a ticket.",
        "You can't enter unless you've a ticket",
        "You cannot enter unless you've a ticket.",
        "You cannot enter unless you've a ticket",
      ],
      explanation:
        'Duyulan cümle: **You can\'t enter unless you have a ticket.** ("Biletin yoksa giremezsin.")',
    },
    {
      id: "test-107-listen-2",
      subtopicId: "107-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Suppose it rains — shall we cancel?",
      answer: "Suppose it rains — shall we cancel?",
      acceptedAnswers: [
        "Suppose it rains — shall we cancel?",
        "Suppose it rains — shall we cancel",
      ],
      explanation:
        'Duyulan cümle: **Suppose it rains — shall we cancel?** ("Yağmur yağarsa iptal edelim mi?")',
    },
  ],
};
