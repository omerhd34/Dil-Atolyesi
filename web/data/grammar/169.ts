import type { TopicContent } from "@/data/grammar/types";

export const topicContent169: TopicContent = {
  topicId: "169",
  level: "C1",
  title: "İleri Fronting",
  titleEng: "Advanced Fronting",
  titleEx: "Fronting, Focus, Theme",
  intro:
    "Cümlenin başına ne koyduğun, okurun geri kalanı nasıl okuyacağını belirler. **\\This problem we can solve.\\** cümlesinde nesne başa geçerek diğer sorunlarla karşıtlık kurar. Sıfat, zarf ve cümlecikler de öne alınabilir: **\\Even more surprising was his reaction.\\**, **\\What he did next, nobody knows.\\** Öne taşıma, önceki cümleyle bağ kurduğunda en doğal hâlini alır.",
  testIntro:
    "Bu test, **İleri Fronting** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "169-1",
        title: "İleri Fronting",
        titleEn: "Advanced Fronting",
        paragraphs: [
          "**İleri Fronting** (Advanced Fronting) C1 düzeyinde **\\Fronting\\**, **\\Focus\\**, **\\Theme\\** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
          "**\\Fronting\\** yer zarfı, nesne veya tamamlayıcıyı öne alır; fiil bazen özneden önce gelir (**\\Down the road came a car.\\**). **\\Topicalisation\\** konuyu konuşmanın merkezine çeker.",
          "**\\Here Comes\\** / **\\There Goes\\** kalıpları sahne anlatımında yaygındır; fiil özneden önce gelir ve dikkati olaya çeker.",
          "Yazılı metinde aşırı devrik yapıdan kaçın; konuşmada kısa bir **\\Fronting\\** cümlesi doğal vurgu verir. Örnekleri taklit ederek ritmi yakala.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "\\Down the hill\\ came the children.",
            tr: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
            note: "yer zarfı devriği",
          },
          {
            en: "\\This problem\\ I cannot solve alone.",
            tr: "Bu sorunu tek başıma çözemem. (nesne önde)",
            note: "nesne öne alma",
          },
          {
            en: "The \\focus\\ of the meeting was safety.",
            tr: "Toplantının odağı güvenlikti.",
            note: "Focus",
          },
          {
            en: "Place \\focus\\ on verbs, not only nouns.",
            tr: "Yalnızca isimlere değil fiillere odaklan.",
            note: "Focus",
          },
          {
            en: "The \\theme\\ of the novel is forgiveness.",
            tr: "Romanın teması bağışlama.",
            note: "Theme",
          },
          {
            en: "Each paragraph should develop one clear \\theme\\.",
            tr: "Her paragraf tek bir net temayı geliştirmeli.",
            note: "Theme",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "169-mc-1",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"Place focus on verbs, not only nouns." ifadesinin Türkçesi hangisidir?',
      options: [
        "Romanın teması bağışlama.",
        "Toplantının odağı güvenlikti.",
        "Her paragraf tek bir net temayı geliştirmeli.",
        "Yalnızca isimlere değil fiillere odaklan.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Yalnızca isimlere değil fiillere odaklan.**",
      speakText: "Place focus on verbs, not only nouns.",
    },
    {
      id: "169-mc-2",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"The focus of the meeting was safety." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Romanın teması bağışlama.",
        "Toplantının odağı güvenlikti.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Toplantının odağı güvenlikti.**",
      speakText: "The focus of the meeting was safety.",
    },
    {
      id: "169-mc-3",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"The theme of the novel is forgiveness." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantının odağı güvenlikti.",
        "Yalnızca isimlere değil fiillere odaklan.",
        "Her paragraf tek bir net temayı geliştirmeli.",
        "Romanın teması bağışlama.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Romanın teması bağışlama.**",
      speakText: "The theme of the novel is forgiveness.",
    },
    {
      id: "169-mc-4",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Romanın teması bağışlama.",
        "Her paragraf tek bir net temayı geliştirmeli.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Çocuklar tepeden aşağı geldi. (yer zarfı önde)**",
      speakText: "Down the hill came the children.",
    },
    {
      id: "169-mc-5",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"Each paragraph should develop one clear theme." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yalnızca isimlere değil fiillere odaklan.",
        "Her paragraf tek bir net temayı geliştirmeli.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Romanın teması bağışlama.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Her paragraf tek bir net temayı geliştirmeli.**",
      speakText: "Each paragraph should develop one clear theme.",
    },
    {
      id: "169-mc-6",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantının odağı güvenlikti.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Romanın teması bağışlama.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Bu sorunu tek başıma çözemem. (nesne önde)**",
      speakText: "This problem I cannot solve alone.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "169-fb-1",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ came the children.** ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)")',
      answer: "Down the hill",
      acceptedAnswers: ["Down the hill"],
      explanation:
        "Doğru cevap **Down the hill**: Down the hill came the children. (yer zarfı devriği)",
      speakText: "Down the hill came the children.",
    },
    {
      id: "169-fb-2",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Each paragraph should develop one clear _____.** ("Her paragraf tek bir net temayı geliştirmeli.")',
      answer: "theme",
      acceptedAnswers: ["theme"],
      explanation:
        "Doğru cevap **theme**: Each paragraph should develop one clear theme. (Theme)",
      speakText: "Each paragraph should develop one clear theme.",
    },
    {
      id: "169-fb-3",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The _____ of the meeting was safety.** ("Toplantının odağı güvenlikti.")',
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation:
        "Doğru cevap **focus**: The focus of the meeting was safety. (Focus)",
      speakText: "The focus of the meeting was safety.",
    },
    {
      id: "169-fb-4",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Place _____ on verbs, not only nouns.** ("Yalnızca isimlere değil fiillere odaklan.")',
      answer: "focus",
      acceptedAnswers: ["focus"],
      explanation:
        "Doğru cevap **focus**: Place focus on verbs, not only nouns. (Focus)",
      speakText: "Place focus on verbs, not only nouns.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "169-tf-1",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"The theme of the novel is forgiveness." cümlesi ("Romanın teması bağışlama.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The theme of the novel is forgiveness.** (Theme)",
      speakText: "The theme of the novel is forgiveness.",
    },
    {
      id: "169-tf-2",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"The focus of the meeting was safety." cümlesi ("Toplantının odağı güvenlikti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **The focus of the meeting was safety.** (Focus)",
      speakText: "The focus of the meeting was safety.",
    },
    {
      id: "169-tf-3",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"Each paragraph should develop one clear theme." cümlesi ("Her paragraf tek bir net temayı geliştirmeli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Each paragraph should develop one clear theme.** (Theme)",
      speakText: "Each paragraph should develop one clear theme.",
    },
    {
      id: "169-tf-4",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"Place focus on verbs, not only nouns." cümlesi ("Yalnızca isimlere değil fiillere odaklan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Place focus on verbs, not only nouns.** (Focus)",
      speakText: "Place focus on verbs, not only nouns.",
    },
    {
      id: "169-tf-5",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." cümlesi ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Down the hill came the children.** (yer zarfı devriği)",
      speakText: "Down the hill came the children.",
    },
  ],
  exercisesMatching: [
    {
      id: "169-match-1",
      subtopicId: "169-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
      ],
    },
    {
      id: "169-match-2",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "169-match-3",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "169-match-4",
      subtopicId: "169-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "169-match-5",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
      ],
    },
    {
      id: "169-match-6",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "169-match-7",
      subtopicId: "169-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "169-match-8",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "169-match-9",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "169-match-10",
      subtopicId: "169-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
      ],
    },
    {
      id: "169-match-11",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
      ],
    },
    {
      id: "169-match-12",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "Each paragraph should develop one clear theme.",
          right: "Her paragraf tek bir net temayı geliştirmeli.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "169-match-13",
      subtopicId: "169-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
    {
      id: "169-match-14",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "169-match-15",
      subtopicId: "169-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "The theme of the novel is forgiveness.",
          right: "Romanın teması bağışlama.",
        },
        {
          left: "Place focus on verbs, not only nouns.",
          right: "Yalnızca isimlere değil fiillere odaklan.",
        },
        {
          left: "The focus of the meeting was safety.",
          right: "Toplantının odağı güvenlikti.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "169-listen-1",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Each paragraph should develop one clear theme.",
      answer: "Each paragraph should develop one clear theme.",
      acceptedAnswers: [
        "Each paragraph should develop one clear theme.",
        "Each paragraph should develop one clear theme",
      ],
      explanation:
        'Duyulan cümle: **Each paragraph should develop one clear theme.** ("Her paragraf tek bir net temayı geliştirmeli.")',
    },
    {
      id: "169-listen-2",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "This problem I cannot solve alone.",
      answer: "This problem I cannot solve alone.",
      acceptedAnswers: [
        "This problem I cannot solve alone.",
        "This problem I cannot solve alone",
        "This problem I can't solve alone.",
        "This problem I can't solve alone",
      ],
      explanation:
        'Duyulan cümle: **This problem I cannot solve alone.** ("Bu sorunu tek başıma çözemem. (nesne önde)")',
    },
    {
      id: "169-listen-3",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Place focus on verbs, not only nouns.",
      answer: "Place focus on verbs, not only nouns.",
      acceptedAnswers: [
        "Place focus on verbs, not only nouns.",
        "Place focus on verbs not only nouns.",
        "Place focus on verbs, not only nouns",
      ],
      explanation:
        'Duyulan cümle: **Place focus on verbs, not only nouns.** ("Yalnızca isimlere değil fiillere odaklan.")',
    },
    {
      id: "169-listen-4",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Down the hill came the children.",
      answer: "Down the hill came the children.",
      acceptedAnswers: [
        "Down the hill came the children.",
        "Down the hill came the children",
      ],
      explanation:
        'Duyulan cümle: **Down the hill came the children.** ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)")',
    },
  ],
  test: [
    {
      id: "test-169-mc-1",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ came the children.** ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)")',
      options: ["Down an hill", "Down the hill"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **Down the hill**: Down the hill came the children. (yer zarfı devriği)",
      speakText: "Down the hill came the children.",
    },
    {
      id: "test-169-mc-2",
      subtopicId: "169-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "This problem I cannot solve alone.",
        "The focus of the meeting was safety.",
        "Down the hill came the children.",
        "Down an hill came the children.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Down the hill came the children.** (yer zarfı devriği)",
    },
    {
      id: "test-169-fb-1",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I cannot solve alone.** ("Bu sorunu tek başıma çözemem. (nesne önde)")',
      answer: "This problem",
      acceptedAnswers: ["This problem"],
      explanation:
        "Doğru cevap **This problem**: This problem I cannot solve alone. (nesne öne alma)",
      speakText: "This problem I cannot solve alone.",
    },
    {
      id: "test-169-fb-2",
      subtopicId: "169-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The _____ of the novel is forgiveness.** ("Romanın teması bağışlama.")',
      answer: "theme",
      acceptedAnswers: ["theme"],
      explanation:
        "Doğru cevap **theme**: The theme of the novel is forgiveness. (Theme)",
      speakText: "The theme of the novel is forgiveness.",
    },
    {
      id: "test-169-tf-1",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"This problem I cannot solve alone." cümlesi ("Bu sorunu tek başıma çözemem. (nesne önde)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **This problem I cannot solve alone.** (nesne öne alma)",
      speakText: "This problem I cannot solve alone.",
    },
    {
      id: "test-169-tf-2",
      subtopicId: "169-1",
      type: "true_false",
      prompt:
        '"Down an hill came the children." cümlesi ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Down an hill** yerine **Down the hill** gelmeli: Down the hill came the children.",
    },
    {
      id: "test-169-listen-1",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The theme of the novel is forgiveness.",
      answer: "The theme of the novel is forgiveness.",
      acceptedAnswers: [
        "The theme of the novel is forgiveness.",
        "The theme of the novel is forgiveness",
      ],
      explanation:
        'Duyulan cümle: **The theme of the novel is forgiveness.** ("Romanın teması bağışlama.")',
    },
    {
      id: "test-169-listen-2",
      subtopicId: "169-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The focus of the meeting was safety.",
      answer: "The focus of the meeting was safety.",
      acceptedAnswers: [
        "The focus of the meeting was safety.",
        "The focus of the meeting was safety",
      ],
      explanation:
        'Duyulan cümle: **The focus of the meeting was safety.** ("Toplantının odağı güvenlikti.")',
    },
  ],
};
