import type { TopicContent } from "@/data/grammar/types";

export const topicContent56: TopicContent = {
  topicId: "56",
  level: "A2",
  title: "Dönüşlü Zamirler",
  titleEng: "Reflexive Pronouns",
  titleEx: "Myself, Yourself, Himself, Herself, Itself, Ourselves",
  intro:
    "Dönüşlü zamirler, işi yapanla işten etkilenenin aynı kişi olduğunu gösterir ve Türkçedeki «kendim, kendin, kendisi» anlamına gelir: **\\I cut myself.\\** (Kendimi kestim.) Tekillerde **\\-self\\**, çoğullarda **\\-selves\\** ile biterler: **\\myself, yourself, himself, herself, itself, ourselves, themselves\\**. **\\By myself\\** «tek başıma» anlamı verir; **\\I made it myself\\** ise işi bizzat yaptığını vurgular.",
  testIntro:
    "Bu test, **Dönüşlü Zamirler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "56-1",
        title: "Dönüşlü Zamirler",
        titleEn: "Reflexive Pronouns",
        paragraphs: [
          "Özne + fiil + **dönüşlü zamir**: **\\I hurt myself.\\** = Kendimi incittim. **\\-self\\** tekil, **\\-selves\\** çoğul.",
          "**\\By myself\\** = yalnız başına: **\\She did it by herself.\\**",
          "**\\Enjoy yourself!\\** gibi kalıplar yaygındır.",
          "Dört özne için (**I, you, we, they**) birer dönüşlü cümle yaz.",
        ],
        examplesTitle: "Reflexive pronouns",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I cut \\myself\\ while cooking.",
            tr: "Yemek yaparken kendimi kestim.",
            note: "myself",
          },
          {
            en: "Did you hurt \\yourself\\?",
            tr: "Kendini incittin mi?",
            note: "yourself",
          },
          {
            en: "They enjoyed \\themselves\\ at the concert.",
            tr: "Konserde eğlendiler.",
            note: "themselves",
          },
          {
            en: "She lives \\by herself\\.",
            tr: "Kendi başına yaşıyor.",
            note: "by herself",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "56-mc-1",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        '"They enjoyed themselves at the concert." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek yaparken kendimi kestim.",
        "Kendi başına yaşıyor.",
        "Kendini incittin mi?",
        "Konserde eğlendiler.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Konserde eğlendiler.**",
      speakText: "They enjoyed themselves at the concert.",
    },
    {
      id: "56-mc-2",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They enjoyed _____ at the concert.** ("Konserde eğlendiler.")',
      options: ["their", "them", "themselves", "they"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **themselves**: They enjoyed themselves at the concert. (themselves)",
      speakText: "They enjoyed themselves at the concert.",
    },
    {
      id: "56-mc-3",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She lives _____.** ("Kendi başına yaşıyor.")',
      options: ["by she", "by herself", "by her", "by hers"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **by herself**: She lives by herself. (by herself)",
      speakText: "She lives by herself.",
    },
    {
      id: "56-mc-4",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I cut _____ while cooking.** ("Yemek yaparken kendimi kestim.")',
      options: ["my", "me", "I", "myself"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **myself**: I cut myself while cooking. (myself)",
      speakText: "I cut myself while cooking.",
    },
    {
      id: "56-mc-5",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        '"Yemek yaparken kendimi kestim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I cut I while cooking.",
        "They enjoyed themselves at the concert.",
        "I cut me while cooking.",
        "I cut myself while cooking.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I cut myself while cooking.** (myself)",
    },
    {
      id: "56-mc-6",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt: '"I cut myself while cooking." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kendi başına yaşıyor.",
        "Yemek yaparken kendimi kestim.",
        "Konserde eğlendiler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yemek yaparken kendimi kestim.**",
      speakText: "I cut myself while cooking.",
    },
    {
      id: "56-mc-7",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt: '"She lives by herself." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek yaparken kendimi kestim.",
        "Konserde eğlendiler.",
        "Kendi başına yaşıyor.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kendi başına yaşıyor.**",
      speakText: "She lives by herself.",
    },
    {
      id: "56-mc-8",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt: '"Kendini incittin mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Did you hurt yourself?",
        "They enjoyed themselves at the concert.",
        "Did you hurt you?",
        "Did you hurt your?",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **Did you hurt yourself?** (yourself)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "56-fb-1",
      subtopicId: "56-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They enjoyed _____ at the concert.** ("Konserde eğlendiler.")',
      answer: "themselves",
      acceptedAnswers: ["themselves"],
      explanation:
        "Doğru cevap **themselves**: They enjoyed themselves at the concert. (themselves)",
      speakText: "They enjoyed themselves at the concert.",
    },
    {
      id: "56-fb-2",
      subtopicId: "56-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I cut _____ while cooking.** ("Yemek yaparken kendimi kestim.")',
      answer: "myself",
      acceptedAnswers: ["myself"],
      explanation:
        "Doğru cevap **myself**: I cut myself while cooking. (myself)",
      speakText: "I cut myself while cooking.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "56-tf-1",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"Did you hurt you?" cümlesi ("Kendini incittin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **you** yerine **yourself** gelmeli: Did you hurt yourself?",
    },
    {
      id: "56-tf-2",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"Did you hurt yourself?" cümlesi ("Kendini incittin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Did you hurt yourself?** (yourself)",
      speakText: "Did you hurt yourself?",
    },
    {
      id: "56-tf-3",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"She lives by herself." cümlesi ("Kendi başına yaşıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She lives by herself.** (by herself)",
      speakText: "She lives by herself.",
    },
    {
      id: "56-tf-4",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"I cut I while cooking." cümlesi ("Yemek yaparken kendimi kestim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **I** yerine **myself** gelmeli: I cut myself while cooking.",
    },
    {
      id: "56-tf-5",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"They enjoyed they at the concert." cümlesi ("Konserde eğlendiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **they** yerine **themselves** gelmeli: They enjoyed themselves at the concert.",
    },
    {
      id: "56-tf-6",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"They enjoyed themselves at the concert." cümlesi ("Konserde eğlendiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **They enjoyed themselves at the concert.** (themselves)",
      speakText: "They enjoyed themselves at the concert.",
    },
  ],
  exercisesMatching: [
    {
      id: "56-match-1",
      subtopicId: "56-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "They enjoyed themselves at the concert.",
          right: "Konserde eğlendiler.",
        },
        {
          left: "She lives by herself.",
          right: "Kendi başına yaşıyor.",
        },
        {
          left: "Did you hurt yourself?",
          right: "Kendini incittin mi?",
        },
        {
          left: "I cut myself while cooking.",
          right: "Yemek yaparken kendimi kestim.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "56-cw-1",
      subtopicId: "56-1",
      type: "crossword",
      rows: 3,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I cut _____ while cooking. ("Yemek yaparken kendimi kestim.")',
          answer: "MYSELF",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'They enjoyed _____ at the concert. ("Konserde eğlendiler.")',
          answer: "THEMSELVES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Did you hurt _____? ("Kendini incittin mi?")',
          answer: "YOURSELF",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "56-listen-1",
      subtopicId: "56-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I cut myself while cooking.",
      answer: "I cut myself while cooking.",
      acceptedAnswers: [
        "I cut myself while cooking.",
        "I cut myself while cooking",
      ],
      explanation:
        'Duyulan cümle: **I cut myself while cooking.** ("Yemek yaparken kendimi kestim.")',
    },
    {
      id: "56-listen-2",
      subtopicId: "56-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They enjoyed themselves at the concert.",
      answer: "They enjoyed themselves at the concert.",
      acceptedAnswers: [
        "They enjoyed themselves at the concert.",
        "They enjoyed themselves at the concert",
      ],
      explanation:
        'Duyulan cümle: **They enjoyed themselves at the concert.** ("Konserde eğlendiler.")',
    },
  ],
  test: [
    {
      id: "test-56-mc-1",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt: '"Konserde eğlendiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They enjoyed they at the concert.",
        "They enjoyed them at the concert.",
        "They enjoyed themselves at the concert.",
        "Did you hurt yourself?",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They enjoyed themselves at the concert.** (themselves)",
    },
    {
      id: "test-56-mc-2",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        '"Kendi başına yaşıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She lives by her.",
        "She lives by she.",
        "She lives by herself.",
        "They enjoyed themselves at the concert.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She lives by herself.** (by herself)",
    },
    {
      id: "test-56-mc-3",
      subtopicId: "56-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Did you hurt _____?** ("Kendini incittin mi?")',
      options: ["yours", "your", "yourself", "you"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **yourself**: Did you hurt yourself? (yourself)",
      speakText: "Did you hurt yourself?",
    },
    {
      id: "test-56-fb-1",
      subtopicId: "56-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She lives _____.** ("Kendi başına yaşıyor.")',
      answer: "by herself",
      acceptedAnswers: ["by herself"],
      explanation:
        "Doğru cevap **by herself**: She lives by herself. (by herself)",
      speakText: "She lives by herself.",
    },
    {
      id: "test-56-fb-2",
      subtopicId: "56-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Did you hurt _____?** ("Kendini incittin mi?")',
      answer: "yourself",
      acceptedAnswers: ["yourself"],
      explanation:
        "Doğru cevap **yourself**: Did you hurt yourself? (yourself)",
      speakText: "Did you hurt yourself?",
    },
    {
      id: "test-56-tf-1",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"I cut myself while cooking." cümlesi ("Yemek yaparken kendimi kestim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I cut myself while cooking.** (myself)",
      speakText: "I cut myself while cooking.",
    },
    {
      id: "test-56-tf-2",
      subtopicId: "56-1",
      type: "true_false",
      prompt:
        '"She lives by she." cümlesi ("Kendi başına yaşıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **by she** yerine **by herself** gelmeli: She lives by herself.",
    },
    {
      id: "test-56-listen-1",
      subtopicId: "56-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She lives by herself.",
      answer: "She lives by herself.",
      acceptedAnswers: ["She lives by herself.", "She lives by herself"],
      explanation:
        'Duyulan cümle: **She lives by herself.** ("Kendi başına yaşıyor.")',
    },
    {
      id: "test-56-listen-2",
      subtopicId: "56-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Did you hurt yourself?",
      answer: "Did you hurt yourself?",
      acceptedAnswers: ["Did you hurt yourself?", "Did you hurt yourself"],
      explanation:
        'Duyulan cümle: **Did you hurt yourself?** ("Kendini incittin mi?")',
    },
  ],
};
