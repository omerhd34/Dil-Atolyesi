import type { TopicContent } from "@/data/grammar/types";

export const topicContent16: TopicContent = {
  topicId: "16",
  level: "A1",
  title: "Geniş Zaman",
  titleEng: "Present Simple",
  titleEx: "Do, Does, V1, Always, Usually",
  intro:
    "Geniş zaman (**Present Simple**), her zaman ya da düzenli olarak yapılan işleri, alışkanlıkları ve genel gerçekleri anlatır: **\\I drink coffee every morning.\\**, **\\Water boils at 100 degrees.\\** Olumlu cümlede fiil yalın hâldedir; **\\he / she / it\\** öznelerinde **\\-s\\** eki alır: **\\She works here.\\** Olumsuz ve soru cümlelerinde **\\do\\** veya **\\does\\** devreye girer. **\\Always\\** ve **\\usually\\** gibi zarflar da işin ne sıklıkla yapıldığını gösterir.",
  testIntro:
    "Bu test, **Geniş Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **12 soru** var: **Çoktan Seçmeli** (5), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "16-1",
        title: "Geniş Zaman",
        titleEn: "Present Simple",
        paragraphs: [
          "Geniş zaman (**Present Simple**) alışkanlıkları, genel doğruları ve zamanlaması düzenli tekrarları anlatır. Olumlu cümlede çoğu özne ile fiil **V1** (mastar) kalır: **\\I work.\\** **\\They live in Ankara.\\**",
          "**\\He\\**, **\\she\\**, **\\it\\** ile olumluda fiile **\\-s\\** veya **\\-es\\** eklenir: **\\She works\\**, **\\He watches TV.\\** Olumsuz ve soruda **\\do\\** / **\\does\\** yardımcı fiil devreye girer; asıl fiil yine V1 kalır: **\\I don't work.\\** **\\Does she work?\\** — **\\Yes, she does.\\**",
          "Sıklık zarfları (**\\always\\**, **\\usually\\**, **\\often\\**…) geniş zamanla sık eşleşir; çoğu **\\be\\** dışındaki fiillerde **özne ile fiil arasına** veya fiilden **hemen önce** gelir: **\\I usually get up early.\\** (Ayrıntılı sıra 17. bölümde pekiştirilir.)",
          "Şu an olan bir eylem için geniş zaman değil **şimdiki zaman** gerekir; «her gün», «genelde», «hep» gibi ipuçlarında geniş zamanı seç. Günlük rutinini beş cümleyle İngilizce yazmayı dene.",
        ],
        examplesTitle: "Geniş zaman",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\work\\ in a hospital.",
            tr: "Bir hastanede çalışırım.",
            note: "I/You/We/They → V1",
          },
          {
            en: "She \\works\\ from home.",
            tr: "Evden çalışır.",
            note: "He/She/It → V1+s",
          },
          {
            en: "We \\don't\\ eat meat.",
            tr: "Et yemeyiz.",
            note: "don't + V1",
          },
          {
            en: "\\Does\\ he \\play\\ football?",
            tr: "Futbol oynar mı?",
            note: "Does … V1?",
          },
          {
            en: "They \\usually\\ walk to school.",
            tr: "Genelde okula yürüyerek giderler.",
            note: "usually",
          },
          {
            en: "The sun \\rises\\ in the east.",
            tr: "Güneş doğudan doğar.",
            note: "genel gerçek",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "16-mc-1",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"They usually walk to school." ifadesinin Türkçesi hangisidir?',
      options: [
        "Et yemeyiz.",
        "Genelde okula yürüyerek giderler.",
        "Bir hastanede çalışırım.",
        "Futbol oynar mı?",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Genelde okula yürüyerek giderler.**",
      speakText: "They usually walk to school.",
    },
    {
      id: "16-mc-2",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The sun _____ in the east.** ("Güneş doğudan doğar.")',
      options: ["rising", "is rise", "rises", "rise"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **rises**: The sun rises in the east. (genel gerçek)",
      speakText: "The sun rises in the east.",
    },
    {
      id: "16-mc-3",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"She works from home." ifadesinin Türkçesi hangisidir?',
      options: [
        "Futbol oynar mı?",
        "Genelde okula yürüyerek giderler.",
        "Evden çalışır.",
        "Et yemeyiz.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Evden çalışır.**",
      speakText: "She works from home.",
    },
    {
      id: "16-mc-4",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"We don\'t eat meat." ifadesinin Türkçesi hangisidir?',
      options: [
        "Futbol oynar mı?",
        "Et yemeyiz.",
        "Evden çalışır.",
        "Bir hastanede çalışırım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Et yemeyiz.**",
      speakText: "We don't eat meat.",
    },
    {
      id: "16-mc-5",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Does he play football?" ifadesinin Türkçesi hangisidir?',
      options: [
        "Futbol oynar mı?",
        "Evden çalışır.",
        "Genelde okula yürüyerek giderler.",
        "Bir hastanede çalışırım.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Futbol oynar mı?**",
      speakText: "Does he play football?",
    },
    {
      id: "16-mc-6",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ in a hospital.** ("Bir hastanede çalışırım.")',
      options: ["work", "working", "to work", "works"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **work**: I work in a hospital. (I/You/We/They → V1)",
      speakText: "I work in a hospital.",
    },
    {
      id: "16-mc-7",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"The sun rises in the east." ifadesinin Türkçesi hangisidir?',
      options: [
        "Et yemeyiz.",
        "Futbol oynar mı?",
        "Evden çalışır.",
        "Güneş doğudan doğar.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Güneş doğudan doğar.**",
      speakText: "The sun rises in the east.",
    },
    {
      id: "16-mc-8",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ from home.** ("Evden çalışır.")',
      options: ["is work", "working", "works", "work"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **works**: She works from home. (He/She/It → V1+s)",
      speakText: "She works from home.",
    },
    {
      id: "16-mc-9",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ eat meat.** ("Et yemeyiz.")',
      options: ["don't", "doesn't", "aren't"],
      correctIndex: 0,
      explanation: "Doğru cevap **don't**: We don't eat meat. (don't + V1)",
      speakText: "We don't eat meat.",
    },
    {
      id: "16-mc-10",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Et yemeyiz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We don't eat meat.",
        "Does he play football?",
        "We doesn't eat meat.",
        "We aren't eat meat.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **We don't eat meat.** (don't + V1)",
    },
    {
      id: "16-mc-11",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"I work in a hospital." ifadesinin Türkçesi hangisidir?',
      options: [
        "Futbol oynar mı?",
        "Genelde okula yürüyerek giderler.",
        "Güneş doğudan doğar.",
        "Bir hastanede çalışırım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Bir hastanede çalışırım.**",
      speakText: "I work in a hospital.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "16-fb-1",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The sun _____ (rise) in the east.** ("Güneş doğudan doğar.")',
      answer: "rises",
      acceptedAnswers: ["rises"],
      explanation:
        "Doğru cevap **rises**: The sun rises in the east. (genel gerçek)",
      speakText: "The sun rises in the east.",
    },
    {
      id: "16-fb-2",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Does he _____ football?** ("Futbol oynar mı?")',
      answer: "play",
      acceptedAnswers: ["play"],
      explanation: "Doğru cevap **play**: Does he play football? (Does … V1?)",
      speakText: "Does he play football?",
    },
    {
      id: "16-fb-3",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ in a hospital.** ("Bir hastanede çalışırım.")',
      answer: "work",
      acceptedAnswers: ["work"],
      explanation:
        "Doğru cevap **work**: I work in a hospital. (I/You/We/They → V1)",
      speakText: "I work in a hospital.",
    },
    {
      id: "16-fb-4",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ he play football?** ("Futbol oynar mı?")',
      answer: "Does",
      acceptedAnswers: ["Does"],
      explanation: "Doğru cevap **Does**: Does he play football? (Does … V1?)",
      speakText: "Does he play football?",
    },
    {
      id: "16-fb-5",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (work) from home.** ("Evden çalışır.")',
      answer: "works",
      acceptedAnswers: ["works"],
      explanation:
        "Doğru cevap **works**: She works from home. (He/She/It → V1+s)",
      speakText: "She works from home.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "16-tf-1",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"Do he play football?" cümlesi ("Futbol oynar mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Do** yerine **Does** gelmeli: Does he play football?",
    },
    {
      id: "16-tf-2",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"They usually walk to school." cümlesi ("Genelde okula yürüyerek giderler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They usually walk to school.** (usually)",
      speakText: "They usually walk to school.",
    },
    {
      id: "16-tf-3",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"The sun rise in the east." cümlesi ("Güneş doğudan doğar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **rise** yerine **rises** gelmeli: The sun rises in the east.",
    },
    {
      id: "16-tf-4",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"She work from home." cümlesi ("Evden çalışır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **work** yerine **works** gelmeli: She works from home.",
    },
    {
      id: "16-tf-5",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"Does he play football?" cümlesi ("Futbol oynar mı?") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Does he play football?** (Does … V1?)",
      speakText: "Does he play football?",
    },
    {
      id: "16-tf-6",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"I work in a hospital." cümlesi ("Bir hastanede çalışırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I work in a hospital.** (I/You/We/They → V1)",
      speakText: "I work in a hospital.",
    },
    {
      id: "16-tf-7",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"I works in a hospital." cümlesi ("Bir hastanede çalışırım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **works** yerine **work** gelmeli: I work in a hospital.",
    },
    {
      id: "16-tf-8",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"She works from home." cümlesi ("Evden çalışır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She works from home.** (He/She/It → V1+s)",
      speakText: "She works from home.",
    },
  ],
  exercisesMatching: [
    {
      id: "16-match-1",
      subtopicId: "16-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
      ],
    },
    {
      id: "16-match-2",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
      ],
    },
    {
      id: "16-match-3",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
      ],
    },
    {
      id: "16-match-4",
      subtopicId: "16-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
      ],
    },
    {
      id: "16-match-5",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
      ],
    },
    {
      id: "16-match-6",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
      ],
    },
    {
      id: "16-match-7",
      subtopicId: "16-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
      ],
    },
    {
      id: "16-match-8",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
      ],
    },
    {
      id: "16-match-9",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
      ],
    },
    {
      id: "16-match-10",
      subtopicId: "16-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
      ],
    },
    {
      id: "16-match-11",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
      ],
    },
    {
      id: "16-match-12",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
      ],
    },
    {
      id: "16-match-13",
      subtopicId: "16-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
      ],
    },
    {
      id: "16-match-14",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "They usually walk to school.",
          right: "Genelde okula yürüyerek giderler.",
        },
      ],
    },
    {
      id: "16-match-15",
      subtopicId: "16-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Does he play football?",
          right: "Futbol oynar mı?",
        },
        {
          left: "She works from home.",
          right: "Evden çalışır.",
        },
        {
          left: "I work in a hospital.",
          right: "Bir hastanede çalışırım.",
        },
        {
          left: "We don't eat meat.",
          right: "Et yemeyiz.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "16-cw-1",
      subtopicId: "16-1",
      type: "crossword",
      rows: 6,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Does he _____ football? ("Futbol oynar mı?")',
          answer: "PLAY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'I _____ in a hospital. ("Bir hastanede çalışırım.")',
          answer: "WORK",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'They _____ walk to school. ("Genelde okula yürüyerek giderler.")',
          answer: "USUALLY",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'The sun _____ (rise) in the east. ("Güneş doğudan doğar.")',
          answer: "RISES",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'She _____ (work) from home. ("Evden çalışır.")',
          answer: "WORKS",
          row: 4,
          col: 0,
        },
        {
          number: 6,
          direction: "across",
          text: '_____ he play football? ("Futbol oynar mı?")',
          answer: "DOES",
          row: 5,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "16-listen-1",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Does he play football?",
      answer: "Does he play football?",
      acceptedAnswers: ["Does he play football?", "Does he play football"],
      explanation:
        'Duyulan cümle: **Does he play football?** ("Futbol oynar mı?")',
    },
    {
      id: "16-listen-2",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The sun rises in the east.",
      answer: "The sun rises in the east.",
      acceptedAnswers: [
        "The sun rises in the east.",
        "The sun rises in the east",
      ],
      explanation:
        'Duyulan cümle: **The sun rises in the east.** ("Güneş doğudan doğar.")',
    },
    {
      id: "16-listen-3",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "They usually walk to school.",
      answer: "They usually walk to school.",
      acceptedAnswers: [
        "They usually walk to school.",
        "They usually walk to school",
      ],
      explanation:
        'Duyulan cümle: **They usually walk to school.** ("Genelde okula yürüyerek giderler.")',
    },
    {
      id: "16-listen-4",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She works from home.",
      answer: "She works from home.",
      acceptedAnswers: ["She works from home.", "She works from home"],
      explanation: 'Duyulan cümle: **She works from home.** ("Evden çalışır.")',
    },
  ],
  test: [
    {
      id: "test-16-mc-1",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Güneş doğudan doğar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The sun rising in the east.",
        "The sun rise in the east.",
        "I work in a hospital.",
        "The sun rises in the east.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **The sun rises in the east.** (genel gerçek)",
    },
    {
      id: "test-16-mc-2",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Evden çalışır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They usually walk to school.",
        "She work from home.",
        "She works from home.",
        "She working from home.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **She works from home.** (He/She/It → V1+s)",
    },
    {
      id: "test-16-mc-3",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ he play football?** ("Futbol oynar mı?")',
      options: ["Do", "Is", "Does", "Dos"],
      correctIndex: 2,
      explanation: "Doğru cevap **Does**: Does he play football? (Does … V1?)",
      speakText: "Does he play football?",
    },
    {
      id: "test-16-mc-4",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt: '"Futbol oynar mı?" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Do he play football?",
        "Does he play football?",
        "Is he play football?",
        "I work in a hospital.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **Does he play football?** (Does … V1?)",
    },
    {
      id: "test-16-mc-5",
      subtopicId: "16-1",
      type: "multiple_choice",
      prompt:
        '"Bir hastanede çalışırım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I works in a hospital.",
        "I working in a hospital.",
        "The sun rises in the east.",
        "I work in a hospital.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **I work in a hospital.** (I/You/We/They → V1)",
    },
    {
      id: "test-16-fb-1",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They _____ walk to school.** ("Genelde okula yürüyerek giderler.")',
      answer: "usually",
      acceptedAnswers: ["usually"],
      explanation:
        "Doğru cevap **usually**: They usually walk to school. (usually)",
      speakText: "They usually walk to school.",
    },
    {
      id: "test-16-fb-2",
      subtopicId: "16-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **We _____ eat meat.** ("Et yemeyiz.")',
      answer: "don't",
      acceptedAnswers: ["don't", "do not"],
      explanation: "Doğru cevap **don't**: We don't eat meat. (don't + V1)",
      speakText: "We don't eat meat.",
    },
    {
      id: "test-16-tf-1",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"We don\'t eat meat." cümlesi ("Et yemeyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We don't eat meat.** (don't + V1)",
      speakText: "We don't eat meat.",
    },
    {
      id: "test-16-tf-2",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"We doesn\'t eat meat." cümlesi ("Et yemeyiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't** yerine **don't** gelmeli: We don't eat meat.",
    },
    {
      id: "test-16-tf-3",
      subtopicId: "16-1",
      type: "true_false",
      prompt:
        '"The sun rises in the east." cümlesi ("Güneş doğudan doğar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The sun rises in the east.** (genel gerçek)",
      speakText: "The sun rises in the east.",
    },
    {
      id: "test-16-listen-1",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I work in a hospital.",
      answer: "I work in a hospital.",
      acceptedAnswers: ["I work in a hospital.", "I work in a hospital"],
      explanation:
        'Duyulan cümle: **I work in a hospital.** ("Bir hastanede çalışırım.")',
    },
    {
      id: "test-16-listen-2",
      subtopicId: "16-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We don't eat meat.",
      answer: "We don't eat meat.",
      acceptedAnswers: [
        "We don't eat meat.",
        "We don't eat meat",
        "We do not eat meat.",
        "We do not eat meat",
      ],
      explanation: 'Duyulan cümle: **We don\'t eat meat.** ("Et yemeyiz.")',
    },
  ],
};
