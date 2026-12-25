import type { TopicContent } from "@/data/grammar/types";

export const topicContent112: TopicContent = {
  topicId: "112",
  level: "B2",
  title: "Zamanı Geldi Yapısı",
  titleEng: "It's (High) Time",
  titleEx: "It's Time, It's High Time, Past Simple",
  intro:
    "**\\It's time\\**, bir şeyin vaktinin geldiğini söyler. Ardından **\\to\\** + fiil gelebilir: **\\It's time to go.\\** Özne eklenince fiil geçmiş biçime girer, anlam ise şimdiye aittir: **\\It's time you went to bed.\\** Bu biçim, işin aslında çoktan yapılmış olması gerektiğini sezdirir. **\\It's high time\\** ve **\\It's about time\\** bu sabırsızlığı daha da belirginleştirir.",
  testIntro:
    "Bu test, **Zamanı Geldi Yapısı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "112-1",
        title: "Zamanı Geldi Yapısı",
        titleEn: "It's (High) Time",
        paragraphs: [
          "**\\It's time to\\** + fiil: **\\It's time to leave.\\**",
          "**\\It's time\\** + özne + **\\Past Simple\\**: **\\It's time we went.\\** (gitme zamanı geldi — henüz gitmedik)",
          "**\\It's high time\\** daha güçlü uyarı: **\\It's high time you studied.\\**",
          "Ertelediğin bir iş için **\\It's high time\\** cümlesi kur.",
        ],
        examplesTitle: "It's time",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\It's time\\ to \\go\\.",
            tr: "Gitme zamanı.",
            note: "to + V1",
          },
          {
            en: "\\It's time\\ we \\left\\.",
            tr: "Artık gitme zamanımız geldi.",
            note: "Past Simple",
          },
          {
            en: "\\It's high time\\ you \\found\\ a job.",
            tr: "İş bulmanın çoktan zamanı geldi.",
            note: "high time",
          },
          {
            en: "\\It's about time\\ they \\apologised\\.",
            tr: "Özür dilemelerinin zamanı geldi.",
            note: "about time",
          },
          {
            en: "\\Isn't it time\\ we \\tried\\ something new?",
            tr: "Yeni bir şey denemenin zamanı değil mi?",
            note: "soru",
          },
          {
            en: "\\It's time\\ for \\lunch\\.",
            tr: "Öğle yemeği zamanı.",
            note: "time for + noun",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "112-mc-1",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we left.** ("Artık gitme zamanımız geldi.")',
      options: ["Its time", "It's time", "It time"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **It's time**: It's time we left. (Past Simple)",
      speakText: "It's time we left.",
    },
    {
      id: "112-mc-2",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ they apologised.** ("Özür dilemelerinin zamanı geldi.")',
      options: ["It's about time", "Its about time", "It about time"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **It's about time**: It's about time they apologised. (about time)",
      speakText: "It's about time they apologised.",
    },
    {
      id: "112-mc-3",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"It\'s time for lunch." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öğle yemeği zamanı.",
        "Artık gitme zamanımız geldi.",
        "Yeni bir şey denemenin zamanı değil mi?",
        "İş bulmanın çoktan zamanı geldi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Öğle yemeği zamanı.**",
      speakText: "It's time for lunch.",
    },
    {
      id: "112-mc-4",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"Isn\'t it time we tried something new?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bir şey denemenin zamanı değil mi?",
        "Özür dilemelerinin zamanı geldi.",
        "Öğle yemeği zamanı.",
        "Artık gitme zamanımız geldi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yeni bir şey denemenin zamanı değil mi?**",
      speakText: "Isn't it time we tried something new?",
    },
    {
      id: "112-mc-5",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"It\'s time we left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Artık gitme zamanımız geldi.",
        "Yeni bir şey denemenin zamanı değil mi?",
        "Öğle yemeği zamanı.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Artık gitme zamanımız geldi.**",
      speakText: "It's time we left.",
    },
    {
      id: "112-mc-6",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"It\'s high time you found a job." ifadesinin Türkçesi hangisidir?',
      options: [
        "Öğle yemeği zamanı.",
        "İş bulmanın çoktan zamanı geldi.",
        "Yeni bir şey denemenin zamanı değil mi?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İş bulmanın çoktan zamanı geldi.**",
      speakText: "It's high time you found a job.",
    },
    {
      id: "112-mc-7",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"Özür dilemelerinin zamanı geldi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It's about time they apologised.",
        "It's about time they apologising.",
        "It's about time they apologise.",
        "Its about time they apologised.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **It's about time they apologised.** (about time)",
    },
    {
      id: "112-mc-8",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It\'s high time you _____ a job.** ("İş bulmanın çoktan zamanı geldi.")',
      options: ["found", "finding", "finded", "find"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **found**: It's high time you found a job. (high time)",
      speakText: "It's high time you found a job.",
    },
    {
      id: "112-mc-9",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ for lunch.** ("Öğle yemeği zamanı.")',
      options: ["It time", "Its time", "It's time"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **It's time**: It's time for lunch. (time for + noun)",
      speakText: "It's time for lunch.",
    },
    {
      id: "112-mc-10",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It\'s about time they _____.** ("Özür dilemelerinin zamanı geldi.")',
      options: ["apologise", "apologised", "apologising"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **apologised**: It's about time they apologised. (about time)",
      speakText: "It's about time they apologised.",
    },
    {
      id: "112-mc-11",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ you found a job.** ("İş bulmanın çoktan zamanı geldi.")',
      options: ["It high time", "It's high time", "Its high time"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **It's high time**: It's high time you found a job. (high time)",
      speakText: "It's high time you found a job.",
    },
    {
      id: "112-mc-12",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"It\'s about time they apologised." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yeni bir şey denemenin zamanı değil mi?",
        "Özür dilemelerinin zamanı geldi.",
        "Öğle yemeği zamanı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Özür dilemelerinin zamanı geldi.**",
      speakText: "It's about time they apologised.",
    },
    {
      id: "112-mc-13",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"Gitme zamanı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Its time to go.",
        "It's time to goes.",
        "It's time to go.",
        "It's time to going.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **It's time to go.** (to + V1)",
    },
    {
      id: "112-mc-14",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: 'Boşluğa hangisi gelmelidir? **_____ to go.** ("Gitme zamanı.")',
      options: ["It's time", "Its time", "It time"],
      correctIndex: 0,
      explanation: "Doğru cevap **It's time**: It's time to go. (to + V1)",
      speakText: "It's time to go.",
    },
    {
      id: "112-mc-15",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"Yeni bir şey denemenin zamanı değil mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Isn't its time we tried something new?",
        "Isn't it time we trying something new?",
        "Isn't it time we try something new?",
        "Isn't it time we tried something new?",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **Isn't it time we tried something new?** (soru)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "112-fb-1",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It\'s time we _____ (leave).** ("Artık gitme zamanımız geldi.")',
      answer: "left",
      acceptedAnswers: ["left"],
      explanation: "Doğru cevap **left**: It's time we left. (Past Simple)",
      speakText: "It's time we left.",
    },
    {
      id: "112-fb-2",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It\'s high time you _____ (find) a job.** ("İş bulmanın çoktan zamanı geldi.")',
      answer: "found",
      acceptedAnswers: ["found"],
      explanation:
        "Doğru cevap **found**: It's high time you found a job. (high time)",
      speakText: "It's high time you found a job.",
    },
    {
      id: "112-fb-3",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ to go.** ("Gitme zamanı.")',
      answer: "It's time",
      acceptedAnswers: ["It's time", "It is time"],
      explanation: "Doğru cevap **It's time**: It's time to go. (to + V1)",
      speakText: "It's time to go.",
    },
    {
      id: "112-fb-4",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we tried something new?** ("Yeni bir şey denemenin zamanı değil mi?")',
      answer: "Isn't it time",
      acceptedAnswers: ["Isn't it time", "Is not it time"],
      explanation:
        "Doğru cevap **Isn't it time**: Isn't it time we tried something new? (soru)",
      speakText: "Isn't it time we tried something new?",
    },
    {
      id: "112-fb-5",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ they apologised.** ("Özür dilemelerinin zamanı geldi.")',
      answer: "It's about time",
      acceptedAnswers: ["It's about time", "It is about time"],
      explanation:
        "Doğru cevap **It's about time**: It's about time they apologised. (about time)",
      speakText: "It's about time they apologised.",
    },
    {
      id: "112-fb-6",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we left.** ("Artık gitme zamanımız geldi.")',
      answer: "It's time",
      acceptedAnswers: ["It's time", "It is time"],
      explanation:
        "Doğru cevap **It's time**: It's time we left. (Past Simple)",
      speakText: "It's time we left.",
    },
    {
      id: "112-fb-7",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ for lunch.** ("Öğle yemeği zamanı.")',
      answer: "It's time",
      acceptedAnswers: ["It's time", "It is time"],
      explanation:
        "Doğru cevap **It's time**: It's time for lunch. (time for + noun)",
      speakText: "It's time for lunch.",
    },
    {
      id: "112-fb-8",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It\'s about time they _____ (apologise).** ("Özür dilemelerinin zamanı geldi.")',
      answer: "apologised",
      acceptedAnswers: ["apologised"],
      explanation:
        "Doğru cevap **apologised**: It's about time they apologised. (about time)",
      speakText: "It's about time they apologised.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "112-tf-1",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s about time they apologising." cümlesi ("Özür dilemelerinin zamanı geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **apologising** yerine **apologised** gelmeli: It's about time they apologised.",
    },
    {
      id: "112-tf-2",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s high time you found a job." cümlesi ("İş bulmanın çoktan zamanı geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It's high time you found a job.** (high time)",
      speakText: "It's high time you found a job.",
    },
    {
      id: "112-tf-3",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"Its time we left." cümlesi ("Artık gitme zamanımız geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Its time** yerine **It's time** gelmeli: It's time we left.",
    },
    {
      id: "112-tf-4",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"Isn\'t it time we trying something new?" cümlesi ("Yeni bir şey denemenin zamanı değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **trying** yerine **tried** gelmeli: Isn't it time we tried something new?",
    },
    {
      id: "112-tf-5",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"Isn\'t it time we tried something new?" cümlesi ("Yeni bir şey denemenin zamanı değil mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Isn't it time we tried something new?** (soru)",
      speakText: "Isn't it time we tried something new?",
    },
    {
      id: "112-tf-6",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"Its time to go." cümlesi ("Gitme zamanı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Its time** yerine **It's time** gelmeli: It's time to go.",
    },
    {
      id: "112-tf-7",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s high time you finded a job." cümlesi ("İş bulmanın çoktan zamanı geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finded** yerine **found** gelmeli: It's high time you found a job.",
    },
    {
      id: "112-tf-8",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"Its time for lunch." cümlesi ("Öğle yemeği zamanı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Its time** yerine **It's time** gelmeli: It's time for lunch.",
    },
  ],
  exercisesMatching: [
    {
      id: "112-match-1",
      subtopicId: "112-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
      ],
    },
    {
      id: "112-match-2",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
      ],
    },
    {
      id: "112-match-3",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
      ],
    },
    {
      id: "112-match-4",
      subtopicId: "112-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
      ],
    },
    {
      id: "112-match-5",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
      ],
    },
    {
      id: "112-match-6",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
      ],
    },
    {
      id: "112-match-7",
      subtopicId: "112-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
      ],
    },
    {
      id: "112-match-8",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
      ],
    },
    {
      id: "112-match-9",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
      ],
    },
    {
      id: "112-match-10",
      subtopicId: "112-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
      ],
    },
    {
      id: "112-match-11",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
      ],
    },
    {
      id: "112-match-12",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
      ],
    },
    {
      id: "112-match-13",
      subtopicId: "112-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
      ],
    },
    {
      id: "112-match-14",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "It's time we left.",
          right: "Artık gitme zamanımız geldi.",
        },
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "Isn't it time we tried something new?",
          right: "Yeni bir şey denemenin zamanı değil mi?",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
      ],
    },
    {
      id: "112-match-15",
      subtopicId: "112-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It's time for lunch.",
          right: "Öğle yemeği zamanı.",
        },
        {
          left: "It's high time you found a job.",
          right: "İş bulmanın çoktan zamanı geldi.",
        },
        {
          left: "It's time to go.",
          right: "Gitme zamanı.",
        },
        {
          left: "It's about time they apologised.",
          right: "Özür dilemelerinin zamanı geldi.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "112-cw-1",
      subtopicId: "112-1",
      type: "crossword",
      rows: 6,
      cols: 10,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'It\'s time for _____. ("Öğle yemeği zamanı.")',
          answer: "LUNCH",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'It\'s time we _____ (leave). ("Artık gitme zamanımız geldi.")',
          answer: "LEFT",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Isn\'t it time we _____ (try) something new? ("Yeni bir şey denemenin zamanı değil mi?")',
          answer: "TRIED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'It\'s high time you _____ (find) a job. ("İş bulmanın çoktan zamanı geldi.")',
          answer: "FOUND",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'It\'s about time they _____ (apologise). ("Özür dilemelerinin zamanı geldi.")',
          answer: "APOLOGISED",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'It\'s time to _____. ("Gitme zamanı.")',
          answer: "GO",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "112-listen-1",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It's time to go.",
      answer: "It's time to go.",
      acceptedAnswers: [
        "It's time to go.",
        "It's time to go",
        "It is time to go.",
        "It is time to go",
      ],
      explanation: 'Duyulan cümle: **It\'s time to go.** ("Gitme zamanı.")',
    },
    {
      id: "112-listen-2",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Isn't it time we tried something new?",
      answer: "Isn't it time we tried something new?",
      acceptedAnswers: [
        "Isn't it time we tried something new?",
        "Isn't it time we tried something new",
        "Is not it time we tried something new?",
        "Is not it time we tried something new",
      ],
      explanation:
        'Duyulan cümle: **Isn\'t it time we tried something new?** ("Yeni bir şey denemenin zamanı değil mi?")',
    },
    {
      id: "112-listen-3",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "It's time we left.",
      answer: "It's time we left.",
      acceptedAnswers: [
        "It's time we left.",
        "It's time we left",
        "It is time we left.",
        "It is time we left",
      ],
      explanation:
        'Duyulan cümle: **It\'s time we left.** ("Artık gitme zamanımız geldi.")',
    },
    {
      id: "112-listen-4",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It's about time they apologised.",
      answer: "It's about time they apologised.",
      acceptedAnswers: [
        "It's about time they apologised.",
        "It's about time they apologised",
        "It is about time they apologised.",
        "It is about time they apologised",
      ],
      explanation:
        'Duyulan cümle: **It\'s about time they apologised.** ("Özür dilemelerinin zamanı geldi.")',
    },
  ],
  test: [
    {
      id: "test-112-mc-1",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It\'s time we _____.** ("Artık gitme zamanımız geldi.")',
      options: ["leave", "left", "leaving", "leaved"],
      correctIndex: 1,
      explanation: "Doğru cevap **left**: It's time we left. (Past Simple)",
      speakText: "It's time we left.",
    },
    {
      id: "test-112-mc-2",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we tried something new?** ("Yeni bir şey denemenin zamanı değil mi?")',
      options: [
        "Isn't it time",
        "Doesn't it time",
        "Aren't it time",
        "Isn't its time",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Isn't it time**: Isn't it time we tried something new? (soru)",
      speakText: "Isn't it time we tried something new?",
    },
    {
      id: "test-112-mc-3",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"Artık gitme zamanımız geldi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It time we left.",
        "It's time we leaved.",
        "It's time we leaving.",
        "It's time we left.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **It's time we left.** (Past Simple)",
    },
    {
      id: "test-112-mc-4",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Isn\'t it time we _____ something new?** ("Yeni bir şey denemenin zamanı değil mi?")',
      options: ["trying", "tried", "try"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **tried**: Isn't it time we tried something new? (soru)",
      speakText: "Isn't it time we tried something new?",
    },
    {
      id: "test-112-mc-5",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **It\'s time to _____.** ("Gitme zamanı.")',
      options: ["went", "go", "going", "goes"],
      correctIndex: 1,
      explanation: "Doğru cevap **go**: It's time to go. (to + V1)",
      speakText: "It's time to go.",
    },
    {
      id: "test-112-mc-6",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt:
        '"İş bulmanın çoktan zamanı geldi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It high time you found a job.",
        "It's high time you found a job.",
        "It's high time you finding a job.",
        "Its high time you found a job.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **It's high time you found a job.** (high time)",
    },
    {
      id: "test-112-mc-7",
      subtopicId: "112-1",
      type: "multiple_choice",
      prompt: '"Öğle yemeği zamanı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "It's time for lunch.",
        "Its time for lunch.",
        "It time for lunch.",
        "It's time we left.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **It's time for lunch.** (time for + noun)",
    },
    {
      id: "test-112-fb-1",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Isn\'t it time we _____ (try) something new?** ("Yeni bir şey denemenin zamanı değil mi?")',
      answer: "tried",
      acceptedAnswers: ["tried"],
      explanation:
        "Doğru cevap **tried**: Isn't it time we tried something new? (soru)",
      speakText: "Isn't it time we tried something new?",
    },
    {
      id: "test-112-fb-2",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It\'s time for _____.** ("Öğle yemeği zamanı.")',
      answer: "lunch",
      acceptedAnswers: ["lunch"],
      explanation:
        "Doğru cevap **lunch**: It's time for lunch. (time for + noun)",
      speakText: "It's time for lunch.",
    },
    {
      id: "test-112-fb-3",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ you found a job.** ("İş bulmanın çoktan zamanı geldi.")',
      answer: "It's high time",
      acceptedAnswers: ["It's high time", "It is high time"],
      explanation:
        "Doğru cevap **It's high time**: It's high time you found a job. (high time)",
      speakText: "It's high time you found a job.",
    },
    {
      id: "test-112-fb-4",
      subtopicId: "112-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **It\'s time to _____.** ("Gitme zamanı.")',
      answer: "go",
      acceptedAnswers: ["go"],
      explanation: "Doğru cevap **go**: It's time to go. (to + V1)",
      speakText: "It's time to go.",
    },
    {
      id: "test-112-tf-1",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s time we left." cümlesi ("Artık gitme zamanımız geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It's time we left.** (Past Simple)",
      speakText: "It's time we left.",
    },
    {
      id: "test-112-tf-2",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s time for lunch." cümlesi ("Öğle yemeği zamanı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It's time for lunch.** (time for + noun)",
      speakText: "It's time for lunch.",
    },
    {
      id: "test-112-tf-3",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s time to go." cümlesi ("Gitme zamanı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It's time to go.** (to + V1)",
      speakText: "It's time to go.",
    },
    {
      id: "test-112-tf-4",
      subtopicId: "112-1",
      type: "true_false",
      prompt:
        '"It\'s about time they apologised." cümlesi ("Özür dilemelerinin zamanı geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **It's about time they apologised.** (about time)",
      speakText: "It's about time they apologised.",
    },
    {
      id: "test-112-listen-1",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "It's high time you found a job.",
      answer: "It's high time you found a job.",
      acceptedAnswers: [
        "It's high time you found a job.",
        "It's high time you found a job",
        "It is high time you found a job.",
        "It is high time you found a job",
      ],
      explanation:
        'Duyulan cümle: **It\'s high time you found a job.** ("İş bulmanın çoktan zamanı geldi.")',
    },
    {
      id: "test-112-listen-2",
      subtopicId: "112-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "It's time for lunch.",
      answer: "It's time for lunch.",
      acceptedAnswers: [
        "It's time for lunch.",
        "It's time for lunch",
        "It is time for lunch.",
        "It is time for lunch",
      ],
      explanation:
        'Duyulan cümle: **It\'s time for lunch.** ("Öğle yemeği zamanı.")',
    },
  ],
};
