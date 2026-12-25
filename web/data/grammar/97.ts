import type { TopicContent } from "@/data/grammar/types";

export const topicContent97: TopicContent = {
  topicId: "97",
  level: "B1",
  title: "Zıtlık Yapıları",
  titleEng: "Contrast Structures",
  titleEx: "Although, Despite, In Spite Of",
  intro:
    "Beklenenin tersine giden durumları anlatırken aynı «rağmen» anlamı iki farklı yapıyla kurulur. **\\Although\\** ardından tam cümle gelir: **\\Although it was raining, we went out.\\** **\\Despite\\** ve **\\in spite of\\** ardından ise isim ya da **\\-ing\\** gelir: **\\Despite the rain, we went out.\\** **\\Despite\\** kelimesinin yanına **\\of\\** eklenmez; **\\although\\** kullanılan cümlede ayrıca **\\but\\** da söylenmez.",
  testIntro:
    "Bu test, **Zıtlık Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "97-1",
        title: "Zıtlık Yapıları",
        titleEn: "Contrast Structures",
        paragraphs: [
          "**\\Although\\** / **\\though\\** + cümle: **\\Although it rained, we had fun.\\**",
          "**\\Despite\\** / **\\in spite of\\** + isim / **\\‑ing\\**: **\\Despite the rain, we had fun.\\**",
          "Aynı anlam; yapı farklı — **\\although\\** yan cümle, **\\despite\\** isim öbeği.",
          "Aynı zıtlığı hem **\\although\\** hem **\\despite\\** ile yaz.",
        ],
        examplesTitle: "Zıtlık yapıları",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Although\\ he \\is young\\, he is experienced.",
            tr: "Genç olmasına rağmen deneyimli.",
            note: "although + cümle",
          },
          {
            en: "\\Despite\\ the rain, the match \\continued\\.",
            tr: "Yağmura rağmen maç devam etti.",
            note: "despite + noun",
          },
          {
            en: "\\In spite of\\ \\feeling\\ tired, she \\finished\\.",
            tr: "Yorgun hissetmesine rağmen bitirdi.",
            note: "in spite of + -ing",
          },
          {
            en: "He passed, \\though\\ he \\hadn't revised\\ much.",
            tr: "Çok tekrar yapmasa da geçti.",
            note: "though",
          },
          {
            en: "\\Despite\\ her age, she \\runs\\ marathons.",
            tr: "Yaşına rağmen maraton koşuyor.",
            note: "despite",
          },
          {
            en: "\\Although\\ it \\was cold\\, we \\swam\\.",
            tr: "Hava soğuk olmasına rağmen yüzdük.",
            note: "although",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "97-mc-1",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"In spite of feeling tired, she finished." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok tekrar yapmasa da geçti.",
        "Yaşına rağmen maraton koşuyor.",
        "Hava soğuk olmasına rağmen yüzdük.",
        "Yorgun hissetmesine rağmen bitirdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yorgun hissetmesine rağmen bitirdi.**",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "97-mc-2",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **In spite of _____ tired, she finished.** ("Yorgun hissetmesine rağmen bitirdi.")',
      options: ["feel", "felt", "feeling", "to feel"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **feeling**: In spite of feeling tired, she finished. (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "97-mc-3",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Yaşına rağmen maraton koşuyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Despite her age, she run marathons.",
        "Despite her age, she running marathons.",
        "Although her age, she runs marathons.",
        "Despite her age, she runs marathons.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Despite her age, she runs marathons.** (despite)",
    },
    {
      id: "97-mc-4",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the rain, the match continued.** ("Yağmura rağmen maç devam etti.")',
      options: ["Although", "Despite"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Despite**: Despite the rain, the match continued. (despite + noun)",
      speakText: "Despite the rain, the match continued.",
    },
    {
      id: "97-mc-5",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Although he is young, he is experienced." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok tekrar yapmasa da geçti.",
        "Genç olmasına rağmen deneyimli.",
        "Yağmura rağmen maç devam etti.",
        "Yaşına rağmen maraton koşuyor.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Genç olmasına rağmen deneyimli.**",
      speakText: "Although he is young, he is experienced.",
    },
    {
      id: "97-mc-6",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ it was cold, we swam.** ("Hava soğuk olmasına rağmen yüzdük.")',
      options: ["Despite", "Although"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Although**: Although it was cold, we swam. (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "97-mc-7",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Despite her age, she _____ marathons.** ("Yaşına rağmen maraton koşuyor.")',
      options: ["run", "is run", "runs", "running"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **runs**: Despite her age, she runs marathons. (despite)",
      speakText: "Despite her age, she runs marathons.",
    },
    {
      id: "97-mc-8",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Genç olmasına rağmen deneyimli." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Although he am young, he is experienced.",
        "Despite he is young, he is experienced.",
        "Although he is young, he is experienced.",
        "Although he are young, he is experienced.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Although he is young, he is experienced.** (although + cümle)",
    },
    {
      id: "97-mc-9",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun hissetmesine rağmen bitirdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "In spite of feel tired, she finished.",
        "In spite of feeling tired, she finished.",
        "In spite of to feel tired, she finished.",
        "Though feeling tired, she finished.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **In spite of feeling tired, she finished.** (in spite of + -ing)",
    },
    {
      id: "97-mc-10",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Despite the rain, the match continued." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yağmura rağmen maç devam etti.",
        "Çok tekrar yapmasa da geçti.",
        "Yorgun hissetmesine rağmen bitirdi.",
        "Genç olmasına rağmen deneyimli.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yağmura rağmen maç devam etti.**",
      speakText: "Despite the rain, the match continued.",
    },
    {
      id: "97-mc-11",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Hava soğuk olmasına rağmen yüzdük." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Although it was cold, we swam.",
        "Despite it was cold, we swam.",
        "Although it were cold, we swam.",
        "Although it be cold, we swam.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Although it was cold, we swam.** (although)",
    },
    {
      id: "97-mc-12",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"He passed, though he hadn\'t revised much." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çok tekrar yapmasa da geçti.",
        "Genç olmasına rağmen deneyimli.",
        "Yaşına rağmen maraton koşuyor.",
        "Yorgun hissetmesine rağmen bitirdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Çok tekrar yapmasa da geçti.**",
      speakText: "He passed, though he hadn't revised much.",
    },
    {
      id: "97-mc-13",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He passed, _____ he hadn\'t revised much.** ("Çok tekrar yapmasa da geçti.")',
      options: ["though", "in spite of"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **though**: He passed, though he hadn't revised much. (though)",
      speakText: "He passed, though he hadn't revised much.",
    },
    {
      id: "97-mc-14",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Although it was cold, we swam." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun hissetmesine rağmen bitirdi.",
        "Çok tekrar yapmasa da geçti.",
        "Hava soğuk olmasına rağmen yüzdük.",
        "Yağmura rağmen maç devam etti.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hava soğuk olmasına rağmen yüzdük.**",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "97-mc-15",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Çok tekrar yapmasa da geçti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He passed, though he hadn't revised much.",
        "He passed, though he hasn't revised much.",
        "He passed, in spite of he hadn't revised much.",
        "He passed, though he haven't revised much.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He passed, though he hadn't revised much.** (though)",
    },
    {
      id: "97-mc-16",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Yağmura rağmen maç devam etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Despite the rain, the match continue.",
        "Despite the rain, the match continuing.",
        "Although the rain, the match continued.",
        "Despite the rain, the match continued.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Despite the rain, the match continued.** (despite + noun)",
    },
    {
      id: "97-mc-17",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        '"Despite her age, she runs marathons." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun hissetmesine rağmen bitirdi.",
        "Yaşına rağmen maraton koşuyor.",
        "Genç olmasına rağmen deneyimli.",
        "Yağmura rağmen maç devam etti.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yaşına rağmen maraton koşuyor.**",
      speakText: "Despite her age, she runs marathons.",
    },
    {
      id: "97-mc-18",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He passed, though he _____ much.** ("Çok tekrar yapmasa da geçti.")',
      options: [
        "hadn't revised",
        "don't revised",
        "haven't revised",
        "hasn't revised",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **hadn't revised**: He passed, though he hadn't revised much. (though)",
      speakText: "He passed, though he hadn't revised much.",
    },
    {
      id: "97-mc-19",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **In spite of feeling tired, she _____.** ("Yorgun hissetmesine rağmen bitirdi.")',
      options: ["finished", "finish", "finishing"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **finished**: In spite of feeling tired, she finished. (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "97-fb-1",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ he is young, he is experienced.** ("Genç olmasına rağmen deneyimli.")',
      answer: "Although",
      acceptedAnswers: ["Although"],
      explanation:
        "Doğru cevap **Although**: Although he is young, he is experienced. (although + cümle)",
      speakText: "Although he is young, he is experienced.",
    },
    {
      id: "97-fb-2",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ her age, she runs marathons.** ("Yaşına rağmen maraton koşuyor.")',
      answer: "Despite",
      acceptedAnswers: ["Despite"],
      explanation:
        "Doğru cevap **Despite**: Despite her age, she runs marathons. (despite)",
      speakText: "Despite her age, she runs marathons.",
    },
    {
      id: "97-fb-3",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Despite the rain, the match _____ (continue).** ("Yağmura rağmen maç devam etti.")',
      answer: "continued",
      acceptedAnswers: ["continued"],
      explanation:
        "Doğru cevap **continued**: Despite the rain, the match continued. (despite + noun)",
      speakText: "Despite the rain, the match continued.",
    },
    {
      id: "97-fb-4",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Although it was cold, we _____ (swim).** ("Hava soğuk olmasına rağmen yüzdük.")',
      answer: "swam",
      acceptedAnswers: ["swam"],
      explanation:
        "Doğru cevap **swam**: Although it was cold, we swam. (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "97-fb-5",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **In spite of feeling tired, she _____ (finish).** ("Yorgun hissetmesine rağmen bitirdi.")',
      answer: "finished",
      acceptedAnswers: ["finished"],
      explanation:
        "Doğru cevap **finished**: In spite of feeling tired, she finished. (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "97-fb-6",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **In spite of _____ (feel) tired, she finished.** ("Yorgun hissetmesine rağmen bitirdi.")',
      answer: "feeling",
      acceptedAnswers: ["feeling"],
      explanation:
        "Doğru cevap **feeling**: In spite of feeling tired, she finished. (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "97-fb-7",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Although he _____, he is experienced.** ("Genç olmasına rağmen deneyimli.")',
      answer: "is young",
      acceptedAnswers: ["is young"],
      explanation:
        "Doğru cevap **is young**: Although he is young, he is experienced. (although + cümle)",
      speakText: "Although he is young, he is experienced.",
    },
    {
      id: "97-fb-8",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ the rain, the match continued.** ("Yağmura rağmen maç devam etti.")',
      answer: "Despite",
      acceptedAnswers: ["Despite"],
      explanation:
        "Doğru cevap **Despite**: Despite the rain, the match continued. (despite + noun)",
      speakText: "Despite the rain, the match continued.",
    },
    {
      id: "97-fb-9",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ it was cold, we swam.** ("Hava soğuk olmasına rağmen yüzdük.")',
      answer: "Although",
      acceptedAnswers: ["Although"],
      explanation:
        "Doğru cevap **Although**: Although it was cold, we swam. (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "97-fb-10",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He passed, though he _____ much.** ("Çok tekrar yapmasa da geçti.")',
      answer: "hadn't revised",
      acceptedAnswers: ["hadn't revised", "had not revised"],
      explanation:
        "Doğru cevap **hadn't revised**: He passed, though he hadn't revised much. (though)",
      speakText: "He passed, though he hadn't revised much.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "97-tf-1",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Despite her age, she run marathons." cümlesi ("Yaşına rağmen maraton koşuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **run** yerine **runs** gelmeli: Despite her age, she runs marathons.",
    },
    {
      id: "97-tf-2",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Despite the rain, the match continued." cümlesi ("Yağmura rağmen maç devam etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Despite the rain, the match continued.** (despite + noun)",
      speakText: "Despite the rain, the match continued.",
    },
    {
      id: "97-tf-3",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"He passed, in spite of he hadn\'t revised much." cümlesi ("Çok tekrar yapmasa da geçti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **in spite of** yerine **though** gelmeli: He passed, though he hadn't revised much.",
    },
    {
      id: "97-tf-4",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Although he am young, he is experienced." cümlesi ("Genç olmasına rağmen deneyimli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am young** yerine **is young** gelmeli: Although he is young, he is experienced.",
    },
    {
      id: "97-tf-5",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Although it was cold, we swam." cümlesi ("Hava soğuk olmasına rağmen yüzdük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Although it was cold, we swam.** (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "97-tf-6",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Despite her age, she runs marathons." cümlesi ("Yaşına rağmen maraton koşuyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Despite her age, she runs marathons.** (despite)",
      speakText: "Despite her age, she runs marathons.",
    },
    {
      id: "97-tf-7",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Despite the rain, the match continuing." cümlesi ("Yağmura rağmen maç devam etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **continuing** yerine **continued** gelmeli: Despite the rain, the match continued.",
    },
    {
      id: "97-tf-8",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"He passed, though he hadn\'t revised much." cümlesi ("Çok tekrar yapmasa da geçti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He passed, though he hadn't revised much.** (though)",
      speakText: "He passed, though he hadn't revised much.",
    },
  ],
  exercisesMatching: [
    {
      id: "97-match-1",
      subtopicId: "97-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
      ],
    },
    {
      id: "97-match-2",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
      ],
    },
    {
      id: "97-match-3",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
      ],
    },
    {
      id: "97-match-4",
      subtopicId: "97-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
      ],
    },
    {
      id: "97-match-5",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
      ],
    },
    {
      id: "97-match-6",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
      ],
    },
    {
      id: "97-match-7",
      subtopicId: "97-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
      ],
    },
    {
      id: "97-match-8",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
      ],
    },
    {
      id: "97-match-9",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
      ],
    },
    {
      id: "97-match-10",
      subtopicId: "97-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
      ],
    },
    {
      id: "97-match-11",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Although it was cold, we swam.",
          right: "Hava soğuk olmasına rağmen yüzdük.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
      ],
    },
    {
      id: "97-match-12",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
      ],
    },
    {
      id: "97-match-13",
      subtopicId: "97-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
      ],
    },
    {
      id: "97-match-14",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
        {
          left: "Despite the rain, the match continued.",
          right: "Yağmura rağmen maç devam etti.",
        },
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
      ],
    },
    {
      id: "97-match-15",
      subtopicId: "97-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "In spite of feeling tired, she finished.",
          right: "Yorgun hissetmesine rağmen bitirdi.",
        },
        {
          left: "Despite her age, she runs marathons.",
          right: "Yaşına rağmen maraton koşuyor.",
        },
        {
          left: "Although he is young, he is experienced.",
          right: "Genç olmasına rağmen deneyimli.",
        },
        {
          left: "He passed, though he hadn't revised much.",
          right: "Çok tekrar yapmasa da geçti.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "97-cw-1",
      subtopicId: "97-1",
      type: "crossword",
      rows: 8,
      cols: 9,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'In spite of feeling tired, she _____ (finish). ("Yorgun hissetmesine rağmen bitirdi.")',
          answer: "FINISHED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Despite the rain, the match _____ (continue). ("Yağmura rağmen maç devam etti.")',
          answer: "CONTINUED",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ the rain, the match continued. ("Yağmura rağmen maç devam etti.")',
          answer: "DESPITE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Although it was cold, we _____ (swim). ("Hava soğuk olmasına rağmen yüzdük.")',
          answer: "SWAM",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'In spite of _____ (feel) tired, she finished. ("Yorgun hissetmesine rağmen bitirdi.")',
          answer: "FEELING",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '_____ he is young, he is experienced. ("Genç olmasına rağmen deneyimli.")',
          answer: "ALTHOUGH",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'Despite her age, she _____ (run) marathons. ("Yaşına rağmen maraton koşuyor.")',
          answer: "RUNS",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'He passed, _____ he hadn\'t revised much. ("Çok tekrar yapmasa da geçti.")',
          answer: "THOUGH",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "97-listen-1",
      subtopicId: "97-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Although it was cold, we swam.",
      answer: "Although it was cold, we swam.",
      acceptedAnswers: [
        "Although it was cold, we swam.",
        "Although it was cold we swam.",
        "Although it was cold, we swam",
      ],
      explanation:
        'Duyulan cümle: **Although it was cold, we swam.** ("Hava soğuk olmasına rağmen yüzdük.")',
    },
    {
      id: "97-listen-2",
      subtopicId: "97-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Although he is young, he is experienced.",
      answer: "Although he is young, he is experienced.",
      acceptedAnswers: [
        "Although he is young, he is experienced.",
        "Although he is young he is experienced.",
        "Although he is young, he is experienced",
        "Although he's young, he is experienced.",
        "Although he's young he is experienced.",
        "Although he's young, he is experienced",
      ],
      explanation:
        'Duyulan cümle: **Although he is young, he is experienced.** ("Genç olmasına rağmen deneyimli.")',
    },
    {
      id: "97-listen-3",
      subtopicId: "97-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Despite her age, she runs marathons.",
      answer: "Despite her age, she runs marathons.",
      acceptedAnswers: [
        "Despite her age, she runs marathons.",
        "Despite her age she runs marathons.",
        "Despite her age, she runs marathons",
      ],
      explanation:
        'Duyulan cümle: **Despite her age, she runs marathons.** ("Yaşına rağmen maraton koşuyor.")',
    },
    {
      id: "97-listen-4",
      subtopicId: "97-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "In spite of feeling tired, she finished.",
      answer: "In spite of feeling tired, she finished.",
      acceptedAnswers: [
        "In spite of feeling tired, she finished.",
        "In spite of feeling tired she finished.",
        "In spite of feeling tired, she finished",
      ],
      explanation:
        'Duyulan cümle: **In spite of feeling tired, she finished.** ("Yorgun hissetmesine rağmen bitirdi.")',
    },
  ],
  test: [
    {
      id: "test-97-mc-1",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ her age, she runs marathons.** ("Yaşına rağmen maraton koşuyor.")',
      options: ["Despite", "Although"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Despite**: Despite her age, she runs marathons. (despite)",
      speakText: "Despite her age, she runs marathons.",
    },
    {
      id: "test-97-mc-2",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ he is young, he is experienced.** ("Genç olmasına rağmen deneyimli.")',
      options: ["Although", "Despite"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Although**: Although he is young, he is experienced. (although + cümle)",
      speakText: "Although he is young, he is experienced.",
    },
    {
      id: "test-97-mc-3",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Although it _____, we swam.** ("Hava soğuk olmasına rağmen yüzdük.")',
      options: ["were cold", "was cold", "been cold", "be cold"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **was cold**: Although it was cold, we swam. (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "test-97-mc-4",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Although it was cold, we _____.** ("Hava soğuk olmasına rağmen yüzdük.")',
      options: ["swam", "swimmed", "swum", "swimming"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **swam**: Although it was cold, we swam. (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "test-97-mc-5",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Although he _____, he is experienced.** ("Genç olmasına rağmen deneyimli.")',
      options: ["am young", "be young", "are young", "is young"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **is young**: Although he is young, he is experienced. (although + cümle)",
      speakText: "Although he is young, he is experienced.",
    },
    {
      id: "test-97-mc-6",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Despite the rain, the match _____.** ("Yağmura rağmen maç devam etti.")',
      options: ["continue", "continuing", "continued"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **continued**: Despite the rain, the match continued. (despite + noun)",
      speakText: "Despite the rain, the match continued.",
    },
    {
      id: "test-97-mc-7",
      subtopicId: "97-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ feeling tired, she finished.** ("Yorgun hissetmesine rağmen bitirdi.")',
      options: ["In spite of", "Though"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **In spite of**: In spite of feeling tired, she finished. (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "test-97-fb-1",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Despite her age, she _____ (run) marathons.** ("Yaşına rağmen maraton koşuyor.")',
      answer: "runs",
      acceptedAnswers: ["runs"],
      explanation:
        "Doğru cevap **runs**: Despite her age, she runs marathons. (despite)",
      speakText: "Despite her age, she runs marathons.",
    },
    {
      id: "test-97-fb-2",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Although it _____, we swam.** ("Hava soğuk olmasına rağmen yüzdük.")',
      answer: "was cold",
      acceptedAnswers: ["was cold"],
      explanation:
        "Doğru cevap **was cold**: Although it was cold, we swam. (although)",
      speakText: "Although it was cold, we swam.",
    },
    {
      id: "test-97-fb-3",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He passed, _____ he hadn\'t revised much.** ("Çok tekrar yapmasa da geçti.")',
      answer: "though",
      acceptedAnswers: ["though"],
      explanation:
        "Doğru cevap **though**: He passed, though he hadn't revised much. (though)",
      speakText: "He passed, though he hadn't revised much.",
    },
    {
      id: "test-97-fb-4",
      subtopicId: "97-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ feeling tired, she finished.** ("Yorgun hissetmesine rağmen bitirdi.")',
      answer: "In spite of",
      acceptedAnswers: ["In spite of"],
      explanation:
        "Doğru cevap **In spite of**: In spite of feeling tired, she finished. (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "test-97-tf-1",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Although he is young, he is experienced." cümlesi ("Genç olmasına rağmen deneyimli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Although he is young, he is experienced.** (although + cümle)",
      speakText: "Although he is young, he is experienced.",
    },
    {
      id: "test-97-tf-2",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Although it was cold, we swimmed." cümlesi ("Hava soğuk olmasına rağmen yüzdük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **swimmed** yerine **swam** gelmeli: Although it was cold, we swam.",
    },
    {
      id: "test-97-tf-3",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"Though feeling tired, she finished." cümlesi ("Yorgun hissetmesine rağmen bitirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Though** yerine **In spite of** gelmeli: In spite of feeling tired, she finished.",
    },
    {
      id: "test-97-tf-4",
      subtopicId: "97-1",
      type: "true_false",
      prompt:
        '"In spite of feeling tired, she finished." cümlesi ("Yorgun hissetmesine rağmen bitirdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **In spite of feeling tired, she finished.** (in spite of + -ing)",
      speakText: "In spite of feeling tired, she finished.",
    },
    {
      id: "test-97-listen-1",
      subtopicId: "97-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He passed, though he hadn't revised much.",
      answer: "He passed, though he hadn't revised much.",
      acceptedAnswers: [
        "He passed, though he hadn't revised much.",
        "He passed though he hadn't revised much.",
        "He passed, though he hadn't revised much",
        "He passed, though he had not revised much.",
        "He passed though he had not revised much.",
        "He passed, though he had not revised much",
      ],
      explanation:
        'Duyulan cümle: **He passed, though he hadn\'t revised much.** ("Çok tekrar yapmasa da geçti.")',
    },
    {
      id: "test-97-listen-2",
      subtopicId: "97-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Despite the rain, the match continued.",
      answer: "Despite the rain, the match continued.",
      acceptedAnswers: [
        "Despite the rain, the match continued.",
        "Despite the rain the match continued.",
        "Despite the rain, the match continued",
      ],
      explanation:
        'Duyulan cümle: **Despite the rain, the match continued.** ("Yağmura rağmen maç devam etti.")',
    },
  ],
};
