import type { TopicContent } from "@/data/grammar/types";

export const topicContent205: TopicContent = {
  topicId: "205",
  level: "C2",
  title: "İleri Eşdizim Kalıpları",
  titleEng: "Advanced Collocational Patterns",
  titleEx: "Collocations, Strong, Weak",
  intro:
    "Eşdizim (**collocation**), kelimelerin doğal olarak hangi kelimelerle yan yana geldiğidir. **\\Strong coffee\\** denir ama **\\powerful coffee\\** denmez; karar **\\make\\** ile, ödev **\\do\\** ile kullanılır: **\\make a decision\\**, **\\do homework\\**. Güçlü eşdizimlerde seçenek çok azdır: **\\bitterly cold\\**, **\\rancid butter\\**. Zayıf olanlarda kelime pek çok eşle kullanılabilir: **\\big house\\**. Dilbilgisi kusursuz bir cümleyi doğal yapan da çoğu zaman budur.",
  testIntro:
    "Bu test, **İleri Eşdizim Kalıpları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "205-1",
        title: "İleri Eşdizim Kalıpları",
        titleEn: "Advanced Collocational Patterns",
        paragraphs: [
          "**İleri Eşdizim Kalıpları** **\\Collocations\\**, **\\Strong\\**, **\\Weak\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Collocations\\**, birinde **\\Weak\\** farkını hissettir.",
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
            en: "Strong \\collocations\\ sound native immediately.",
            tr: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
            note: "Collocations",
          },
          {
            en: "Weak \\collocations\\ still communicate but feel off.",
            tr: "Zayıf eşdizimler anlaşılır ama yapay durur.",
            note: "Collocations",
          },
          {
            en: "\\Strong\\ collocations pair common verbs with nouns.",
            tr: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
            note: "Strong",
          },
          {
            en: "She has a \\strong\\ grasp of idioms.",
            tr: "Deyimlere güçlü bir hâkimiyeti var.",
            note: "Strong",
          },
          {
            en: "\\Weak\\ tea pairs naturally in English collocations.",
            tr: "Weak tea İngilizcede doğal bir eşdizimdir.",
            note: "Weak",
          },
          {
            en: "Avoid \\weak\\ verb–noun pairs in formal drafts.",
            tr: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
            note: "Weak",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "205-mc-1",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak tea pairs naturally in English collocations." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Weak tea İngilizcede doğal bir eşdizimdir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Weak tea İngilizcede doğal bir eşdizimdir.**",
      speakText: "Weak tea pairs naturally in English collocations.",
    },
    {
      id: "205-mc-2",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." ifadesinin Türkçesi hangisidir?',
      options: [
        "Deyimlere güçlü bir hâkimiyeti var.",
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.**",
      speakText: "Avoid weak verb–noun pairs in formal drafts.",
    },
    {
      id: "205-mc-3",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Strong collocations pair common verbs with nouns." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.**",
      speakText: "Strong collocations pair common verbs with nouns.",
    },
    {
      id: "205-mc-4",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Strong collocations sound native immediately." ifadesinin Türkçesi hangisidir?',
      options: [
        "Weak tea İngilizcede doğal bir eşdizimdir.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Deyimlere güçlü bir hâkimiyeti var.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Güçlü eşdizimler hemen ana dil gibi duyulur.**",
      speakText: "Strong collocations sound native immediately.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "205-fb-1",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ tea pairs naturally in English collocations.** ("Weak tea İngilizcede doğal bir eşdizimdir.")',
      answer: "Weak",
      acceptedAnswers: ["Weak"],
      explanation:
        "Doğru cevap **Weak**: Weak tea pairs naturally in English collocations. (Weak)",
      speakText: "Weak tea pairs naturally in English collocations.",
    },
    {
      id: "205-fb-2",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She has a _____ grasp of idioms.** ("Deyimlere güçlü bir hâkimiyeti var.")',
      answer: "strong",
      acceptedAnswers: ["strong"],
      explanation:
        "Doğru cevap **strong**: She has a strong grasp of idioms. (Strong)",
      speakText: "She has a strong grasp of idioms.",
    },
    {
      id: "205-fb-3",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Weak _____ still communicate but feel off.** ("Zayıf eşdizimler anlaşılır ama yapay durur.")',
      answer: "collocations",
      acceptedAnswers: ["collocations"],
      explanation:
        "Doğru cevap **collocations**: Weak collocations still communicate but feel off. (Collocations)",
      speakText: "Weak collocations still communicate but feel off.",
    },
    {
      id: "205-fb-4",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ collocations pair common verbs with nouns.** ("Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.")',
      answer: "Strong",
      acceptedAnswers: ["Strong"],
      explanation:
        "Doğru cevap **Strong**: Strong collocations pair common verbs with nouns. (Strong)",
      speakText: "Strong collocations pair common verbs with nouns.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "205-tf-1",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"She has a strong grasp of idioms." cümlesi ("Deyimlere güçlü bir hâkimiyeti var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She has a strong grasp of idioms.** (Strong)",
      speakText: "She has a strong grasp of idioms.",
    },
    {
      id: "205-tf-2",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak collocations still communicate but feel off." cümlesi ("Zayıf eşdizimler anlaşılır ama yapay durur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Weak collocations still communicate but feel off.** (Collocations)",
      speakText: "Weak collocations still communicate but feel off.",
    },
    {
      id: "205-tf-3",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations sound native immediately." cümlesi ("Güçlü eşdizimler hemen ana dil gibi duyulur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Strong collocations sound native immediately.** (Collocations)",
      speakText: "Strong collocations sound native immediately.",
    },
    {
      id: "205-tf-4",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Weak tea pairs naturally in English collocations." cümlesi ("Weak tea İngilizcede doğal bir eşdizimdir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Weak tea pairs naturally in English collocations.** (Weak)",
      speakText: "Weak tea pairs naturally in English collocations.",
    },
  ],
  exercisesMatching: [
    {
      id: "205-match-1",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
      ],
    },
    {
      id: "205-match-2",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
      ],
    },
    {
      id: "205-match-3",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
    {
      id: "205-match-4",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
      ],
    },
    {
      id: "205-match-5",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
      ],
    },
    {
      id: "205-match-6",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
      ],
    },
    {
      id: "205-match-7",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
      ],
    },
    {
      id: "205-match-8",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
      ],
    },
    {
      id: "205-match-9",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
    {
      id: "205-match-10",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
    {
      id: "205-match-11",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
      ],
    },
    {
      id: "205-match-12",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
      ],
    },
    {
      id: "205-match-13",
      subtopicId: "205-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
      ],
    },
    {
      id: "205-match-14",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Strong collocations pair common verbs with nouns.",
          right: "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        },
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Weak tea pairs naturally in English collocations.",
          right: "Weak tea İngilizcede doğal bir eşdizimdir.",
        },
      ],
    },
    {
      id: "205-match-15",
      subtopicId: "205-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She has a strong grasp of idioms.",
          right: "Deyimlere güçlü bir hâkimiyeti var.",
        },
        {
          left: "Weak collocations still communicate but feel off.",
          right: "Zayıf eşdizimler anlaşılır ama yapay durur.",
        },
        {
          left: "Avoid weak verb–noun pairs in formal drafts.",
          right: "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        },
        {
          left: "Strong collocations sound native immediately.",
          right: "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "205-cw-1",
      subtopicId: "205-1",
      type: "crossword",
      rows: 3,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Strong _____ sound native immediately. ("Güçlü eşdizimler hemen ana dil gibi duyulur.")',
          answer: "COLLOCATIONS",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ collocations pair common verbs with nouns. ("Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.")',
          answer: "STRONG",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ tea pairs naturally in English collocations. ("Weak tea İngilizcede doğal bir eşdizimdir.")',
          answer: "WEAK",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "205-listen-1",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Avoid weak verb–noun pairs in formal drafts.",
      answer: "Avoid weak verb–noun pairs in formal drafts.",
      acceptedAnswers: [
        "Avoid weak verb–noun pairs in formal drafts.",
        "Avoid weak verb–noun pairs in formal drafts",
      ],
      explanation:
        'Duyulan cümle: **Avoid weak verb–noun pairs in formal drafts.** ("Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.")',
    },
    {
      id: "205-listen-2",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She has a strong grasp of idioms.",
      answer: "She has a strong grasp of idioms.",
      acceptedAnswers: [
        "She has a strong grasp of idioms.",
        "She has a strong grasp of idioms",
      ],
      explanation:
        'Duyulan cümle: **She has a strong grasp of idioms.** ("Deyimlere güçlü bir hâkimiyeti var.")',
    },
    {
      id: "205-listen-3",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Weak tea pairs naturally in English collocations.",
      answer: "Weak tea pairs naturally in English collocations.",
      acceptedAnswers: [
        "Weak tea pairs naturally in English collocations.",
        "Weak tea pairs naturally in English collocations",
      ],
      explanation:
        'Duyulan cümle: **Weak tea pairs naturally in English collocations.** ("Weak tea İngilizcede doğal bir eşdizimdir.")',
    },
    {
      id: "205-listen-4",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Strong collocations pair common verbs with nouns.",
      answer: "Strong collocations pair common verbs with nouns.",
      acceptedAnswers: [
        "Strong collocations pair common verbs with nouns.",
        "Strong collocations pair common verbs with nouns",
      ],
      explanation:
        'Duyulan cümle: **Strong collocations pair common verbs with nouns.** ("Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.")',
    },
  ],
  test: [
    {
      id: "test-205-mc-1",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"Weak collocations still communicate but feel off." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.",
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Zayıf eşdizimler anlaşılır ama yapay durur.",
        "Deyimlere güçlü bir hâkimiyeti var.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Zayıf eşdizimler anlaşılır ama yapay durur.**",
      speakText: "Weak collocations still communicate but feel off.",
    },
    {
      id: "test-205-mc-2",
      subtopicId: "205-1",
      type: "multiple_choice",
      prompt:
        '"She has a strong grasp of idioms." ifadesinin Türkçesi hangisidir?',
      options: [
        "Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.",
        "Güçlü eşdizimler hemen ana dil gibi duyulur.",
        "Weak tea İngilizcede doğal bir eşdizimdir.",
        "Deyimlere güçlü bir hâkimiyeti var.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Deyimlere güçlü bir hâkimiyeti var.**",
      speakText: "She has a strong grasp of idioms.",
    },
    {
      id: "test-205-fb-1",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Strong _____ sound native immediately.** ("Güçlü eşdizimler hemen ana dil gibi duyulur.")',
      answer: "collocations",
      acceptedAnswers: ["collocations"],
      explanation:
        "Doğru cevap **collocations**: Strong collocations sound native immediately. (Collocations)",
      speakText: "Strong collocations sound native immediately.",
    },
    {
      id: "test-205-fb-2",
      subtopicId: "205-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Avoid _____ verb–noun pairs in formal drafts.** ("Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.")',
      answer: "weak",
      acceptedAnswers: ["weak"],
      explanation:
        "Doğru cevap **weak**: Avoid weak verb–noun pairs in formal drafts. (Weak)",
      speakText: "Avoid weak verb–noun pairs in formal drafts.",
    },
    {
      id: "test-205-tf-1",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Avoid weak verb–noun pairs in formal drafts." cümlesi ("Resmî taslaklarda zayıf fiil–isim çiftlerinden kaçın.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Avoid weak verb–noun pairs in formal drafts.** (Weak)",
      speakText: "Avoid weak verb–noun pairs in formal drafts.",
    },
    {
      id: "test-205-tf-2",
      subtopicId: "205-1",
      type: "true_false",
      prompt:
        '"Strong collocations pair common verbs with nouns." cümlesi ("Güçlü eşdizimler yaygın fiilleri isimlerle eşleştirir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Strong collocations pair common verbs with nouns.** (Strong)",
      speakText: "Strong collocations pair common verbs with nouns.",
    },
    {
      id: "test-205-listen-1",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Strong collocations sound native immediately.",
      answer: "Strong collocations sound native immediately.",
      acceptedAnswers: [
        "Strong collocations sound native immediately.",
        "Strong collocations sound native immediately",
      ],
      explanation:
        'Duyulan cümle: **Strong collocations sound native immediately.** ("Güçlü eşdizimler hemen ana dil gibi duyulur.")',
    },
    {
      id: "test-205-listen-2",
      subtopicId: "205-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Weak collocations still communicate but feel off.",
      answer: "Weak collocations still communicate but feel off.",
      acceptedAnswers: [
        "Weak collocations still communicate but feel off.",
        "Weak collocations still communicate but feel off",
      ],
      explanation:
        'Duyulan cümle: **Weak collocations still communicate but feel off.** ("Zayıf eşdizimler anlaşılır ama yapay durur.")',
    },
  ],
};
