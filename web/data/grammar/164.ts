import type { TopicContent } from "@/data/grammar/types";

export const topicContent164: TopicContent = {
  topicId: "164",
  level: "C1",
  title: "İleri Devrik Yapılar",
  titleEng: "Advanced Inversion",
  titleEx: "Inversion, Fronting, Emphasis",
  intro:
    "Devrik yapıda yardımcı fiil öznenin önüne geçer, cümle soru gibi dizilir ama soru sormaz: **\\Not only did he apologise, but he also paid.\\** Olumsuz ya da sınırlayıcı bir ifadenin başa alınması bu değişimi başlatır. **\\So\\** ve **\\such\\** ile de kurulur: **\\So strong was the wind that trees fell.\\** Konuşmaya dramatik, yazıya resmî ve etkili bir ton verir.",
  testIntro:
    "Bu test, **İleri Devrik Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "164-1",
        title: "İleri Devrik Yapılar",
        titleEn: "Advanced Inversion",
        paragraphs: [
          "**İleri Devrik Yapılar** (Advanced Inversion) C1 düzeyinde **\\Inversion\\**, **\\Fronting\\**, **\\Emphasis\\** ile cümlenin başına taşınan ögeye vurgu kazandırır; dinleyici önce konuyu, sonra yorumu duyar.",
          "**\\Fronting\\** yer zarfı, nesne veya tamamlayıcıyı öne alır; fiil bazen özneden önce gelir (**\\Down the road came a car.\\**). **\\Topicalisation\\** konuyu konuşmanın merkezine çeker.",
          "**\\Here Comes\\** / **\\There Goes\\** kalıpları sahne anlatımında yaygındır; fiil özneden önce gelir ve dikkati olaya çeker.",
          "Yazılı metinde aşırı devrik yapıdan kaçın; konuşmada kısa bir **\\Inversion\\** cümlesi doğal vurgu verir. Örnekleri taklit ederek ritmi yakala.",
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
            en: "Never have I seen such a crowded station.",
            tr: "Hiç bu kadar kalabalık bir istasyon görmedim.",
            note: "Inversion",
          },
          {
            en: "Little did they know what awaited them.",
            tr: "Onları neyin beklediğini pek bilmiyorlardı.",
            note: "Inversion",
          },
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
            en: "I do want to help, \\emphasis\\ on do.",
            tr: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
            note: "Emphasis",
          },
          {
            en: "What we need is \\emphasis\\ on clarity, not length.",
            tr: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
            note: "Emphasis",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "164-mc-1",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"What we need is emphasis on clarity, not length." ifadesinin Türkçesi hangisidir?',
      options: [
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **İhtiyacımız olan uzunluk değil açıklığa vurgu.**",
      speakText: "What we need is emphasis on clarity, not length.",
    },
    {
      id: "164-mc-2",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Down the hill came the children." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Çocuklar tepeden aşağı geldi. (yer zarfı önde)**",
      speakText: "Down the hill came the children.",
    },
    {
      id: "164-mc-3",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"I do want to help, emphasis on do." ifadesinin Türkçesi hangisidir?',
      options: [
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Gerçekten yardım etmek istiyorum; vurgu do üzerinde.**",
      speakText: "I do want to help, emphasis on do.",
    },
    {
      id: "164-mc-4",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Çocuklar tepeden aşağı geldi. (yer zarfı önde)" cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Down an hill came the children.",
        "Down the hill came the children.",
        "I do want to help, emphasis on do.",
        "Little did they know what awaited them.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Down the hill came the children.** (yer zarfı devriği)",
    },
    {
      id: "164-mc-5",
      subtopicId: "164-1",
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
      id: "164-mc-6",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Never have I seen such a crowded station." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Onları neyin beklediğini pek bilmiyorlardı.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Hiç bu kadar kalabalık bir istasyon görmedim.**",
      speakText: "Never have I seen such a crowded station.",
    },
    {
      id: "164-mc-7",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"This problem I cannot solve alone." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
        "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        "Hiç bu kadar kalabalık bir istasyon görmedim.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Bu sorunu tek başıma çözemem. (nesne önde)**",
      speakText: "This problem I cannot solve alone.",
    },
    {
      id: "164-mc-8",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Little did they know what awaited them." ifadesinin Türkçesi hangisidir?',
      options: [
        "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        "Bu sorunu tek başıma çözemem. (nesne önde)",
        "Onları neyin beklediğini pek bilmiyorlardı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Onları neyin beklediğini pek bilmiyorlardı.**",
      speakText: "Little did they know what awaited them.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "164-fb-1",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I do want to help, _____ on do.** ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.")',
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation:
        "Doğru cevap **emphasis**: I do want to help, emphasis on do. (Emphasis)",
      speakText: "I do want to help, emphasis on do.",
    },
    {
      id: "164-fb-2",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Never _____ I seen such a crowded station.** ("Hiç bu kadar kalabalık bir istasyon görmedim.")',
      answer: "have",
      acceptedAnswers: ["have"],
      explanation:
        "Doğru cevap **have**: Never have I seen such a crowded station. (Inversion)",
      speakText: "Never have I seen such a crowded station.",
    },
    {
      id: "164-fb-3",
      subtopicId: "164-1",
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
      id: "164-fb-4",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Little _____ they know what awaited them.** ("Onları neyin beklediğini pek bilmiyorlardı.")',
      answer: "did",
      acceptedAnswers: ["did"],
      explanation:
        "Doğru cevap **did**: Little did they know what awaited them. (Inversion)",
      speakText: "Little did they know what awaited them.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "164-tf-1",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Little did they know what awaited them." cümlesi ("Onları neyin beklediğini pek bilmiyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Little did they know what awaited them.** (Inversion)",
      speakText: "Little did they know what awaited them.",
    },
    {
      id: "164-tf-2",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Down an hill came the children." cümlesi ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Down an hill** yerine **Down the hill** gelmeli: Down the hill came the children.",
    },
    {
      id: "164-tf-3",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Never have I seen such a crowded station." cümlesi ("Hiç bu kadar kalabalık bir istasyon görmedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Never have I seen such a crowded station.** (Inversion)",
      speakText: "Never have I seen such a crowded station.",
    },
    {
      id: "164-tf-4",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"I do want to help, emphasis on do." cümlesi ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I do want to help, emphasis on do.** (Emphasis)",
      speakText: "I do want to help, emphasis on do.",
    },
    {
      id: "164-tf-5",
      subtopicId: "164-1",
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
      id: "164-tf-6",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Never has I seen such a crowded station." cümlesi ("Hiç bu kadar kalabalık bir istasyon görmedim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **has** yerine **have** gelmeli: Never have I seen such a crowded station.",
    },
  ],
  exercisesMatching: [
    {
      id: "164-match-1",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "164-match-2",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
      ],
    },
    {
      id: "164-match-3",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-4",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
      ],
    },
    {
      id: "164-match-5",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "164-match-6",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
      ],
    },
    {
      id: "164-match-7",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-8",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-9",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
      ],
    },
    {
      id: "164-match-10",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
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
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
      ],
    },
    {
      id: "164-match-11",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
      ],
    },
    {
      id: "164-match-12",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
      ],
    },
    {
      id: "164-match-13",
      subtopicId: "164-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "164-match-14",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I do want to help, emphasis on do.",
          right: "Gerçekten yardım etmek istiyorum; vurgu do üzerinde.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
        {
          left: "Down the hill came the children.",
          right: "Çocuklar tepeden aşağı geldi. (yer zarfı önde)",
        },
      ],
    },
    {
      id: "164-match-15",
      subtopicId: "164-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "This problem I cannot solve alone.",
          right: "Bu sorunu tek başıma çözemem. (nesne önde)",
        },
        {
          left: "Little did they know what awaited them.",
          right: "Onları neyin beklediğini pek bilmiyorlardı.",
        },
        {
          left: "What we need is emphasis on clarity, not length.",
          right: "İhtiyacımız olan uzunluk değil açıklığa vurgu.",
        },
        {
          left: "Never have I seen such a crowded station.",
          right: "Hiç bu kadar kalabalık bir istasyon görmedim.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "164-cw-1",
      subtopicId: "164-1",
      type: "crossword",
      rows: 3,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I do want to help, _____ on do. ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.")',
          answer: "EMPHASIS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'Never _____ I seen such a crowded station. ("Hiç bu kadar kalabalık bir istasyon görmedim.")',
          answer: "HAVE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'Little _____ they know what awaited them. ("Onları neyin beklediğini pek bilmiyorlardı.")',
          answer: "DID",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "164-listen-1",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Down the hill came the children.",
      answer: "Down the hill came the children.",
      acceptedAnswers: [
        "Down the hill came the children.",
        "Down the hill came the children",
      ],
      explanation:
        'Duyulan cümle: **Down the hill came the children.** ("Çocuklar tepeden aşağı geldi. (yer zarfı önde)")',
    },
    {
      id: "164-listen-2",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I do want to help, emphasis on do.",
      answer: "I do want to help, emphasis on do.",
      acceptedAnswers: [
        "I do want to help, emphasis on do.",
        "I do want to help emphasis on do.",
        "I do want to help, emphasis on do",
      ],
      explanation:
        'Duyulan cümle: **I do want to help, emphasis on do.** ("Gerçekten yardım etmek istiyorum; vurgu do üzerinde.")',
    },
    {
      id: "164-listen-3",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "What we need is emphasis on clarity, not length.",
      answer: "What we need is emphasis on clarity, not length.",
      acceptedAnswers: [
        "What we need is emphasis on clarity, not length.",
        "What we need is emphasis on clarity not length.",
        "What we need is emphasis on clarity, not length",
      ],
      explanation:
        'Duyulan cümle: **What we need is emphasis on clarity, not length.** ("İhtiyacımız olan uzunluk değil açıklığa vurgu.")',
    },
    {
      id: "164-listen-4",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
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
  ],
  test: [
    {
      id: "test-164-mc-1",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Little _____ they know what awaited them.** ("Onları neyin beklediğini pek bilmiyorlardı.")',
      options: ["was", "does", "did", "do"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **did**: Little did they know what awaited them. (Inversion)",
      speakText: "Little did they know what awaited them.",
    },
    {
      id: "test-164-mc-2",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Onları neyin beklediğini pek bilmiyorlardı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Little did they know what awaited them.",
        "Little does they know what awaited them.",
        "What we need is emphasis on clarity, not length.",
        "Little do they know what awaited them.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **Little did they know what awaited them.** (Inversion)",
    },
    {
      id: "test-164-mc-3",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Never _____ I seen such a crowded station.** ("Hiç bu kadar kalabalık bir istasyon görmedim.")',
      options: ["having", "has", "is", "have"],
      correctIndex: 3,
      explanation:
        "Doğru cevap **have**: Never have I seen such a crowded station. (Inversion)",
      speakText: "Never have I seen such a crowded station.",
    },
    {
      id: "test-164-mc-4",
      subtopicId: "164-1",
      type: "multiple_choice",
      prompt:
        '"Hiç bu kadar kalabalık bir istasyon görmedim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I do want to help, emphasis on do.",
        "Never has I seen such a crowded station.",
        "Never have I seen such a crowded station.",
        "Never having I seen such a crowded station.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **Never have I seen such a crowded station.** (Inversion)",
    },
    {
      id: "test-164-fb-1",
      subtopicId: "164-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **What we need is _____ on clarity, not length.** ("İhtiyacımız olan uzunluk değil açıklığa vurgu.")',
      answer: "emphasis",
      acceptedAnswers: ["emphasis"],
      explanation:
        "Doğru cevap **emphasis**: What we need is emphasis on clarity, not length. (Emphasis)",
      speakText: "What we need is emphasis on clarity, not length.",
    },
    {
      id: "test-164-fb-2",
      subtopicId: "164-1",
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
      id: "test-164-tf-1",
      subtopicId: "164-1",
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
      id: "test-164-tf-2",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"What we need is emphasis on clarity, not length." cümlesi ("İhtiyacımız olan uzunluk değil açıklığa vurgu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **What we need is emphasis on clarity, not length.** (Emphasis)",
      speakText: "What we need is emphasis on clarity, not length.",
    },
    {
      id: "test-164-tf-3",
      subtopicId: "164-1",
      type: "true_false",
      prompt:
        '"Little does they know what awaited them." cümlesi ("Onları neyin beklediğini pek bilmiyorlardı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **does** yerine **did** gelmeli: Little did they know what awaited them.",
    },
    {
      id: "test-164-listen-1",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Never have I seen such a crowded station.",
      answer: "Never have I seen such a crowded station.",
      acceptedAnswers: [
        "Never have I seen such a crowded station.",
        "Never have I seen such a crowded station",
      ],
      explanation:
        'Duyulan cümle: **Never have I seen such a crowded station.** ("Hiç bu kadar kalabalık bir istasyon görmedim.")',
    },
    {
      id: "test-164-listen-2",
      subtopicId: "164-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Little did they know what awaited them.",
      answer: "Little did they know what awaited them.",
      acceptedAnswers: [
        "Little did they know what awaited them.",
        "Little did they know what awaited them",
      ],
      explanation:
        'Duyulan cümle: **Little did they know what awaited them.** ("Onları neyin beklediğini pek bilmiyorlardı.")',
    },
  ],
};
