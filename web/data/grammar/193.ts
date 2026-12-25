import type { TopicContent } from "@/data/grammar/types";

export const topicContent193: TopicContent = {
  topicId: "193",
  level: "C2",
  title: "İleri Bağımsız Yapılar",
  titleEng: "Advanced Absolute Constructions",
  titleEx: "Absolute, Independent Participial",
  intro:
    "Bağımsız yapılar ana cümleye bağlaçsız eklenir ve kendi öznesini taşır: **\\His hands shaking, he opened the letter.\\** (Elleri titreyerek mektubu açtı.) **\\With\\** eklenince daha gündelik bir ton kazanır: **\\With his hands shaking…\\** Fiil tamamen düşebilir: **\\Dinner over, they left.\\** Edebî anlatımda sahneye ayrıntı katar, resmî metinde ise koşul ve gerekçeyi kısaca verir.",
  testIntro:
    "Bu test, **İleri Bağımsız Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "193-1",
        title: "İleri Bağımsız Yapılar",
        titleEn: "Advanced Absolute Constructions",
        paragraphs: [
          "**İleri Bağımsız Yapılar** (Advanced Absolute Constructions) C2 düzeyinde ana cümleyi kısaltmak için **zarf-fiil** ve **participle** cümlecikleri kullanır; kartta **\\Absolute\\**, **\\Independent Participial\\** kalıpları bir arada görülür.",
          "**\\-ing\\** ve **\\V3\\** biçimlerinde öznenin aynı kalması gerekir: **\\Walking home, she called her mother.\\** doğruyken farklı özne hatalıdır. **\\While Doing\\** ile eşzamanlı eylem netleşir.",
          "Perfect participle (**\\Absolute\\**, **\\Independent Participial\\**) önce tamamlanan eylemi ana cümleden önce gösterir; sırada önce–sonra ilişkisini Türkçe «-dıktan sonra» ile karşılaştır.",
          "Önce iki örneği sesli oku; ardından aynı **\\Absolute\\** yapısıyla kendi cümleni kur ve alıştırmada özne uyumunu kontrol et.",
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
            en: "The storm over, we continued our walk.",
            tr: "Fırtına bitince yürüyüşe devam ettik.",
            note: "absolute clause",
          },
          {
            en: "All things being equal, option B is cheaper.",
            tr: "Her şey eşitse B seçeneği daha ucuz.",
            note: "Absolute",
          },
          {
            en: "\\Independent participial\\ clauses set scene or condition.",
            tr: "Bağımsız participial cümlecikler sahne veya koşul kurar.",
            note: "Independent Participial",
          },
          {
            en: "Weather permitting is an \\independent participial\\ phrase.",
            tr: "Weather permitting bağımsız participial öbektir.",
            note: "Independent Participial",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "193-mc-1",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        '"Weather permitting is an independent participial phrase." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fırtına bitince yürüyüşe devam ettik.",
        "Her şey eşitse B seçeneği daha ucuz.",
        "Weather permitting bağımsız participial öbektir.",
        "Bağımsız participial cümlecikler sahne veya koşul kurar.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Weather permitting bağımsız participial öbektir.**",
      speakText: "Weather permitting is an independent participial phrase.",
    },
    {
      id: "193-mc-2",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        '"Independent participial clauses set scene or condition." ifadesinin Türkçesi hangisidir?',
      options: [
        "Weather permitting bağımsız participial öbektir.",
        "Her şey eşitse B seçeneği daha ucuz.",
        "Bağımsız participial cümlecikler sahne veya koşul kurar.",
        "Fırtına bitince yürüyüşe devam ettik.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Bağımsız participial cümlecikler sahne veya koşul kurar.**",
      speakText: "Independent participial clauses set scene or condition.",
    },
    {
      id: "193-mc-3",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        '"The storm over, we continued our walk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Weather permitting bağımsız participial öbektir.",
        "Her şey eşitse B seçeneği daha ucuz.",
        "Bağımsız participial cümlecikler sahne veya koşul kurar.",
        "Fırtına bitince yürüyüşe devam ettik.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Fırtına bitince yürüyüşe devam ettik.**",
      speakText: "The storm over, we continued our walk.",
    },
    {
      id: "193-mc-4",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        '"All things being equal, option B is cheaper." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fırtına bitince yürüyüşe devam ettik.",
        "Bağımsız participial cümlecikler sahne veya koşul kurar.",
        "Weather permitting bağımsız participial öbektir.",
        "Her şey eşitse B seçeneği daha ucuz.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Her şey eşitse B seçeneği daha ucuz.**",
      speakText: "All things being equal, option B is cheaper.",
    },
    {
      id: "193-mc-5",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        '"Fırtına bitince yürüyüşe devam ettik." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The storm over, we continuing our walk.",
        "The storm over, we continued our walk.",
        "Weather permitting is an independent participial phrase.",
        "The storm over, we continue our walk.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The storm over, we continued our walk.** (absolute clause)",
    },
    {
      id: "193-mc-6",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **All things being equal, option B _____ cheaper.** ("Her şey eşitse B seçeneği daha ucuz.")',
      options: ["are", "is", "be", "am"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **is**: All things being equal, option B is cheaper. (Absolute)",
      speakText: "All things being equal, option B is cheaper.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "193-fb-1",
      subtopicId: "193-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The storm over, we _____ (continue) our walk.** ("Fırtına bitince yürüyüşe devam ettik.")',
      answer: "continued",
      acceptedAnswers: ["continued"],
      explanation:
        "Doğru cevap **continued**: The storm over, we continued our walk. (absolute clause)",
      speakText: "The storm over, we continued our walk.",
    },
    {
      id: "193-fb-2",
      subtopicId: "193-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Weather permitting is an _____ phrase.** ("Weather permitting bağımsız participial öbektir.")',
      answer: "independent participial",
      acceptedAnswers: ["independent participial"],
      explanation:
        "Doğru cevap **independent participial**: Weather permitting is an independent participial phrase. (Independent Participial)",
      speakText: "Weather permitting is an independent participial phrase.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "193-tf-1",
      subtopicId: "193-1",
      type: "true_false",
      prompt:
        '"The storm over, we continued our walk." cümlesi ("Fırtına bitince yürüyüşe devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The storm over, we continued our walk.** (absolute clause)",
      speakText: "The storm over, we continued our walk.",
    },
    {
      id: "193-tf-2",
      subtopicId: "193-1",
      type: "true_false",
      prompt:
        '"The storm over, we continuing our walk." cümlesi ("Fırtına bitince yürüyüşe devam ettik.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **continuing** yerine **continued** gelmeli: The storm over, we continued our walk.",
    },
    {
      id: "193-tf-3",
      subtopicId: "193-1",
      type: "true_false",
      prompt:
        '"All things being equal, option B am cheaper." cümlesi ("Her şey eşitse B seçeneği daha ucuz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **is** gelmeli: All things being equal, option B is cheaper.",
    },
    {
      id: "193-tf-4",
      subtopicId: "193-1",
      type: "true_false",
      prompt:
        '"All things being equal, option B is cheaper." cümlesi ("Her şey eşitse B seçeneği daha ucuz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **All things being equal, option B is cheaper.** (Absolute)",
      speakText: "All things being equal, option B is cheaper.",
    },
  ],
  exercisesMatching: [
    {
      id: "193-match-1",
      subtopicId: "193-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Independent participial clauses set scene or condition.",
          right: "Bağımsız participial cümlecikler sahne veya koşul kurar.",
        },
        {
          left: "Weather permitting is an independent participial phrase.",
          right: "Weather permitting bağımsız participial öbektir.",
        },
        {
          left: "All things being equal, option B is cheaper.",
          right: "Her şey eşitse B seçeneği daha ucuz.",
        },
        {
          left: "The storm over, we continued our walk.",
          right: "Fırtına bitince yürüyüşe devam ettik.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "193-listen-1",
      subtopicId: "193-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The storm over, we continued our walk.",
      answer: "The storm over, we continued our walk.",
      acceptedAnswers: [
        "The storm over, we continued our walk.",
        "The storm over we continued our walk.",
        "The storm over, we continued our walk",
      ],
      explanation:
        'Duyulan cümle: **The storm over, we continued our walk.** ("Fırtına bitince yürüyüşe devam ettik.")',
    },
    {
      id: "193-listen-2",
      subtopicId: "193-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Weather permitting is an independent participial phrase.",
      answer: "Weather permitting is an independent participial phrase.",
      acceptedAnswers: [
        "Weather permitting is an independent participial phrase.",
        "Weather permitting is an independent participial phrase",
      ],
      explanation:
        'Duyulan cümle: **Weather permitting is an independent participial phrase.** ("Weather permitting bağımsız participial öbektir.")',
    },
  ],
  test: [
    {
      id: "test-193-mc-1",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The storm over, we _____ our walk.** ("Fırtına bitince yürüyüşe devam ettik.")',
      options: ["continued", "continue", "continuing"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **continued**: The storm over, we continued our walk. (absolute clause)",
      speakText: "The storm over, we continued our walk.",
    },
    {
      id: "test-193-mc-2",
      subtopicId: "193-1",
      type: "multiple_choice",
      prompt:
        '"Her şey eşitse B seçeneği daha ucuz." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "All things being equal, option B is cheaper.",
        "Weather permitting is an independent participial phrase.",
        "All things being equal, option B am cheaper.",
        "All things being equal, option B are cheaper.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **All things being equal, option B is cheaper.** (Absolute)",
    },
    {
      id: "test-193-fb-1",
      subtopicId: "193-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **All things being equal, option B _____ (be) cheaper.** ("Her şey eşitse B seçeneği daha ucuz.")',
      answer: "is",
      acceptedAnswers: ["is"],
      explanation:
        "Doğru cevap **is**: All things being equal, option B is cheaper. (Absolute)",
      speakText: "All things being equal, option B is cheaper.",
    },
    {
      id: "test-193-fb-2",
      subtopicId: "193-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ clauses set scene or condition.** ("Bağımsız participial cümlecikler sahne veya koşul kurar.")',
      answer: "Independent participial",
      acceptedAnswers: ["Independent participial"],
      explanation:
        "Doğru cevap **Independent participial**: Independent participial clauses set scene or condition. (Independent Participial)",
      speakText: "Independent participial clauses set scene or condition.",
    },
    {
      id: "test-193-tf-1",
      subtopicId: "193-1",
      type: "true_false",
      prompt:
        '"Independent participial clauses set scene or condition." cümlesi ("Bağımsız participial cümlecikler sahne veya koşul kurar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Independent participial clauses set scene or condition.** (Independent Participial)",
      speakText: "Independent participial clauses set scene or condition.",
    },
    {
      id: "test-193-tf-2",
      subtopicId: "193-1",
      type: "true_false",
      prompt:
        '"Weather permitting is an independent participial phrase." cümlesi ("Weather permitting bağımsız participial öbektir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Weather permitting is an independent participial phrase.** (Independent Participial)",
      speakText: "Weather permitting is an independent participial phrase.",
    },
    {
      id: "test-193-listen-1",
      subtopicId: "193-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Independent participial clauses set scene or condition.",
      answer: "Independent participial clauses set scene or condition.",
      acceptedAnswers: [
        "Independent participial clauses set scene or condition.",
        "Independent participial clauses set scene or condition",
      ],
      explanation:
        'Duyulan cümle: **Independent participial clauses set scene or condition.** ("Bağımsız participial cümlecikler sahne veya koşul kurar.")',
    },
    {
      id: "test-193-listen-2",
      subtopicId: "193-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "All things being equal, option B is cheaper.",
      answer: "All things being equal, option B is cheaper.",
      acceptedAnswers: [
        "All things being equal, option B is cheaper.",
        "All things being equal option B is cheaper.",
        "All things being equal, option B is cheaper",
      ],
      explanation:
        'Duyulan cümle: **All things being equal, option B is cheaper.** ("Her şey eşitse B seçeneği daha ucuz.")',
    },
  ],
};
