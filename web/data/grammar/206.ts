import type { TopicContent } from "@/data/grammar/types";

export const topicContent206: TopicContent = {
  topicId: "206",
  level: "C2",
  title: "Sözcüksel ve Sözdizimsel Hassasiyet",
  titleEng: "Lexical and Syntactic Precision",
  titleEx: "Precision, Word Choice, Syntax",
  intro:
    "Yakın anlamlı kelimeler nadiren tam eş anlamlıdır. **\\Slim\\**, **\\thin\\** ve **\\skinny\\** aynı bedeni anlatabilir, ama biri övgü, biri tarafsız, biri eleştiri gibi duyulur. Sözdiziminde de tek bir kelimenin yeri anlamı değiştirir: **\\Only I saw him\\**, **\\I only saw him\\** ve **\\I saw only him\\** farklı şeyler söyler. Hassasiyet, süslü kelimeyi değil, tam karşılığı olan kelimeyi bulmaktır.",
  testIntro:
    "Bu test, **Sözcüksel ve Sözdizimsel Hassasiyet** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "206-1",
        title: "Sözcüksel ve Sözdizimsel Hassasiyet",
        titleEn: "Lexical and Syntactic Precision",
        paragraphs: [
          "**Sözcüksel ve Sözdizimsel Hassasiyet** **\\Precision\\**, **\\Word Choice\\**, **\\Syntax\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Precision\\**, birinde **\\Syntax\\** farkını hissettir.",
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
            en: "\\Precision\\ beats vague synonyms in contracts.",
            tr: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
            note: "Precision",
          },
          {
            en: "Choose \\precision\\ when stakes are high.",
            tr: "Yüksek riskte hassasiyeti seç.",
            note: "Precision",
          },
          {
            en: "\\Word choice\\ reveals attitude as much as grammar.",
            tr: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
            note: "Word Choice",
          },
          {
            en: "Revise \\word choice\\ for a calmer tone.",
            tr: "Daha sakin ton için sözcük seçimini gözden geçir.",
            note: "Word Choice",
          },
          {
            en: "English \\syntax\\ favours subject before verb in statements.",
            tr: "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
            note: "Syntax",
          },
          {
            en: "\\Syntax\\ errors often come from literal translation.",
            tr: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
            note: "Syntax",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "206-mc-1",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.**",
      speakText: "Syntax errors often come from literal translation.",
    },
    {
      id: "206-mc-2",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Precision beats vague synonyms in contracts." ifadesinin Türkçesi hangisidir?',
      options: [
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Yüksek riskte hassasiyeti seç.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.**",
      speakText: "Precision beats vague synonyms in contracts.",
    },
    {
      id: "206-mc-3",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.**",
      speakText: "English syntax favours subject before verb in statements.",
    },
    {
      id: "206-mc-4",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Choose precision when stakes are high." ifadesinin Türkçesi hangisidir?',
      options: [
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yüksek riskte hassasiyeti seç.**",
      speakText: "Choose precision when stakes are high.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "206-fb-1",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ beats vague synonyms in contracts.** ("Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.")',
      answer: "Precision",
      acceptedAnswers: ["Precision"],
      explanation:
        "Doğru cevap **Precision**: Precision beats vague synonyms in contracts. (Precision)",
      speakText: "Precision beats vague synonyms in contracts.",
    },
    {
      id: "206-fb-2",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ reveals attitude as much as grammar.** ("Sözcük seçimi dilbilgisi kadar tutumu gösterir.")',
      answer: "Word choice",
      acceptedAnswers: ["Word choice"],
      explanation:
        "Doğru cevap **Word choice**: Word choice reveals attitude as much as grammar. (Word Choice)",
      speakText: "Word choice reveals attitude as much as grammar.",
    },
    {
      id: "206-fb-3",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ errors often come from literal translation.** ("Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.")',
      answer: "Syntax",
      acceptedAnswers: ["Syntax"],
      explanation:
        "Doğru cevap **Syntax**: Syntax errors often come from literal translation. (Syntax)",
      speakText: "Syntax errors often come from literal translation.",
    },
    {
      id: "206-fb-4",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Revise _____ for a calmer tone.** ("Daha sakin ton için sözcük seçimini gözden geçir.")',
      answer: "word choice",
      acceptedAnswers: ["word choice"],
      explanation:
        "Doğru cevap **word choice**: Revise word choice for a calmer tone. (Word Choice)",
      speakText: "Revise word choice for a calmer tone.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "206-tf-1",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Revise word choice for a calmer tone." cümlesi ("Daha sakin ton için sözcük seçimini gözden geçir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Revise word choice for a calmer tone.** (Word Choice)",
      speakText: "Revise word choice for a calmer tone.",
    },
    {
      id: "206-tf-2",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Precision beats vague synonyms in contracts." cümlesi ("Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Precision beats vague synonyms in contracts.** (Precision)",
      speakText: "Precision beats vague synonyms in contracts.",
    },
    {
      id: "206-tf-3",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Word choice reveals attitude as much as grammar." cümlesi ("Sözcük seçimi dilbilgisi kadar tutumu gösterir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Word choice reveals attitude as much as grammar.** (Word Choice)",
      speakText: "Word choice reveals attitude as much as grammar.",
    },
    {
      id: "206-tf-4",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." cümlesi ("İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **English syntax favours subject before verb in statements.** (Syntax)",
      speakText: "English syntax favours subject before verb in statements.",
    },
  ],
  exercisesMatching: [
    {
      id: "206-match-1",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "206-match-2",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
      ],
    },
    {
      id: "206-match-3",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
    {
      id: "206-match-4",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "206-match-5",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
      ],
    },
    {
      id: "206-match-6",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
      ],
    },
    {
      id: "206-match-7",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
      ],
    },
    {
      id: "206-match-8",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
      ],
    },
    {
      id: "206-match-9",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
      ],
    },
    {
      id: "206-match-10",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
      ],
    },
    {
      id: "206-match-11",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "206-match-12",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
      ],
    },
    {
      id: "206-match-13",
      subtopicId: "206-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
      ],
    },
    {
      id: "206-match-14",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
        {
          left: "Revise word choice for a calmer tone.",
          right: "Daha sakin ton için sözcük seçimini gözden geçir.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
      ],
    },
    {
      id: "206-match-15",
      subtopicId: "206-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Choose precision when stakes are high.",
          right: "Yüksek riskte hassasiyeti seç.",
        },
        {
          left: "Word choice reveals attitude as much as grammar.",
          right: "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Precision beats vague synonyms in contracts.",
          right: "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "206-listen-1",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Precision beats vague synonyms in contracts.",
      answer: "Precision beats vague synonyms in contracts.",
      acceptedAnswers: [
        "Precision beats vague synonyms in contracts.",
        "Precision beats vague synonyms in contracts",
      ],
      explanation:
        'Duyulan cümle: **Precision beats vague synonyms in contracts.** ("Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.")',
    },
    {
      id: "206-listen-2",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Word choice reveals attitude as much as grammar.",
      answer: "Word choice reveals attitude as much as grammar.",
      acceptedAnswers: [
        "Word choice reveals attitude as much as grammar.",
        "Word choice reveals attitude as much as grammar",
      ],
      explanation:
        'Duyulan cümle: **Word choice reveals attitude as much as grammar.** ("Sözcük seçimi dilbilgisi kadar tutumu gösterir.")',
    },
    {
      id: "206-listen-3",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "English syntax favours subject before verb in statements.",
      answer: "English syntax favours subject before verb in statements.",
      acceptedAnswers: [
        "English syntax favours subject before verb in statements.",
        "English syntax favours subject before verb in statements",
      ],
      explanation:
        'Duyulan cümle: **English syntax favours subject before verb in statements.** ("İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.")',
    },
    {
      id: "206-listen-4",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Syntax errors often come from literal translation.",
      answer: "Syntax errors often come from literal translation.",
      acceptedAnswers: [
        "Syntax errors often come from literal translation.",
        "Syntax errors often come from literal translation",
      ],
      explanation:
        'Duyulan cümle: **Syntax errors often come from literal translation.** ("Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.")',
    },
  ],
  test: [
    {
      id: "test-206-mc-1",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Revise word choice for a calmer tone." ifadesinin Türkçesi hangisidir?',
      options: [
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Yüksek riskte hassasiyeti seç.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Daha sakin ton için sözcük seçimini gözden geçir.**",
      speakText: "Revise word choice for a calmer tone.",
    },
    {
      id: "test-206-mc-2",
      subtopicId: "206-1",
      type: "multiple_choice",
      prompt:
        '"Word choice reveals attitude as much as grammar." ifadesinin Türkçesi hangisidir?',
      options: [
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Sözcük seçimi dilbilgisi kadar tutumu gösterir.",
        "Daha sakin ton için sözcük seçimini gözden geçir.",
        "Sözleşmelerde hassasiyet belirsiz eş anlamlılardan üstündür.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Sözcük seçimi dilbilgisi kadar tutumu gösterir.**",
      speakText: "Word choice reveals attitude as much as grammar.",
    },
    {
      id: "test-206-fb-1",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **English _____ favours subject before verb in statements.** ("İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.")',
      answer: "syntax",
      acceptedAnswers: ["syntax"],
      explanation:
        "Doğru cevap **syntax**: English syntax favours subject before verb in statements. (Syntax)",
      speakText: "English syntax favours subject before verb in statements.",
    },
    {
      id: "test-206-fb-2",
      subtopicId: "206-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Choose _____ when stakes are high.** ("Yüksek riskte hassasiyeti seç.")',
      answer: "precision",
      acceptedAnswers: ["precision"],
      explanation:
        "Doğru cevap **precision**: Choose precision when stakes are high. (Precision)",
      speakText: "Choose precision when stakes are high.",
    },
    {
      id: "test-206-tf-1",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Choose precision when stakes are high." cümlesi ("Yüksek riskte hassasiyeti seç.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Choose precision when stakes are high.** (Precision)",
      speakText: "Choose precision when stakes are high.",
    },
    {
      id: "test-206-tf-2",
      subtopicId: "206-1",
      type: "true_false",
      prompt:
        '"Syntax errors often come from literal translation." cümlesi ("Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Syntax errors often come from literal translation.** (Syntax)",
      speakText: "Syntax errors often come from literal translation.",
    },
    {
      id: "test-206-listen-1",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Choose precision when stakes are high.",
      answer: "Choose precision when stakes are high.",
      acceptedAnswers: [
        "Choose precision when stakes are high.",
        "Choose precision when stakes are high",
      ],
      explanation:
        'Duyulan cümle: **Choose precision when stakes are high.** ("Yüksek riskte hassasiyeti seç.")',
    },
    {
      id: "test-206-listen-2",
      subtopicId: "206-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Revise word choice for a calmer tone.",
      answer: "Revise word choice for a calmer tone.",
      acceptedAnswers: [
        "Revise word choice for a calmer tone.",
        "Revise word choice for a calmer tone",
      ],
      explanation:
        'Duyulan cümle: **Revise word choice for a calmer tone.** ("Daha sakin ton için sözcük seçimini gözden geçir.")',
    },
  ],
};
