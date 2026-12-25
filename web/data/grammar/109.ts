import type { TopicContent } from "@/data/grammar/types";

export const topicContent109: TopicContent = {
  topicId: "109",
  level: "B2",
  title: "İleri Wish Yapıları",
  titleEng: "Advanced Wish Structures",
  titleEx: "Wish + Past, Wish + Past Perfect",
  intro:
    "**\\Wish\\** ile dilek kurarken fiilin zamanı, dileğin hangi ana ait olduğunu gösterir. Şimdi için **Past Simple**, geçmiş için **Past Perfect**, başkasının davranışından şikâyet için **\\would\\** gelir: **\\I wish you would listen.\\** Kişinin kendi iradesi için **\\I wish I would\\** denmez, **\\I wish I could\\** tercih edilir. **\\Would rather\\** + özne + geçmiş biçim de benzer bir tercihi anlatır: **\\I'd rather you stayed.\\**",
  testIntro:
    "Bu test, **İleri Wish Yapıları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **16 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (3), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "109-1",
        title: "İleri Wish Yapıları",
        titleEn: "Advanced Wish Structures",
        paragraphs: [
          "**\\I wish\\** + **\\would\\** başkasının davranışı için şikâyet: **\\I wish you would listen.\\**",
          "**\\Wish\\** + **\\could\\** yetenek dileği: **\\I wish I could fly.\\**",
          "Geçmiş formlar pişmanlık ve gerçek dışılığı güçlendirir.",
          "Komşu gürültüsü senaryosunda **\\wish\\** + **\\would\\** cümlesi kur.",
        ],
        examplesTitle: "İleri wish",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\wish\\ you \\would\\ stop interrupting.",
            tr: "Keşke sözümü kesmeyi bıraksan.",
            note: "wish + would",
          },
          {
            en: "I \\wish\\ I \\could\\ play the piano.",
            tr: "Keşke piyano çalabilsem.",
            note: "wish + could",
          },
          {
            en: "She \\wishes\\ she \\hadn't said\\ that.",
            tr: "Keşke onu söylemeseydi.",
            note: "Past Perfect",
          },
          {
            en: "I \\wish\\ it \\would\\ stop raining.",
            tr: "Keşke yağmur yağmayı kesse.",
            note: "hava",
          },
          {
            en: "He \\wishes\\ he \\were\\ taller.",
            tr: "Keşke daha uzun olsa.",
            note: "were",
          },
          {
            en: "We \\wish\\ we \\had bought\\ tickets earlier.",
            tr: "Keşke biletleri daha erken alsaydık.",
            note: "pişmanlık",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "109-mc-1",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ you would stop interrupting.** ("Keşke sözümü kesmeyi bıraksan.")',
      options: ["to wish", "wishing", "wish", "wishes"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **wish**: I wish you would stop interrupting. (wish + would)",
      speakText: "I wish you would stop interrupting.",
    },
    {
      id: "109-mc-2",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"We wish we had bought tickets earlier." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke piyano çalabilsem.",
        "Keşke onu söylemeseydi.",
        "Keşke yağmur yağmayı kesse.",
        "Keşke biletleri daha erken alsaydık.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke biletleri daha erken alsaydık.**",
      speakText: "We wish we had bought tickets earlier.",
    },
    {
      id: "109-mc-3",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ we had bought tickets earlier.** ("Keşke biletleri daha erken alsaydık.")',
      options: ["wish", "to wish", "wishes", "wishing"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **wish**: We wish we had bought tickets earlier. (pişmanlık)",
      speakText: "We wish we had bought tickets earlier.",
    },
    {
      id: "109-mc-4",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"I wish you would stop interrupting." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke sözümü kesmeyi bıraksan.",
        "Keşke onu söylemeseydi.",
        "Keşke biletleri daha erken alsaydık.",
        "Keşke piyano çalabilsem.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Keşke sözümü kesmeyi bıraksan.**",
      speakText: "I wish you would stop interrupting.",
    },
    {
      id: "109-mc-5",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"Keşke piyano çalabilsem." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wishing I could play the piano.",
        "I wish I could play the piano.",
        "I wish I could to play the piano.",
        "I wishes I could play the piano.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I wish I could play the piano.** (wish + could)",
    },
    {
      id: "109-mc-6",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt: '"I wish it would stop raining." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke onu söylemeseydi.",
        "Keşke yağmur yağmayı kesse.",
        "Keşke daha uzun olsa.",
        "Keşke sözümü kesmeyi bıraksan.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Keşke yağmur yağmayı kesse.**",
      speakText: "I wish it would stop raining.",
    },
    {
      id: "109-mc-7",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt: '"He wishes he were taller." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke daha uzun olsa.",
        "Keşke sözümü kesmeyi bıraksan.",
        "Keşke piyano çalabilsem.",
        "Keşke onu söylemeseydi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Keşke daha uzun olsa.**",
      speakText: "He wishes he were taller.",
    },
    {
      id: "109-mc-8",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wish it _____ stop raining.** ("Keşke yağmur yağmayı kesse.")',
      options: ["does would", "woulds", "would", "would to"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **would**: I wish it would stop raining. (hava)",
      speakText: "I wish it would stop raining.",
    },
    {
      id: "109-mc-9",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We wish we _____ tickets earlier.** ("Keşke biletleri daha erken alsaydık.")',
      options: ["had bought", "had buy", "had buying", "had buyed"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **had bought**: We wish we had bought tickets earlier. (pişmanlık)",
      speakText: "We wish we had bought tickets earlier.",
    },
    {
      id: "109-mc-10",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"She wishes she hadn\'t said that." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke daha uzun olsa.",
        "Keşke piyano çalabilsem.",
        "Keşke yağmur yağmayı kesse.",
        "Keşke onu söylemeseydi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Keşke onu söylemeseydi.**",
      speakText: "She wishes she hadn't said that.",
    },
    {
      id: "109-mc-11",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"Keşke onu söylemeseydi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She wishes she hadn't saying that.",
        "She wish she hadn't said that.",
        "She wishes she hadn't said that.",
        "She wishes she hadn't say that.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She wishes she hadn't said that.** (Past Perfect)",
    },
    {
      id: "109-mc-12",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"Keşke yağmur yağmayı kesse." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wishing it would stop raining.",
        "I wish it woulds stop raining.",
        "I wish it would to stop raining.",
        "I wish it would stop raining.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **I wish it would stop raining.** (hava)",
    },
    {
      id: "109-mc-13",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wish you _____ stop interrupting.** ("Keşke sözümü kesmeyi bıraksan.")',
      options: ["would to", "would", "woulds", "does would"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **would**: I wish you would stop interrupting. (wish + would)",
      speakText: "I wish you would stop interrupting.",
    },
    {
      id: "109-mc-14",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"I wish I could play the piano." ifadesinin Türkçesi hangisidir?',
      options: [
        "Keşke sözümü kesmeyi bıraksan.",
        "Keşke piyano çalabilsem.",
        "Keşke yağmur yağmayı kesse.",
        "Keşke onu söylemeseydi.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Keşke piyano çalabilsem.**",
      speakText: "I wish I could play the piano.",
    },
    {
      id: "109-mc-15",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ she hadn\'t said that.** ("Keşke onu söylemeseydi.")',
      options: ["wish", "is wish", "wishes", "wishing"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **wishes**: She wishes she hadn't said that. (Past Perfect)",
      speakText: "She wishes she hadn't said that.",
    },
    {
      id: "109-mc-16",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ he were taller.** ("Keşke daha uzun olsa.")',
      options: ["is wish", "wish", "wishing", "wishes"],
      correctIndex: 3,
      explanation: "Doğru cevap **wishes**: He wishes he were taller. (were)",
      speakText: "He wishes he were taller.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "109-fb-1",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She wishes she _____ (say) that.** ("Keşke onu söylemeseydi.")',
      answer: "hadn't said",
      acceptedAnswers: ["hadn't said", "had not said"],
      explanation:
        "Doğru cevap **hadn't said**: She wishes she hadn't said that. (Past Perfect)",
      speakText: "She wishes she hadn't said that.",
    },
    {
      id: "109-fb-2",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We wish we _____ (buy) tickets earlier.** ("Keşke biletleri daha erken alsaydık.")',
      answer: "had bought",
      acceptedAnswers: ["had bought"],
      explanation:
        "Doğru cevap **had bought**: We wish we had bought tickets earlier. (pişmanlık)",
      speakText: "We wish we had bought tickets earlier.",
    },
    {
      id: "109-fb-3",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ we had bought tickets earlier.** ("Keşke biletleri daha erken alsaydık.")',
      answer: "wish",
      acceptedAnswers: ["wish"],
      explanation:
        "Doğru cevap **wish**: We wish we had bought tickets earlier. (pişmanlık)",
      speakText: "We wish we had bought tickets earlier.",
    },
    {
      id: "109-fb-4",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (wish) he were taller.** ("Keşke daha uzun olsa.")',
      answer: "wishes",
      acceptedAnswers: ["wishes"],
      explanation: "Doğru cevap **wishes**: He wishes he were taller. (were)",
      speakText: "He wishes he were taller.",
    },
    {
      id: "109-fb-5",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He wishes he _____ (be) taller.** ("Keşke daha uzun olsa.")',
      answer: "were",
      acceptedAnswers: ["were"],
      explanation: "Doğru cevap **were**: He wishes he were taller. (were)",
      speakText: "He wishes he were taller.",
    },
    {
      id: "109-fb-6",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wish you _____ stop interrupting.** ("Keşke sözümü kesmeyi bıraksan.")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: I wish you would stop interrupting. (wish + would)",
      speakText: "I wish you would stop interrupting.",
    },
    {
      id: "109-fb-7",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (wish) she hadn\'t said that.** ("Keşke onu söylemeseydi.")',
      answer: "wishes",
      acceptedAnswers: ["wishes"],
      explanation:
        "Doğru cevap **wishes**: She wishes she hadn't said that. (Past Perfect)",
      speakText: "She wishes she hadn't said that.",
    },
    {
      id: "109-fb-8",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wish it _____ stop raining.** ("Keşke yağmur yağmayı kesse.")',
      answer: "would",
      acceptedAnswers: ["would"],
      explanation:
        "Doğru cevap **would**: I wish it would stop raining. (hava)",
      speakText: "I wish it would stop raining.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "109-tf-1",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"I wishes you would stop interrupting." cümlesi ("Keşke sözümü kesmeyi bıraksan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wishes** yerine **wish** gelmeli: I wish you would stop interrupting.",
    },
    {
      id: "109-tf-2",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"We wish we had bought tickets earlier." cümlesi ("Keşke biletleri daha erken alsaydık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We wish we had bought tickets earlier.** (pişmanlık)",
      speakText: "We wish we had bought tickets earlier.",
    },
    {
      id: "109-tf-3",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"He wishes he were taller." cümlesi ("Keşke daha uzun olsa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He wishes he were taller.** (were)",
      speakText: "He wishes he were taller.",
    },
    {
      id: "109-tf-4",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"I wish I could play the piano." cümlesi ("Keşke piyano çalabilsem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I wish I could play the piano.** (wish + could)",
      speakText: "I wish I could play the piano.",
    },
    {
      id: "109-tf-5",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"I wish it woulds stop raining." cümlesi ("Keşke yağmur yağmayı kesse.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **woulds** yerine **would** gelmeli: I wish it would stop raining.",
    },
    {
      id: "109-tf-6",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"I wish it would stop raining." cümlesi ("Keşke yağmur yağmayı kesse.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I wish it would stop raining.** (hava)",
      speakText: "I wish it would stop raining.",
    },
    {
      id: "109-tf-7",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"She wishes she hadn\'t say that." cümlesi ("Keşke onu söylemeseydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hadn't say** yerine **hadn't said** gelmeli: She wishes she hadn't said that.",
    },
    {
      id: "109-tf-8",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"I wish you would stop interrupting." cümlesi ("Keşke sözümü kesmeyi bıraksan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I wish you would stop interrupting.** (wish + would)",
      speakText: "I wish you would stop interrupting.",
    },
  ],
  exercisesMatching: [
    {
      id: "109-match-1",
      subtopicId: "109-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
      ],
    },
    {
      id: "109-match-2",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
      ],
    },
    {
      id: "109-match-3",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
      ],
    },
    {
      id: "109-match-4",
      subtopicId: "109-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
      ],
    },
    {
      id: "109-match-5",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
      ],
    },
    {
      id: "109-match-6",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
      ],
    },
    {
      id: "109-match-7",
      subtopicId: "109-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
      ],
    },
    {
      id: "109-match-8",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
      ],
    },
    {
      id: "109-match-9",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
      ],
    },
    {
      id: "109-match-10",
      subtopicId: "109-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
      ],
    },
    {
      id: "109-match-11",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
      ],
    },
    {
      id: "109-match-12",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
      ],
    },
    {
      id: "109-match-13",
      subtopicId: "109-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "She wishes she hadn't said that.",
          right: "Keşke onu söylemeseydi.",
        },
      ],
    },
    {
      id: "109-match-14",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "I wish it would stop raining.",
          right: "Keşke yağmur yağmayı kesse.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
      ],
    },
    {
      id: "109-match-15",
      subtopicId: "109-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wish I could play the piano.",
          right: "Keşke piyano çalabilsem.",
        },
        {
          left: "We wish we had bought tickets earlier.",
          right: "Keşke biletleri daha erken alsaydık.",
        },
        {
          left: "He wishes he were taller.",
          right: "Keşke daha uzun olsa.",
        },
        {
          left: "I wish you would stop interrupting.",
          right: "Keşke sözümü kesmeyi bıraksan.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "109-cw-1",
      subtopicId: "109-1",
      type: "crossword",
      rows: 5,
      cols: 6,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I wish you _____ stop interrupting. ("Keşke sözümü kesmeyi bıraksan.")',
          answer: "WOULD",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I wish I _____ play the piano. ("Keşke piyano çalabilsem.")',
          answer: "COULD",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'He wishes he _____ (be) taller. ("Keşke daha uzun olsa.")',
          answer: "WERE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'I _____ you would stop interrupting. ("Keşke sözümü kesmeyi bıraksan.")',
          answer: "WISH",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'She _____ (wish) she hadn\'t said that. ("Keşke onu söylemeseydi.")',
          answer: "WISHES",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "109-listen-1",
      subtopicId: "109-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I wish you would stop interrupting.",
      answer: "I wish you would stop interrupting.",
      acceptedAnswers: [
        "I wish you would stop interrupting.",
        "I wish you would stop interrupting",
      ],
      explanation:
        'Duyulan cümle: **I wish you would stop interrupting.** ("Keşke sözümü kesmeyi bıraksan.")',
    },
    {
      id: "109-listen-2",
      subtopicId: "109-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We wish we had bought tickets earlier.",
      answer: "We wish we had bought tickets earlier.",
      acceptedAnswers: [
        "We wish we had bought tickets earlier.",
        "We wish we had bought tickets earlier",
      ],
      explanation:
        'Duyulan cümle: **We wish we had bought tickets earlier.** ("Keşke biletleri daha erken alsaydık.")',
    },
    {
      id: "109-listen-3",
      subtopicId: "109-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He wishes he were taller.",
      answer: "He wishes he were taller.",
      acceptedAnswers: [
        "He wishes he were taller.",
        "He wishes he were taller",
      ],
      explanation:
        'Duyulan cümle: **He wishes he were taller.** ("Keşke daha uzun olsa.")',
    },
    {
      id: "109-listen-4",
      subtopicId: "109-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I wish I could play the piano.",
      answer: "I wish I could play the piano.",
      acceptedAnswers: [
        "I wish I could play the piano.",
        "I wish I could play the piano",
      ],
      explanation:
        'Duyulan cümle: **I wish I could play the piano.** ("Keşke piyano çalabilsem.")',
    },
  ],
  test: [
    {
      id: "test-109-mc-1",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I wish I _____ play the piano.** ("Keşke piyano çalabilsem.")',
      options: ["coulds", "could to", "could", "does could"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **could**: I wish I could play the piano. (wish + could)",
      speakText: "I wish I could play the piano.",
    },
    {
      id: "test-109-mc-2",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ it would stop raining.** ("Keşke yağmur yağmayı kesse.")',
      options: ["wishing", "wishes", "wish", "to wish"],
      correctIndex: 2,
      explanation: "Doğru cevap **wish**: I wish it would stop raining. (hava)",
      speakText: "I wish it would stop raining.",
    },
    {
      id: "test-109-mc-3",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She wishes she _____ that.** ("Keşke onu söylemeseydi.")',
      options: ["hadn't sayed", "hadn't said", "hadn't say", "hadn't saying"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **hadn't said**: She wishes she hadn't said that. (Past Perfect)",
      speakText: "She wishes she hadn't said that.",
    },
    {
      id: "test-109-mc-4",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He wishes he _____ taller.** ("Keşke daha uzun olsa.")',
      options: ["be", "were", "been", "are"],
      correctIndex: 1,
      explanation: "Doğru cevap **were**: He wishes he were taller. (were)",
      speakText: "He wishes he were taller.",
    },
    {
      id: "test-109-mc-5",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"Keşke sözümü kesmeyi bıraksan." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I wish you would stop interrupting.",
        "I wishes you would stop interrupting.",
        "I wishing you would stop interrupting.",
        "I wish you woulds stop interrupting.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I wish you would stop interrupting.** (wish + would)",
    },
    {
      id: "test-109-mc-6",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"Keşke daha uzun olsa." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He wishes he were taller.",
        "He wish he were taller.",
        "He wishes he be taller.",
        "He wishing he were taller.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He wishes he were taller.** (were)",
    },
    {
      id: "test-109-mc-7",
      subtopicId: "109-1",
      type: "multiple_choice",
      prompt:
        '"Keşke biletleri daha erken alsaydık." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We wishing we had bought tickets earlier.",
        "We wish we had bought tickets earlier.",
        "We wish we had buying tickets earlier.",
        "We wishes we had bought tickets earlier.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **We wish we had bought tickets earlier.** (pişmanlık)",
    },
    {
      id: "test-109-fb-1",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ I could play the piano.** ("Keşke piyano çalabilsem.")',
      answer: "wish",
      acceptedAnswers: ["wish"],
      explanation:
        "Doğru cevap **wish**: I wish I could play the piano. (wish + could)",
      speakText: "I wish I could play the piano.",
    },
    {
      id: "test-109-fb-2",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ you would stop interrupting.** ("Keşke sözümü kesmeyi bıraksan.")',
      answer: "wish",
      acceptedAnswers: ["wish"],
      explanation:
        "Doğru cevap **wish**: I wish you would stop interrupting. (wish + would)",
      speakText: "I wish you would stop interrupting.",
    },
    {
      id: "test-109-fb-3",
      subtopicId: "109-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wish I _____ play the piano.** ("Keşke piyano çalabilsem.")',
      answer: "could",
      acceptedAnswers: ["could"],
      explanation:
        "Doğru cevap **could**: I wish I could play the piano. (wish + could)",
      speakText: "I wish I could play the piano.",
    },
    {
      id: "test-109-tf-1",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"We wishes we had bought tickets earlier." cümlesi ("Keşke biletleri daha erken alsaydık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wishes** yerine **wish** gelmeli: We wish we had bought tickets earlier.",
    },
    {
      id: "test-109-tf-2",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"He wishes he are taller." cümlesi ("Keşke daha uzun olsa.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **are** yerine **were** gelmeli: He wishes he were taller.",
    },
    {
      id: "test-109-tf-3",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"She wishes she hadn\'t said that." cümlesi ("Keşke onu söylemeseydi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She wishes she hadn't said that.** (Past Perfect)",
      speakText: "She wishes she hadn't said that.",
    },
    {
      id: "test-109-tf-4",
      subtopicId: "109-1",
      type: "true_false",
      prompt:
        '"I wishes I could play the piano." cümlesi ("Keşke piyano çalabilsem.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wishes** yerine **wish** gelmeli: I wish I could play the piano.",
    },
    {
      id: "test-109-listen-1",
      subtopicId: "109-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She wishes she hadn't said that.",
      answer: "She wishes she hadn't said that.",
      acceptedAnswers: [
        "She wishes she hadn't said that.",
        "She wishes she hadn't said that",
        "She wishes she had not said that.",
        "She wishes she had not said that",
      ],
      explanation:
        'Duyulan cümle: **She wishes she hadn\'t said that.** ("Keşke onu söylemeseydi.")',
    },
    {
      id: "test-109-listen-2",
      subtopicId: "109-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I wish it would stop raining.",
      answer: "I wish it would stop raining.",
      acceptedAnswers: [
        "I wish it would stop raining.",
        "I wish it would stop raining",
      ],
      explanation:
        'Duyulan cümle: **I wish it would stop raining.** ("Keşke yağmur yağmayı kesse.")',
    },
  ],
};
