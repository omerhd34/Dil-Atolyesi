import type { TopicContent } from "@/data/grammar/types";

export const topicContent64: TopicContent = {
  topicId: "64",
  level: "B1",
  title: "Present Perfect vs Past Simple",
  titleEng: "Present Perfect vs Past Simple",
  titleEx: "Have / Has + V3, Past Simple, For, Since",
  intro:
    "İki zaman da geçmişten söz eder, ama bakış açıları farklıdır. **Past Simple** bitmiş ve zamanı belli olayı anlatır: **\\I saw that film yesterday.\\** **Present Perfect** ise zamanı söylemeden bugünle bağ kurar: **\\I have seen that film.\\** **\\Yesterday, last week, in 2019\\** gibi bitmiş zaman ifadeleri yalnızca Past Simple ile kullanılır. Süregelen durumlarda da **\\I have lived here for ten years\\** denir, çünkü durum hâlâ devam etmektedir.",
  testIntro:
    "Bu test, **Present Perfect vs Past Simple** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "64-1",
        title: "Present Perfect vs Past Simple",
        titleEn: "Present Perfect vs Past Simple",
        paragraphs: [
          "**\\Past Simple\\** tamamlanmış, zamanı belli geçmişi anlatır: **\\I saw him yesterday.\\** **\\Present Perfect\\** sonucu veya deneyimi bugüne bağlar: **\\I have seen that film.\\**",
          "**\\Yesterday\\**, **\\last week\\**, **\\in 2020\\** gibi ifadeler genelde **\\Past Simple\\** ister. **\\For\\**, **\\since\\**, **\\so far\\**, **\\ever\\** çoğu zaman **\\Present Perfect\\** ile gider.",
          "Türkçede aynı kalıp kullanılsa bile İngilizcede zaman seçimi farklıdır: «Dün gittim» → **\\Past Simple\\**; «Bugüne kadar üç kez gittim» → **\\Present Perfect\\**.",
          "Aynı olayı iki cümleyle yaz: biri **\\Past Simple\\** (dün), biri **\\Present Perfect\\** (deneyim veya sonuç şimdi).",
        ],
        examplesTitle: "Present Perfect vs Past Simple",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\saw\\ her yesterday.",
            tr: "Onu dün gördüm.",
            note: "Past Simple + yesterday",
          },
          {
            en: "I \\have seen\\ her three times.",
            tr: "Onu üç kez gördüm.",
            note: "Present Perfect (sayı)",
          },
          {
            en: "She \\lived\\ in Rome in 2018.",
            tr: "2018'de Roma'da yaşadı.",
            note: "belirli yıl → Past",
          },
          {
            en: "She \\has lived\\ in Rome for two years.",
            tr: "İki yıldır Roma'da yaşıyor.",
            note: "for → Perfect",
          },
          {
            en: "Did you \\finish\\ the report?",
            tr: "Raporu bitirdin mi?",
            note: "geçmiş an",
          },
          {
            en: "Have you \\finished\\ the report \\yet\\?",
            tr: "Raporu henüz bitirdin mi?",
            note: "yet → Perfect",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "64-mc-1",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        '"She has lived in Rome for two years." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onu üç kez gördüm.",
        "İki yıldır Roma'da yaşıyor.",
        "Onu dün gördüm.",
        "2018'de Roma'da yaşadı.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İki yıldır Roma'da yaşıyor.**",
      speakText: "She has lived in Rome for two years.",
    },
    {
      id: "64-mc-2",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        "\"2018'de Roma'da yaşadı.\" cümlesinin doğru İngilizcesi hangisidir?",
      options: [
        "She living in Rome in 2018.",
        "She lived in Rome in 2018.",
        "I saw her yesterday.",
        "She live in Rome in 2018.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **She lived in Rome in 2018.** (belirli yıl → Past)",
    },
    {
      id: "64-mc-3",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        '"Raporu henüz bitirdin mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Have you finished the report yet?",
        "Have you finishing the report yet?",
        "Have you finish the report yet?",
        "I have seen her three times.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Have you finished the report yet?** (yet → Perfect)",
    },
    {
      id: "64-mc-4",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ in Rome for two years.** ("İki yıldır Roma\'da yaşıyor.")',
      options: ["has live", "has living", "have lived", "has lived"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **has lived**: She has lived in Rome for two years. (for → Perfect)",
      speakText: "She has lived in Rome for two years.",
    },
    {
      id: "64-mc-5",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        '"Have you finished the report yet?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Raporu henüz bitirdin mi?",
        "2018'de Roma'da yaşadı.",
        "İki yıldır Roma'da yaşıyor.",
        "Onu dün gördüm.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Raporu henüz bitirdin mi?**",
      speakText: "Have you finished the report yet?",
    },
    {
      id: "64-mc-6",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"I have seen her three times." ifadesinin Türkçesi hangisidir?',
      options: [
        "2018'de Roma'da yaşadı.",
        "Onu üç kez gördüm.",
        "Raporu henüz bitirdin mi?",
        "Raporu bitirdin mi?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Onu üç kez gördüm.**",
      speakText: "I have seen her three times.",
    },
    {
      id: "64-mc-7",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"Onu dün gördüm." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She lived in Rome in 2018.",
        "I seed her yesterday.",
        "I saw her yesterday.",
        "I seen her yesterday.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I saw her yesterday.** (Past Simple + yesterday)",
    },
    {
      id: "64-mc-8",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"She lived in Rome in 2018." ifadesinin Türkçesi hangisidir?',
      options: [
        "2018'de Roma'da yaşadı.",
        "Raporu bitirdin mi?",
        "Onu üç kez gördüm.",
        "Onu dün gördüm.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **2018'de Roma'da yaşadı.**",
      speakText: "She lived in Rome in 2018.",
    },
    {
      id: "64-mc-9",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"Onu üç kez gördüm." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have saw her three times.",
        "I have see her three times.",
        "She lived in Rome in 2018.",
        "I have seen her three times.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I have seen her three times.** (Present Perfect (sayı))",
    },
    {
      id: "64-mc-10",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        '"İki yıldır Roma\'da yaşıyor." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She has lived in Rome for two years.",
        "I saw her yesterday.",
        "She has live in Rome for two years.",
        "She has living in Rome for two years.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **She has lived in Rome for two years.** (for → Perfect)",
    },
    {
      id: "64-mc-11",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"Did you finish the report?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Onu üç kez gördüm.",
        "2018'de Roma'da yaşadı.",
        "İki yıldır Roma'da yaşıyor.",
        "Raporu bitirdin mi?",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Raporu bitirdin mi?**",
      speakText: "Did you finish the report?",
    },
    {
      id: "64-mc-12",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"I saw her yesterday." ifadesinin Türkçesi hangisidir?',
      options: [
        "İki yıldır Roma'da yaşıyor.",
        "Raporu bitirdin mi?",
        "Raporu henüz bitirdin mi?",
        "Onu dün gördüm.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Onu dün gördüm.**",
      speakText: "I saw her yesterday.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "64-fb-1",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Have you finished the report _____?** ("Raporu henüz bitirdin mi?")',
      answer: "yet",
      acceptedAnswers: ["yet"],
      explanation:
        "Doğru cevap **yet**: Have you finished the report yet? (yet → Perfect)",
      speakText: "Have you finished the report yet?",
    },
    {
      id: "64-fb-2",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (live) in Rome for two years.** ("İki yıldır Roma\'da yaşıyor.")',
      answer: "has lived",
      acceptedAnswers: ["has lived"],
      explanation:
        "Doğru cevap **has lived**: She has lived in Rome for two years. (for → Perfect)",
      speakText: "She has lived in Rome for two years.",
    },
    {
      id: "64-fb-3",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (see) her yesterday.** ("Onu dün gördüm.")',
      answer: "saw",
      acceptedAnswers: ["saw"],
      explanation:
        "Doğru cevap **saw**: I saw her yesterday. (Past Simple + yesterday)",
      speakText: "I saw her yesterday.",
    },
    {
      id: "64-fb-4",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Have you _____ (finish) the report yet?** ("Raporu henüz bitirdin mi?")',
      answer: "finished",
      acceptedAnswers: ["finished"],
      explanation:
        "Doğru cevap **finished**: Have you finished the report yet? (yet → Perfect)",
      speakText: "Have you finished the report yet?",
    },
    {
      id: "64-fb-5",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        "Boşluğu doldur: **She _____ (live) in Rome in 2018.** (\"2018'de Roma'da yaşadı.\")",
      answer: "lived",
      acceptedAnswers: ["lived"],
      explanation:
        "Doğru cevap **lived**: She lived in Rome in 2018. (belirli yıl → Past)",
      speakText: "She lived in Rome in 2018.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "64-tf-1",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"I have saw her three times." cümlesi ("Onu üç kez gördüm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **have saw** yerine **have seen** gelmeli: I have seen her three times.",
    },
    {
      id: "64-tf-2",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"I have seen her three times." cümlesi ("Onu üç kez gördüm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I have seen her three times.** (Present Perfect (sayı))",
      speakText: "I have seen her three times.",
    },
    {
      id: "64-tf-3",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"She lived in Rome in 2018." cümlesi ("2018\'de Roma\'da yaşadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She lived in Rome in 2018.** (belirli yıl → Past)",
      speakText: "She lived in Rome in 2018.",
    },
    {
      id: "64-tf-4",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"She has live in Rome for two years." cümlesi ("İki yıldır Roma\'da yaşıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has live** yerine **has lived** gelmeli: She has lived in Rome for two years.",
    },
    {
      id: "64-tf-5",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"She living in Rome in 2018." cümlesi ("2018\'de Roma\'da yaşadı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **living** yerine **lived** gelmeli: She lived in Rome in 2018.",
    },
    {
      id: "64-tf-6",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"Did you finish the report?" cümlesi ("Raporu bitirdin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Did you finish the report?** (geçmiş an)",
      speakText: "Did you finish the report?",
    },
    {
      id: "64-tf-7",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"Did you finishes the report?" cümlesi ("Raporu bitirdin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finishes** yerine **finish** gelmeli: Did you finish the report?",
    },
    {
      id: "64-tf-8",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"I saw her yesterday." cümlesi ("Onu dün gördüm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I saw her yesterday.** (Past Simple + yesterday)",
      speakText: "I saw her yesterday.",
    },
  ],
  exercisesMatching: [
    {
      id: "64-match-1",
      subtopicId: "64-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
      ],
    },
    {
      id: "64-match-2",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
      ],
    },
    {
      id: "64-match-3",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
      ],
    },
    {
      id: "64-match-4",
      subtopicId: "64-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
      ],
    },
    {
      id: "64-match-5",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
      ],
    },
    {
      id: "64-match-6",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
      ],
    },
    {
      id: "64-match-7",
      subtopicId: "64-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
      ],
    },
    {
      id: "64-match-8",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
      ],
    },
    {
      id: "64-match-9",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
      ],
    },
    {
      id: "64-match-10",
      subtopicId: "64-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
      ],
    },
    {
      id: "64-match-11",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
      ],
    },
    {
      id: "64-match-12",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "I have seen her three times.",
          right: "Onu üç kez gördüm.",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
      ],
    },
    {
      id: "64-match-13",
      subtopicId: "64-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
      ],
    },
    {
      id: "64-match-14",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
        {
          left: "Did you finish the report?",
          right: "Raporu bitirdin mi?",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
      ],
    },
    {
      id: "64-match-15",
      subtopicId: "64-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She lived in Rome in 2018.",
          right: "2018'de Roma'da yaşadı.",
        },
        {
          left: "Have you finished the report yet?",
          right: "Raporu henüz bitirdin mi?",
        },
        {
          left: "She has lived in Rome for two years.",
          right: "İki yıldır Roma'da yaşıyor.",
        },
        {
          left: "I saw her yesterday.",
          right: "Onu dün gördüm.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "64-cw-1",
      subtopicId: "64-1",
      type: "crossword",
      rows: 5,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Have you _____ (finish) the report yet? ("Raporu henüz bitirdin mi?")',
          answer: "FINISHED",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Have you finished the report _____? ("Raporu henüz bitirdin mi?")',
          answer: "YET",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: "She _____ (live) in Rome in 2018. (\"2018'de Roma'da yaşadı.\")",
          answer: "LIVED",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Did you _____ the report? ("Raporu bitirdin mi?")',
          answer: "FINISH",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'I _____ (see) her yesterday. ("Onu dün gördüm.")',
          answer: "SAW",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "64-listen-1",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Did you finish the report?",
      answer: "Did you finish the report?",
      acceptedAnswers: [
        "Did you finish the report?",
        "Did you finish the report",
      ],
      explanation:
        'Duyulan cümle: **Did you finish the report?** ("Raporu bitirdin mi?")',
    },
    {
      id: "64-listen-2",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I have seen her three times.",
      answer: "I have seen her three times.",
      acceptedAnswers: [
        "I have seen her three times.",
        "I have seen her three times",
        "I've seen her three times.",
        "I've seen her three times",
      ],
      explanation:
        'Duyulan cümle: **I have seen her three times.** ("Onu üç kez gördüm.")',
    },
    {
      id: "64-listen-3",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She has lived in Rome for two years.",
      answer: "She has lived in Rome for two years.",
      acceptedAnswers: [
        "She has lived in Rome for two years.",
        "She has lived in Rome for two years",
      ],
      explanation:
        'Duyulan cümle: **She has lived in Rome for two years.** ("İki yıldır Roma\'da yaşıyor.")',
    },
    {
      id: "64-listen-4",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She lived in Rome in 2018.",
      answer: "She lived in Rome in 2018.",
      acceptedAnswers: [
        "She lived in Rome in 2018.",
        "She lived in Rome in 2018",
      ],
      explanation:
        "Duyulan cümle: **She lived in Rome in 2018.** (\"2018'de Roma'da yaşadı.\")",
    },
  ],
  test: [
    {
      id: "test-64-mc-1",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt: '"Raporu bitirdin mi?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Did you finishing the report?",
        "Did you finishes the report?",
        "I saw her yesterday.",
        "Did you finish the report?",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Did you finish the report?** (geçmiş an)",
    },
    {
      id: "test-64-mc-2",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        "Boşluğa hangisi gelmelidir? **She _____ in Rome in 2018.** (\"2018'de Roma'da yaşadı.\")",
      options: ["lived", "living", "live"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **lived**: She lived in Rome in 2018. (belirli yıl → Past)",
      speakText: "She lived in Rome in 2018.",
    },
    {
      id: "test-64-mc-3",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ her yesterday.** ("Onu dün gördüm.")',
      options: ["seeing", "seed", "saw", "seen"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **saw**: I saw her yesterday. (Past Simple + yesterday)",
      speakText: "I saw her yesterday.",
    },
    {
      id: "test-64-mc-4",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Have you _____ the report yet?** ("Raporu henüz bitirdin mi?")',
      options: ["finishing", "finished", "finish"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **finished**: Have you finished the report yet? (yet → Perfect)",
      speakText: "Have you finished the report yet?",
    },
    {
      id: "test-64-mc-5",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Did you _____ the report?** ("Raporu bitirdin mi?")',
      options: ["to finish", "finishes", "finish", "finishing"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **finish**: Did you finish the report? (geçmiş an)",
      speakText: "Did you finish the report?",
    },
    {
      id: "test-64-mc-6",
      subtopicId: "64-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ her three times.** ("Onu üç kez gördüm.")',
      options: ["have seeing", "have seen", "have saw", "have see"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **have seen**: I have seen her three times. (Present Perfect (sayı))",
      speakText: "I have seen her three times.",
    },
    {
      id: "test-64-fb-1",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Did you _____ the report?** ("Raporu bitirdin mi?")',
      answer: "finish",
      acceptedAnswers: ["finish"],
      explanation:
        "Doğru cevap **finish**: Did you finish the report? (geçmiş an)",
      speakText: "Did you finish the report?",
    },
    {
      id: "test-64-fb-2",
      subtopicId: "64-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (see) her three times.** ("Onu üç kez gördüm.")',
      answer: "have seen",
      acceptedAnswers: ["have seen"],
      explanation:
        "Doğru cevap **have seen**: I have seen her three times. (Present Perfect (sayı))",
      speakText: "I have seen her three times.",
    },
    {
      id: "test-64-tf-1",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"I seed her yesterday." cümlesi ("Onu dün gördüm.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **seed** yerine **saw** gelmeli: I saw her yesterday.",
    },
    {
      id: "test-64-tf-2",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"Have you finished the report yet?" cümlesi ("Raporu henüz bitirdin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Have you finished the report yet?** (yet → Perfect)",
      speakText: "Have you finished the report yet?",
    },
    {
      id: "test-64-tf-3",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"She has lived in Rome for two years." cümlesi ("İki yıldır Roma\'da yaşıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She has lived in Rome for two years.** (for → Perfect)",
      speakText: "She has lived in Rome for two years.",
    },
    {
      id: "test-64-tf-4",
      subtopicId: "64-1",
      type: "true_false",
      prompt:
        '"Have you finishing the report yet?" cümlesi ("Raporu henüz bitirdin mi?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finishing** yerine **finished** gelmeli: Have you finished the report yet?",
    },
    {
      id: "test-64-listen-1",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I saw her yesterday.",
      answer: "I saw her yesterday.",
      acceptedAnswers: ["I saw her yesterday.", "I saw her yesterday"],
      explanation:
        'Duyulan cümle: **I saw her yesterday.** ("Onu dün gördüm.")',
    },
    {
      id: "test-64-listen-2",
      subtopicId: "64-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Have you finished the report yet?",
      answer: "Have you finished the report yet?",
      acceptedAnswers: [
        "Have you finished the report yet?",
        "Have you finished the report yet",
      ],
      explanation:
        'Duyulan cümle: **Have you finished the report yet?** ("Raporu henüz bitirdin mi?")',
    },
  ],
};
