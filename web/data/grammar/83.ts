import type { TopicContent } from "@/data/grammar/types";

export const topicContent83: TopicContent = {
  topicId: "83",
  level: "B1",
  title: "Dolaylı Sorular",
  titleEng: "Reported Questions",
  titleEx: "Ask, If, Whether, Wh- Words",
  intro:
    "Birinin sorusunu aktarırken soru cümlesi düz cümleye dönüşür: **\\Where do you live?\\** sorusu **\\He asked me where I lived.\\** olur. Yardımcı **\\do / does / did\\** kaybolur, özne fiilden önce gelir ve soru işareti kullanılmaz. Evet–hayır soruları **\\if\\** ya da **\\whether\\** ile bağlanır: **\\She asked if I was ready.\\** Türkçedeki «-ip …-mediğini sordu» anlamını bu iki kelime karşılar.",
  testIntro:
    "Bu test, **Dolaylı Sorular** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "83-1",
        title: "Dolaylı Sorular",
        titleEn: "Reported Questions",
        paragraphs: [
          "Dolaylı soru aktarımı: **\\He asked if I was ready.\\** Doğrudan **\\Are you ready?\\** → dolaylı düz cümle düzeni.",
          "**\\Ask\\** + kişi (opsiyonel) + **\\if/whether\\** veya wh-: **\\She asked me where I lived.\\**",
          "Zaman kayması: **\\do/does\\** kalkar, **\\did\\** → **\\had\\** veya geçmiş zaman: **\\Did you see him?\\** → **\\She asked if I had seen him.\\**",
          "İki doğrudan soruyu **\\asked\\** ile dolaylı biçime dönüştür.",
        ],
        examplesTitle: "Dolaylı sorular (B1)",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She \\asked\\ if I \\was\\ coming.",
            tr: "Gelip gelmeyeceğimi sordu.",
            note: "if",
          },
          {
            en: "He \\asked\\ me \\where\\ I \\had parked\\.",
            tr: "Nereye park ettiğimi sordu.",
            note: "wh- + backshift",
          },
          {
            en: "They \\asked\\ \\whether\\ we \\wanted\\ tea.",
            tr: "Çay isteyip istemediğimizi sordular.",
            note: "whether",
          },
          {
            en: "I \\asked\\ what time the shop \\opened\\.",
            tr: "Dükkanın saat kaçta açıldığını sordum.",
            note: "what time",
          },
          {
            en: "She \\asked\\ him \\why\\ he \\was\\ late.",
            tr: "Neden geç kaldığını sordu.",
            note: "why",
          },
          {
            en: "He \\asked\\ if I \\could\\ help.",
            tr: "Yardım edip edemeyeceğimi sordu.",
            note: "modal",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "83-mc-1",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ him why he was late.** ("Neden geç kaldığını sordu.")',
      options: ["asking", "ask", "asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **asked**: She asked him why he was late. (why)",
      speakText: "She asked him why he was late.",
    },
    {
      id: "83-mc-2",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt: '"She asked if I was coming." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım edip edemeyeceğimi sordu.",
        "Neden geç kaldığını sordu.",
        "Gelip gelmeyeceğimi sordu.",
        "Çay isteyip istemediğimizi sordular.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gelip gelmeyeceğimi sordu.**",
      speakText: "She asked if I was coming.",
    },
    {
      id: "83-mc-3",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"Gelip gelmeyeceğimi sordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She ask if I was coming.",
        "She asked if I were coming.",
        "She asked if I be coming.",
        "She asked if I was coming.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **She asked if I was coming.** (if)",
    },
    {
      id: "83-mc-4",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"He asked me where I had parked." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nereye park ettiğimi sordu.",
        "Yardım edip edemeyeceğimi sordu.",
        "Gelip gelmeyeceğimi sordu.",
        "Dükkanın saat kaçta açıldığını sordum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Nereye park ettiğimi sordu.**",
      speakText: "He asked me where I had parked.",
    },
    {
      id: "83-mc-5",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"Dükkanın saat kaçta açıldığını sordum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I asked what time the shop opened.",
        "I ask what time the shop opened.",
        "I asking what time the shop opened.",
        "I asked what time the shop open.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I asked what time the shop opened.** (what time)",
    },
    {
      id: "83-mc-6",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"I asked what time the shop opened." ifadesinin Türkçesi hangisidir?',
      options: [
        "Dükkanın saat kaçta açıldığını sordum.",
        "Gelip gelmeyeceğimi sordu.",
        "Çay isteyip istemediğimizi sordular.",
        "Yardım edip edemeyeceğimi sordu.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Dükkanın saat kaçta açıldığını sordum.**",
      speakText: "I asked what time the shop opened.",
    },
    {
      id: "83-mc-7",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt: '"He asked if I could help." ifadesinin Türkçesi hangisidir?',
      options: [
        "Neden geç kaldığını sordu.",
        "Nereye park ettiğimi sordu.",
        "Yardım edip edemeyeceğimi sordu.",
        "Dükkanın saat kaçta açıldığını sordum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Yardım edip edemeyeceğimi sordu.**",
      speakText: "He asked if I could help.",
    },
    {
      id: "83-mc-8",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"They asked whether we wanted tea." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nereye park ettiğimi sordu.",
        "Çay isteyip istemediğimizi sordular.",
        "Neden geç kaldığını sordu.",
        "Gelip gelmeyeceğimi sordu.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Çay isteyip istemediğimizi sordular.**",
      speakText: "They asked whether we wanted tea.",
    },
    {
      id: "83-mc-9",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"She asked him why he was late." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yardım edip edemeyeceğimi sordu.",
        "Gelip gelmeyeceğimi sordu.",
        "Neden geç kaldığını sordu.",
        "Çay isteyip istemediğimizi sordular.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Neden geç kaldığını sordu.**",
      speakText: "She asked him why he was late.",
    },
    {
      id: "83-mc-10",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I asked what time the shop _____.** ("Dükkanın saat kaçta açıldığını sordum.")',
      options: ["opened", "open", "opening"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **opened**: I asked what time the shop opened. (what time)",
      speakText: "I asked what time the shop opened.",
    },
    {
      id: "83-mc-11",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She asked him why he _____ late.** ("Neden geç kaldığını sordu.")',
      options: ["been", "were", "be", "was"],
      correctIndex: 3,
      explanation: "Doğru cevap **was**: She asked him why he was late. (why)",
      speakText: "She asked him why he was late.",
    },
    {
      id: "83-mc-12",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He asked me where I _____.** ("Nereye park ettiğimi sordu.")',
      options: ["have parked", "has parked", "having parked", "had parked"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **had parked**: He asked me where I had parked. (wh- + backshift)",
      speakText: "He asked me where I had parked.",
    },
    {
      id: "83-mc-13",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They asked whether we _____ tea.** ("Çay isteyip istemediğimizi sordular.")',
      options: ["want", "wanted", "wanting"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **wanted**: They asked whether we wanted tea. (whether)",
      speakText: "They asked whether we wanted tea.",
    },
    {
      id: "83-mc-14",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"Neden geç kaldığını sordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She asking him why he was late.",
        "She asked him why he was late.",
        "She asked him why he were late.",
        "She ask him why he was late.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She asked him why he was late.** (why)",
    },
    {
      id: "83-mc-15",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"Nereye park ettiğimi sordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He asked me where I have parked.",
        "He asked me where I has parked.",
        "He asked me where I had parked.",
        "He asked me what I had parked.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He asked me where I had parked.** (wh- + backshift)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "83-fb-1",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He asked if I _____ help.** ("Yardım edip edemeyeceğimi sordu.")',
      answer: "could",
      acceptedAnswers: ["could"],
      explanation: "Doğru cevap **could**: He asked if I could help. (modal)",
      speakText: "He asked if I could help.",
    },
    {
      id: "83-fb-2",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They asked whether we _____ (want) tea.** ("Çay isteyip istemediğimizi sordular.")',
      answer: "wanted",
      acceptedAnswers: ["wanted"],
      explanation:
        "Doğru cevap **wanted**: They asked whether we wanted tea. (whether)",
      speakText: "They asked whether we wanted tea.",
    },
    {
      id: "83-fb-3",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He asked me _____ I had parked.** ("Nereye park ettiğimi sordu.")',
      answer: "where",
      acceptedAnswers: ["where"],
      explanation:
        "Doğru cevap **where**: He asked me where I had parked. (wh- + backshift)",
      speakText: "He asked me where I had parked.",
    },
    {
      id: "83-fb-4",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (ask) if I was coming.** ("Gelip gelmeyeceğimi sordu.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation: "Doğru cevap **asked**: She asked if I was coming. (if)",
      speakText: "She asked if I was coming.",
    },
    {
      id: "83-fb-5",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They asked _____ we wanted tea.** ("Çay isteyip istemediğimizi sordular.")',
      answer: "whether",
      acceptedAnswers: ["whether"],
      explanation:
        "Doğru cevap **whether**: They asked whether we wanted tea. (whether)",
      speakText: "They asked whether we wanted tea.",
    },
    {
      id: "83-fb-6",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She asked him why he _____ (be) late.** ("Neden geç kaldığını sordu.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation: "Doğru cevap **was**: She asked him why he was late. (why)",
      speakText: "She asked him why he was late.",
    },
    {
      id: "83-fb-7",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (ask) him why he was late.** ("Neden geç kaldığını sordu.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation:
        "Doğru cevap **asked**: She asked him why he was late. (why)",
      speakText: "She asked him why he was late.",
    },
    {
      id: "83-fb-8",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I asked what time the shop _____ (open).** ("Dükkanın saat kaçta açıldığını sordum.")',
      answer: "opened",
      acceptedAnswers: ["opened"],
      explanation:
        "Doğru cevap **opened**: I asked what time the shop opened. (what time)",
      speakText: "I asked what time the shop opened.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "83-tf-1",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"I asked what time the shop opened." cümlesi ("Dükkanın saat kaçta açıldığını sordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I asked what time the shop opened.** (what time)",
      speakText: "I asked what time the shop opened.",
    },
    {
      id: "83-tf-2",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"I asked what time the shop opening." cümlesi ("Dükkanın saat kaçta açıldığını sordum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **opening** yerine **opened** gelmeli: I asked what time the shop opened.",
    },
    {
      id: "83-tf-3",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"He asked me where I had parked." cümlesi ("Nereye park ettiğimi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He asked me where I had parked.** (wh- + backshift)",
      speakText: "He asked me where I had parked.",
    },
    {
      id: "83-tf-4",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"He asking if I could help." cümlesi ("Yardım edip edemeyeceğimi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **asking** yerine **asked** gelmeli: He asked if I could help.",
    },
    {
      id: "83-tf-5",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"They asked whether we wanting tea." cümlesi ("Çay isteyip istemediğimizi sordular.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wanting** yerine **wanted** gelmeli: They asked whether we wanted tea.",
    },
    {
      id: "83-tf-6",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"She asked him why he were late." cümlesi ("Neden geç kaldığını sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were** yerine **was** gelmeli: She asked him why he was late.",
    },
    {
      id: "83-tf-7",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"He asked me which I had parked." cümlesi ("Nereye park ettiğimi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **which** yerine **where** gelmeli: He asked me where I had parked.",
    },
    {
      id: "83-tf-8",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"He asked if I could help." cümlesi ("Yardım edip edemeyeceğimi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He asked if I could help.** (modal)",
      speakText: "He asked if I could help.",
    },
  ],
  exercisesMatching: [
    {
      id: "83-match-1",
      subtopicId: "83-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
      ],
    },
    {
      id: "83-match-2",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-3",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-4",
      subtopicId: "83-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-5",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-6",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
      ],
    },
    {
      id: "83-match-7",
      subtopicId: "83-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-8",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
      ],
    },
    {
      id: "83-match-9",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-10",
      subtopicId: "83-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
      ],
    },
    {
      id: "83-match-11",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-12",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
      ],
    },
    {
      id: "83-match-13",
      subtopicId: "83-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She asked if I was coming.",
          right: "Gelip gelmeyeceğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
      ],
    },
    {
      id: "83-match-14",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "They asked whether we wanted tea.",
          right: "Çay isteyip istemediğimizi sordular.",
        },
      ],
    },
    {
      id: "83-match-15",
      subtopicId: "83-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I asked what time the shop opened.",
          right: "Dükkanın saat kaçta açıldığını sordum.",
        },
        {
          left: "He asked me where I had parked.",
          right: "Nereye park ettiğimi sordu.",
        },
        {
          left: "He asked if I could help.",
          right: "Yardım edip edemeyeceğimi sordu.",
        },
        {
          left: "She asked him why he was late.",
          right: "Neden geç kaldığını sordu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "83-cw-1",
      subtopicId: "83-1",
      type: "crossword",
      rows: 8,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I asked what time the shop _____ (open). ("Dükkanın saat kaçta açıldığını sordum.")',
          answer: "OPENED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He asked if I _____ help. ("Yardım edip edemeyeceğimi sordu.")',
          answer: "COULD",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She asked if I _____ (be) coming. ("Gelip gelmeyeceğimi sordu.")',
          answer: "WAS",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She _____ (ask) if I was coming. ("Gelip gelmeyeceğimi sordu.")',
          answer: "ASKED",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'She asked him _____ he was late. ("Neden geç kaldığını sordu.")',
          answer: "WHY",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: 'They asked whether we _____ (want) tea. ("Çay isteyip istemediğimizi sordular.")',
          answer: "WANTED",
          row: 5,
          col: 0,
        },
        {
          number: 7,
          direction: "across",
          text: 'They asked _____ we wanted tea. ("Çay isteyip istemediğimizi sordular.")',
          answer: "WHETHER",
          row: 6,
          col: 0,
        },
        {
          number: 8,
          direction: "across",
          text: 'He asked me _____ I had parked. ("Nereye park ettiğimi sordu.")',
          answer: "WHERE",
          row: 7,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "83-listen-1",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "They asked whether we wanted tea.",
      answer: "They asked whether we wanted tea.",
      acceptedAnswers: [
        "They asked whether we wanted tea.",
        "They asked whether we wanted tea",
      ],
      explanation:
        'Duyulan cümle: **They asked whether we wanted tea.** ("Çay isteyip istemediğimizi sordular.")',
    },
    {
      id: "83-listen-2",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He asked me where I had parked.",
      answer: "He asked me where I had parked.",
      acceptedAnswers: [
        "He asked me where I had parked.",
        "He asked me where I had parked",
      ],
      explanation:
        'Duyulan cümle: **He asked me where I had parked.** ("Nereye park ettiğimi sordu.")',
    },
    {
      id: "83-listen-3",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She asked if I was coming.",
      answer: "She asked if I was coming.",
      acceptedAnswers: [
        "She asked if I was coming.",
        "She asked if I was coming",
      ],
      explanation:
        'Duyulan cümle: **She asked if I was coming.** ("Gelip gelmeyeceğimi sordu.")',
    },
    {
      id: "83-listen-4",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She asked him why he was late.",
      answer: "She asked him why he was late.",
      acceptedAnswers: [
        "She asked him why he was late.",
        "She asked him why he was late",
      ],
      explanation:
        'Duyulan cümle: **She asked him why he was late.** ("Neden geç kaldığını sordu.")',
    },
  ],
  test: [
    {
      id: "test-83-mc-1",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"Yardım edip edemeyeceğimi sordu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He asked if I coulds help.",
        "He asked if I could to help.",
        "He ask if I could help.",
        "He asked if I could help.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **He asked if I could help.** (modal)",
    },
    {
      id: "test-83-mc-2",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        '"Çay isteyip istemediğimizi sordular." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They ask whether we wanted tea.",
        "They asking whether we wanted tea.",
        "They asked whether we wanted tea.",
        "They asked whether we want tea.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **They asked whether we wanted tea.** (whether)",
    },
    {
      id: "test-83-mc-3",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ if I was coming.** ("Gelip gelmeyeceğimi sordu.")',
      options: ["ask", "asked", "asking"],
      correctIndex: 1,
      explanation: "Doğru cevap **asked**: She asked if I was coming. (if)",
      speakText: "She asked if I was coming.",
    },
    {
      id: "test-83-mc-4",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He asked me _____ I had parked.** ("Nereye park ettiğimi sordu.")',
      options: ["which", "where", "what"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **where**: He asked me where I had parked. (wh- + backshift)",
      speakText: "He asked me where I had parked.",
    },
    {
      id: "test-83-mc-5",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ what time the shop opened.** ("Dükkanın saat kaçta açıldığını sordum.")',
      options: ["asking", "ask", "asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **asked**: I asked what time the shop opened. (what time)",
      speakText: "I asked what time the shop opened.",
    },
    {
      id: "test-83-mc-6",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She asked if I _____ coming.** ("Gelip gelmeyeceğimi sordu.")',
      options: ["was", "be", "been", "were"],
      correctIndex: 0,
      explanation: "Doğru cevap **was**: She asked if I was coming. (if)",
      speakText: "She asked if I was coming.",
    },
    {
      id: "test-83-mc-7",
      subtopicId: "83-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He asked if I _____ help.** ("Yardım edip edemeyeceğimi sordu.")',
      options: ["could to", "could", "coulds", "does could"],
      correctIndex: 1,
      explanation: "Doğru cevap **could**: He asked if I could help. (modal)",
      speakText: "He asked if I could help.",
    },
    {
      id: "test-83-fb-1",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She asked if I _____ (be) coming.** ("Gelip gelmeyeceğimi sordu.")',
      answer: "was",
      acceptedAnswers: ["was"],
      explanation: "Doğru cevap **was**: She asked if I was coming. (if)",
      speakText: "She asked if I was coming.",
    },
    {
      id: "test-83-fb-2",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He asked me where I _____.** ("Nereye park ettiğimi sordu.")',
      answer: "had parked",
      acceptedAnswers: ["had parked"],
      explanation:
        "Doğru cevap **had parked**: He asked me where I had parked. (wh- + backshift)",
      speakText: "He asked me where I had parked.",
    },
    {
      id: "test-83-fb-3",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (ask) if I could help.** ("Yardım edip edemeyeceğimi sordu.")',
      answer: "asked",
      acceptedAnswers: ["asked"],
      explanation: "Doğru cevap **asked**: He asked if I could help. (modal)",
      speakText: "He asked if I could help.",
    },
    {
      id: "test-83-fb-4",
      subtopicId: "83-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She asked him _____ he was late.** ("Neden geç kaldığını sordu.")',
      answer: "why",
      acceptedAnswers: ["why"],
      explanation: "Doğru cevap **why**: She asked him why he was late. (why)",
      speakText: "She asked him why he was late.",
    },
    {
      id: "test-83-tf-1",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"She asked if I was coming." cümlesi ("Gelip gelmeyeceğimi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She asked if I was coming.** (if)",
      speakText: "She asked if I was coming.",
    },
    {
      id: "test-83-tf-2",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"They asked whether we wanted tea." cümlesi ("Çay isteyip istemediğimizi sordular.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They asked whether we wanted tea.** (whether)",
      speakText: "They asked whether we wanted tea.",
    },
    {
      id: "test-83-tf-3",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"She asked him why he was late." cümlesi ("Neden geç kaldığını sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She asked him why he was late.** (why)",
      speakText: "She asked him why he was late.",
    },
    {
      id: "test-83-tf-4",
      subtopicId: "83-1",
      type: "true_false",
      prompt:
        '"She asking if I was coming." cümlesi ("Gelip gelmeyeceğimi sordu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **asking** yerine **asked** gelmeli: She asked if I was coming.",
    },
    {
      id: "test-83-listen-1",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He asked if I could help.",
      answer: "He asked if I could help.",
      acceptedAnswers: [
        "He asked if I could help.",
        "He asked if I could help",
      ],
      explanation:
        'Duyulan cümle: **He asked if I could help.** ("Yardım edip edemeyeceğimi sordu.")',
    },
    {
      id: "test-83-listen-2",
      subtopicId: "83-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I asked what time the shop opened.",
      answer: "I asked what time the shop opened.",
      acceptedAnswers: [
        "I asked what time the shop opened.",
        "I asked what time the shop opened",
      ],
      explanation:
        'Duyulan cümle: **I asked what time the shop opened.** ("Dükkanın saat kaçta açıldığını sordum.")',
    },
  ],
};
