import type { TopicContent } from "@/data/grammar/types";

export const topicContent129: TopicContent = {
  topicId: "129",
  level: "B2",
  title: "Öne Taşıma",
  titleEng: "Fronting",
  titleEx: "Fronting, Topicalisation, Here Comes",
  intro:
    "İngilizcede cümle normalde özneyle başlar; başka bir öge başa alındığında dikkat ona çevrilir. Buna **öne taşıma** denir: **\\That film I have never seen.\\** Yer bildiren ifadeler öne geçtiğinde özne ile fiil de yer değiştirebilir: **\\Here comes the bus!\\**, **\\On the hill stood a castle.\\** Özne zamirse sıra bozulmaz: **\\Here it comes!\\**",
  testIntro:
    "Bu test, **Öne Taşıma** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "129-1",
        title: "Öne Taşıma",
        titleEn: "Fronting",
        paragraphs: [
          "**Öne Taşıma** (Fronting) B2 düzeyinde **\\Fronting\\**, **\\Topicalisation\\**, **\\Here Comes\\** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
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
            en: "\\Fresh bread\\, that is what I need.",
            tr: "Taze ekmek — ihtiyacım olan tam olarak bu.",
            note: "konu öne çıkarılır",
          },
          {
            en: "This policy, nobody supports.",
            tr: "Bu politikayı kimse desteklemiyor.",
            note: "Topicalisation",
          },
          {
            en: "That idea, we rejected long ago.",
            tr: "O fikri çoktan reddettik.",
            note: "Topicalisation",
          },
          {
            en: "\\Here comes\\ the train!",
            tr: "İşte tren geliyor!",
            note: "here/there + fiil + özne",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "129-mc-1",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt: '"This policy, nobody supports." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu politikayı kimse desteklemiyor.",
        "İşte tren geliyor!",
        "O fikri çoktan reddettik.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bu politikayı kimse desteklemiyor.**",
      speakText: "This policy, nobody supports.",
    },
    {
      id: "129-mc-2",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        '"Fresh bread, that is what I need." ifadesinin Türkçesi hangisidir?',
      options: [
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Bu politikayı kimse desteklemiyor.",
        "Taze ekmek — ihtiyacım olan tam olarak bu.",
        "O fikri çoktan reddettik.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Taze ekmek — ihtiyacım olan tam olarak bu.**",
      speakText: "Fresh bread, that is what I need.",
    },
    {
      id: "129-mc-3",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        '"That idea, we rejected long ago." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "O fikri çoktan reddettik.",
        "Taze ekmek — ihtiyacım olan tam olarak bu.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **O fikri çoktan reddettik.**",
      speakText: "That idea, we rejected long ago.",
    },
    {
      id: "129-mc-4",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Down the hill came the children.",
        "Down an hill came the children.",
        "This problem I cannot solve alone.",
        "Here comes the train!",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Down the hill came the children.** (yer zarfı devriği)",
    },
    {
      id: "129-mc-5",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Bu politikayı kimse desteklemiyor.",
        "Taze ekmek — ihtiyacım olan tam olarak bu.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bu sorunu tek başıma çözemem. (nesne önde)**",
      speakText: "This problem I cannot solve alone.",
    },
    {
      id: "129-mc-6",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt: '"Here comes the train!" ifadesinin Türkçesi hangisidir?',
      options: [
        "Taze ekmek — ihtiyacım olan tam olarak bu.",
        "Bu politikayı kimse desteklemiyor.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "İşte tren geliyor!",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **İşte tren geliyor!**",
      speakText: "Here comes the train!",
    },
    {
      id: "129-mc-7",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi hangisidir?',
      options: [
        "Taze ekmek — ihtiyacım olan tam olarak bu.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "İşte tren geliyor!",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Çocuklar tepeden aşağı geldi. (yer zarfı önde)**",
      speakText: "Down the hill came the children.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "129-fb-1",
      subtopicId: "129-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (come) the train!** ("İşte tren geliyor!")',
      answer: "Here comes",
      acceptedAnswers: ["Here comes"],
      explanation:
        "Doğru cevap **Here comes**: Here comes the train! (here/there + fiil + özne)",
      speakText: "Here comes the train!",
    },
    {
      id: "129-fb-2",
      subtopicId: "129-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ I cannot solve alone.** ("Bu sorunu tek başıma çözemem. (nesne önde)")',
      answer: "This problem",
      acceptedAnswers: ["This problem"],
      explanation:
        "Doğru cevap **This problem**: This problem I cannot solve alone. (nesne öne alma)",
      speakText: "This problem I cannot solve alone.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "129-tf-1",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"Down the hill came the children." cümlesi ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Down the hill came the children.** (yer zarfı devriği)",
      speakText: "Down the hill came the children.",
    },
    {
      id: "129-tf-2",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"Here come the train!" cümlesi ("İşte tren geliyor!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Here come** yerine **Here comes** gelmeli: Here comes the train!",
    },
    {
      id: "129-tf-3",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"That idea, we rejected long ago." cümlesi ("O fikri çoktan reddettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **That idea, we rejected long ago.** (Topicalisation)",
      speakText: "That idea, we rejected long ago.",
    },
    {
      id: "129-tf-4",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"Down an hill came the children." cümlesi ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Down an hill** yerine **Down the hill** gelmeli: Down the hill came the children.",
    },
    {
      id: "129-tf-5",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"Here comes the train!" cümlesi ("İşte tren geliyor!") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Here comes the train!** (here/there + fiil + özne)",
      speakText: "Here comes the train!",
    },
    {
      id: "129-tf-6",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"Fresh bread, that is what I need." cümlesi ("Taze ekmek — ihtiyacım olan tam olarak bu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Fresh bread, that is what I need.** (konu öne çıkarılır)",
      speakText: "Fresh bread, that is what I need.",
    },
  ],
  exercisesMatching: [
    {
      id: "129-match-1",
      subtopicId: "129-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "129-match-2",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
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
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
      ],
    },
    {
      id: "129-match-3",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "129-match-4",
      subtopicId: "129-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
      ],
    },
    {
      id: "129-match-5",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
      ],
    },
    {
      id: "129-match-6",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
      ],
    },
    {
      id: "129-match-7",
      subtopicId: "129-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "129-match-8",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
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
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
      ],
    },
    {
      id: "129-match-9",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
      ],
    },
    {
      id: "129-match-10",
      subtopicId: "129-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
      ],
    },
    {
      id: "129-match-11",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
      ],
    },
    {
      id: "129-match-12",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "Here comes the train!",
          right: "İşte tren geliyor!",
        },
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
      ],
    },
    {
      id: "129-match-13",
      subtopicId: "129-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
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
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
      ],
    },
    {
      id: "129-match-14",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "129-match-15",
      subtopicId: "129-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This policy, nobody supports.",
          right: "Bu politikayı kimse desteklemiyor.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "That idea, we rejected long ago.",
          right: "O fikri çoktan reddettik.",
        },
        {
          left: "Fresh bread, that is what I need.",
          right: "Taze ekmek — ihtiyacım olan tam olarak bu.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "129-listen-1",
      subtopicId: "129-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Fresh bread, that is what I need.",
      answer: "Fresh bread, that is what I need.",
      acceptedAnswers: [
        "Fresh bread, that is what I need.",
        "Fresh bread that is what I need.",
        "Fresh bread, that is what I need",
      ],
      explanation:
        'Duyulan cümle: **Fresh bread, that is what I need.** ("Taze ekmek — ihtiyacım olan tam olarak bu.")',
    },
    {
      id: "129-listen-2",
      subtopicId: "129-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Here comes the train!",
      answer: "Here comes the train!",
      acceptedAnswers: ["Here comes the train!", "Here comes the train"],
      explanation:
        'Duyulan cümle: **Here comes the train!** ("İşte tren geliyor!")',
    },
    {
      id: "129-listen-3",
      subtopicId: "129-1",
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
      id: "129-listen-4",
      subtopicId: "129-1",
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
      id: "test-129-mc-1",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ the train!** ("İşte tren geliyor!")',
      options: ["Here comes", "Here is come", "Here coming", "Here come"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Here comes**: Here comes the train! (here/there + fiil + özne)",
      speakText: "Here comes the train!",
    },
    {
      id: "test-129-mc-2",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt: '"İşte tren geliyor!" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Here come the train!",
        "Here comes the train!",
        "Down the hill came the children.",
        "Here coming the train!",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Here comes the train!** (here/there + fiil + özne)",
    },
    {
      id: "test-129-mc-3",
      subtopicId: "129-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ came the children.** ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)")',
      options: ["Down the hill", "Down an hill"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Down the hill**: Down the hill came the children. (yer zarfı devriği)",
      speakText: "Down the hill came the children.",
    },
    {
      id: "test-129-fb-1",
      subtopicId: "129-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, that is what I need.** ("Taze ekmek — ihtiyacım olan tam olarak bu.")',
      answer: "Fresh bread",
      acceptedAnswers: ["Fresh bread"],
      explanation:
        "Doğru cevap **Fresh bread**: Fresh bread, that is what I need. (konu öne çıkarılır)",
      speakText: "Fresh bread, that is what I need.",
    },
    {
      id: "test-129-fb-2",
      subtopicId: "129-1",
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
      id: "test-129-tf-1",
      subtopicId: "129-1",
      type: "true_false",
      prompt:
        '"This policy, nobody supports." cümlesi ("Bu politikayı kimse desteklemiyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **This policy, nobody supports.** (Topicalisation)",
      speakText: "This policy, nobody supports.",
    },
    {
      id: "test-129-tf-2",
      subtopicId: "129-1",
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
      id: "test-129-listen-1",
      subtopicId: "129-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "This policy, nobody supports.",
      answer: "This policy, nobody supports.",
      acceptedAnswers: [
        "This policy, nobody supports.",
        "This policy nobody supports.",
        "This policy, nobody supports",
      ],
      explanation:
        'Duyulan cümle: **This policy, nobody supports.** ("Bu politikayı kimse desteklemiyor.")',
    },
    {
      id: "test-129-listen-2",
      subtopicId: "129-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "That idea, we rejected long ago.",
      answer: "That idea, we rejected long ago.",
      acceptedAnswers: [
        "That idea, we rejected long ago.",
        "That idea we rejected long ago.",
        "That idea, we rejected long ago",
      ],
      explanation:
        'Duyulan cümle: **That idea, we rejected long ago.** ("O fikri çoktan reddettik.")',
    },
  ],
};
