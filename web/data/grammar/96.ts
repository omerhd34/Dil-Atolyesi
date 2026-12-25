import type { TopicContent } from "@/data/grammar/types";

export const topicContent96: TopicContent = {
  topicId: "96",
  level: "B1",
  title: "Bağlayıcı İfadeler",
  titleEng: "Linking Words",
  titleEx: "However, Therefore, Moreover, Furthermore",
  intro:
    "Bağlayıcı ifadeler iki cümle arasındaki mantık ilişkisini okura gösterir. **\\However\\** zıtlık, **\\therefore\\** sonuç, **\\moreover\\** ve **\\furthermore\\** ek bilgi bildirir: **\\The hotel was expensive. However, the service was poor.\\** Bağlaçlardan farklı olarak genellikle yeni bir cümlenin başında ya da noktalı virgülden sonra gelir ve ardından virgül alırlar. Daha çok yazılı ve resmî dilde tercih edilirler.",
  testIntro:
    "Bu test, **Bağlayıcı İfadeler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "96-1",
        title: "Bağlayıcı İfadeler",
        titleEn: "Linking Words",
        paragraphs: [
          "**\\However\\** zıtlık (ama): **\\It was raining. However, we went out.\\**",
          "**\\Therefore\\** sonuç: **\\He was ill. Therefore, he stayed home.\\**",
          "**\\Moreover\\** / **\\furthermore\\** ek bilgi: **\\The plan is cheap. Moreover, it is effective.\\**",
          "Kısa paragrafta üç farklı bağlayıcı kullan.",
        ],
        examplesTitle: "Bağlayıcı ifadeler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "It was late; \\however\\, we kept working.",
            tr: "Geç olmuştu; yine de çalışmaya devam ettik.",
            note: "however",
          },
          {
            en: "She studied hard. \\Therefore\\, she passed.",
            tr: "Çok çalıştı. Bu yüzden geçti.",
            note: "therefore",
          },
          {
            en: "The food was tasty. \\Moreover\\, it was cheap.",
            tr: "Yemek lezzetliydi. Üstelik ucuzdu.",
            note: "moreover",
          },
          {
            en: "He is busy. \\Furthermore\\, he is travelling.",
            tr: "Meşgul. Dahası, seyahatte.",
            note: "furthermore",
          },
          {
            en: "I wanted to go. \\However\\, I was tired.",
            tr: "Gitmek istedim. Ancak yorgundum.",
            note: "virgüllü however",
          },
          {
            en: "Sales dropped; \\therefore\\, prices were cut.",
            tr: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
            note: "sonuç",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "96-mc-1",
      subtopicId: "96-1",
      type: "multiple_choice",
      prompt:
        '"It was late; however, we kept working." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek lezzetliydi. Üstelik ucuzdu.",
        "Meşgul. Dahası, seyahatte.",
        "Gitmek istedim. Ancak yorgundum.",
        "Geç olmuştu; yine de çalışmaya devam ettik.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Geç olmuştu; yine de çalışmaya devam ettik.**",
      speakText: "It was late; however, we kept working.",
    },
    {
      id: "96-mc-2",
      subtopicId: "96-1",
      type: "multiple_choice",
      prompt:
        '"I wanted to go. However, I was tired." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek lezzetliydi. Üstelik ucuzdu.",
        "Geç olmuştu; yine de çalışmaya devam ettik.",
        "Meşgul. Dahası, seyahatte.",
        "Gitmek istedim. Ancak yorgundum.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Gitmek istedim. Ancak yorgundum.**",
      speakText: "I wanted to go. However, I was tired.",
    },
    {
      id: "96-mc-3",
      subtopicId: "96-1",
      type: "multiple_choice",
      prompt:
        '"He is busy. Furthermore, he is travelling." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gitmek istedim. Ancak yorgundum.",
        "Meşgul. Dahası, seyahatte.",
        "Çok çalıştı. Bu yüzden geçti.",
        "Geç olmuştu; yine de çalışmaya devam ettik.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Meşgul. Dahası, seyahatte.**",
      speakText: "He is busy. Furthermore, he is travelling.",
    },
    {
      id: "96-mc-4",
      subtopicId: "96-1",
      type: "multiple_choice",
      prompt:
        '"Sales dropped; therefore, prices were cut." ifadesinin Türkçesi hangisidir?',
      options: [
        "Meşgul. Dahası, seyahatte.",
        "Yemek lezzetliydi. Üstelik ucuzdu.",
        "Çok çalıştı. Bu yüzden geçti.",
        "Satışlar düştü; bu nedenle fiyatlar indirildi.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Satışlar düştü; bu nedenle fiyatlar indirildi.**",
      speakText: "Sales dropped; therefore, prices were cut.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "96-fb-1",
      subtopicId: "96-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He is busy. _____, he is travelling.** ("Meşgul. Dahası, seyahatte.")',
      answer: "Furthermore",
      acceptedAnswers: ["Furthermore"],
      explanation:
        "Doğru cevap **Furthermore**: He is busy. Furthermore, he is travelling. (furthermore)",
      speakText: "He is busy. Furthermore, he is travelling.",
    },
    {
      id: "96-fb-2",
      subtopicId: "96-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She studied hard. _____, she passed.** ("Çok çalıştı. Bu yüzden geçti.")',
      answer: "Therefore",
      acceptedAnswers: ["Therefore"],
      explanation:
        "Doğru cevap **Therefore**: She studied hard. Therefore, she passed. (therefore)",
      speakText: "She studied hard. Therefore, she passed.",
    },
    {
      id: "96-fb-3",
      subtopicId: "96-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was late; _____, we kept working.** ("Geç olmuştu; yine de çalışmaya devam ettik.")',
      answer: "however",
      acceptedAnswers: ["however"],
      explanation:
        "Doğru cevap **however**: It was late; however, we kept working. (however)",
      speakText: "It was late; however, we kept working.",
    },
    {
      id: "96-fb-4",
      subtopicId: "96-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Sales dropped; _____, prices were cut.** ("Satışlar düştü; bu nedenle fiyatlar indirildi.")',
      answer: "therefore",
      acceptedAnswers: ["therefore"],
      explanation:
        "Doğru cevap **therefore**: Sales dropped; therefore, prices were cut. (sonuç)",
      speakText: "Sales dropped; therefore, prices were cut.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "96-tf-1",
      subtopicId: "96-1",
      type: "true_false",
      prompt:
        '"The food was tasty. Moreover, it was cheap." cümlesi ("Yemek lezzetliydi. Üstelik ucuzdu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The food was tasty. Moreover, it was cheap.** (moreover)",
      speakText: "The food was tasty. Moreover, it was cheap.",
    },
    {
      id: "96-tf-2",
      subtopicId: "96-1",
      type: "true_false",
      prompt:
        '"Sales dropped; therefore, prices were cut." cümlesi ("Satışlar düştü; bu nedenle fiyatlar indirildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Sales dropped; therefore, prices were cut.** (sonuç)",
      speakText: "Sales dropped; therefore, prices were cut.",
    },
    {
      id: "96-tf-3",
      subtopicId: "96-1",
      type: "true_false",
      prompt:
        '"I wanted to go. However, I was tired." cümlesi ("Gitmek istedim. Ancak yorgundum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I wanted to go. However, I was tired.** (virgüllü however)",
      speakText: "I wanted to go. However, I was tired.",
    },
    {
      id: "96-tf-4",
      subtopicId: "96-1",
      type: "true_false",
      prompt:
        '"She studied hard. Therefore, she passed." cümlesi ("Çok çalıştı. Bu yüzden geçti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She studied hard. Therefore, she passed.** (therefore)",
      speakText: "She studied hard. Therefore, she passed.",
    },
  ],
  exercisesMatching: [
    {
      id: "96-match-1",
      subtopicId: "96-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
      ],
    },
    {
      id: "96-match-2",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
      ],
    },
    {
      id: "96-match-3",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
      ],
    },
    {
      id: "96-match-4",
      subtopicId: "96-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
      ],
    },
    {
      id: "96-match-5",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
      ],
    },
    {
      id: "96-match-6",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
      ],
    },
    {
      id: "96-match-7",
      subtopicId: "96-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
      ],
    },
    {
      id: "96-match-8",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
      ],
    },
    {
      id: "96-match-9",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
      ],
    },
    {
      id: "96-match-10",
      subtopicId: "96-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
      ],
    },
    {
      id: "96-match-11",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
      ],
    },
    {
      id: "96-match-12",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
      ],
    },
    {
      id: "96-match-13",
      subtopicId: "96-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "Sales dropped; therefore, prices were cut.",
          right: "Satışlar düştü; bu nedenle fiyatlar indirildi.",
        },
      ],
    },
    {
      id: "96-match-14",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
        {
          left: "It was late; however, we kept working.",
          right: "Geç olmuştu; yine de çalışmaya devam ettik.",
        },
      ],
    },
    {
      id: "96-match-15",
      subtopicId: "96-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I wanted to go. However, I was tired.",
          right: "Gitmek istedim. Ancak yorgundum.",
        },
        {
          left: "She studied hard. Therefore, she passed.",
          right: "Çok çalıştı. Bu yüzden geçti.",
        },
        {
          left: "He is busy. Furthermore, he is travelling.",
          right: "Meşgul. Dahası, seyahatte.",
        },
        {
          left: "The food was tasty. Moreover, it was cheap.",
          right: "Yemek lezzetliydi. Üstelik ucuzdu.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "96-cw-1",
      subtopicId: "96-1",
      type: "crossword",
      rows: 4,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'It was late; _____, we kept working. ("Geç olmuştu; yine de çalışmaya devam ettik.")',
          answer: "HOWEVER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'The food was tasty. _____, it was cheap. ("Yemek lezzetliydi. Üstelik ucuzdu.")',
          answer: "MOREOVER",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'He is busy. _____, he is travelling. ("Meşgul. Dahası, seyahatte.")',
          answer: "FURTHERMORE",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'She studied hard. _____, she passed. ("Çok çalıştı. Bu yüzden geçti.")',
          answer: "THEREFORE",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "96-listen-1",
      subtopicId: "96-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "The food was tasty. Moreover, it was cheap.",
      answer: "The food was tasty. Moreover, it was cheap.",
      acceptedAnswers: [
        "The food was tasty. Moreover, it was cheap.",
        "The food was tasty. Moreover it was cheap.",
        "The food was tasty. Moreover, it was cheap",
      ],
      explanation:
        'Duyulan cümle: **The food was tasty. Moreover, it was cheap.** ("Yemek lezzetliydi. Üstelik ucuzdu.")',
    },
    {
      id: "96-listen-2",
      subtopicId: "96-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "He is busy. Furthermore, he is travelling.",
      answer: "He is busy. Furthermore, he is travelling.",
      acceptedAnswers: [
        "He is busy. Furthermore, he is travelling.",
        "He is busy. Furthermore he is travelling.",
        "He is busy. Furthermore, he is travelling",
        "He's busy. Furthermore, he is travelling.",
        "He's busy. Furthermore he is travelling.",
        "He's busy. Furthermore, he is travelling",
      ],
      explanation:
        'Duyulan cümle: **He is busy. Furthermore, he is travelling.** ("Meşgul. Dahası, seyahatte.")',
    },
    {
      id: "96-listen-3",
      subtopicId: "96-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I wanted to go. However, I was tired.",
      answer: "I wanted to go. However, I was tired.",
      acceptedAnswers: [
        "I wanted to go. However, I was tired.",
        "I wanted to go. However I was tired.",
        "I wanted to go. However, I was tired",
      ],
      explanation:
        'Duyulan cümle: **I wanted to go. However, I was tired.** ("Gitmek istedim. Ancak yorgundum.")',
    },
    {
      id: "96-listen-4",
      subtopicId: "96-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It was late; however, we kept working.",
      answer: "It was late; however, we kept working.",
      acceptedAnswers: [
        "It was late; however, we kept working.",
        "It was late however we kept working.",
        "It was late; however, we kept working",
      ],
      explanation:
        'Duyulan cümle: **It was late; however, we kept working.** ("Geç olmuştu; yine de çalışmaya devam ettik.")',
    },
  ],
  test: [
    {
      id: "test-96-mc-1",
      subtopicId: "96-1",
      type: "multiple_choice",
      prompt:
        '"She studied hard. Therefore, she passed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Meşgul. Dahası, seyahatte.",
        "Gitmek istedim. Ancak yorgundum.",
        "Çok çalıştı. Bu yüzden geçti.",
        "Yemek lezzetliydi. Üstelik ucuzdu.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çok çalıştı. Bu yüzden geçti.**",
      speakText: "She studied hard. Therefore, she passed.",
    },
    {
      id: "test-96-mc-2",
      subtopicId: "96-1",
      type: "multiple_choice",
      prompt:
        '"The food was tasty. Moreover, it was cheap." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yemek lezzetliydi. Üstelik ucuzdu.",
        "Çok çalıştı. Bu yüzden geçti.",
        "Meşgul. Dahası, seyahatte.",
        "Geç olmuştu; yine de çalışmaya devam ettik.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yemek lezzetliydi. Üstelik ucuzdu.**",
      speakText: "The food was tasty. Moreover, it was cheap.",
    },
    {
      id: "test-96-fb-1",
      subtopicId: "96-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I wanted to go. _____, I was tired.** ("Gitmek istedim. Ancak yorgundum.")',
      answer: "However",
      acceptedAnswers: ["However"],
      explanation:
        "Doğru cevap **However**: I wanted to go. However, I was tired. (virgüllü however)",
      speakText: "I wanted to go. However, I was tired.",
    },
    {
      id: "test-96-fb-2",
      subtopicId: "96-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The food was tasty. _____, it was cheap.** ("Yemek lezzetliydi. Üstelik ucuzdu.")',
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation:
        "Doğru cevap **Moreover**: The food was tasty. Moreover, it was cheap. (moreover)",
      speakText: "The food was tasty. Moreover, it was cheap.",
    },
    {
      id: "test-96-tf-1",
      subtopicId: "96-1",
      type: "true_false",
      prompt:
        '"He is busy. Furthermore, he is travelling." cümlesi ("Meşgul. Dahası, seyahatte.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He is busy. Furthermore, he is travelling.** (furthermore)",
      speakText: "He is busy. Furthermore, he is travelling.",
    },
    {
      id: "test-96-tf-2",
      subtopicId: "96-1",
      type: "true_false",
      prompt:
        '"It was late; however, we kept working." cümlesi ("Geç olmuştu; yine de çalışmaya devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was late; however, we kept working.** (however)",
      speakText: "It was late; however, we kept working.",
    },
    {
      id: "test-96-listen-1",
      subtopicId: "96-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She studied hard. Therefore, she passed.",
      answer: "She studied hard. Therefore, she passed.",
      acceptedAnswers: [
        "She studied hard. Therefore, she passed.",
        "She studied hard. Therefore she passed.",
        "She studied hard. Therefore, she passed",
      ],
      explanation:
        'Duyulan cümle: **She studied hard. Therefore, she passed.** ("Çok çalıştı. Bu yüzden geçti.")',
    },
    {
      id: "test-96-listen-2",
      subtopicId: "96-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Sales dropped; therefore, prices were cut.",
      answer: "Sales dropped; therefore, prices were cut.",
      acceptedAnswers: [
        "Sales dropped; therefore, prices were cut.",
        "Sales dropped therefore prices were cut.",
        "Sales dropped; therefore, prices were cut",
      ],
      explanation:
        'Duyulan cümle: **Sales dropped; therefore, prices were cut.** ("Satışlar düştü; bu nedenle fiyatlar indirildi.")',
    },
  ],
};
