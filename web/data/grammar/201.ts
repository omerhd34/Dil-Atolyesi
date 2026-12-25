import type { TopicContent } from "@/data/grammar/types";

export const topicContent201: TopicContent = {
  topicId: "201",
  level: "C2",
  title: "İleri Dil Düzeyi ve Üslup",
  titleEng: "Advanced Register and Style",
  titleEx: "Register, Style, Formal, Informal",
  intro:
    "Aynı düşünce, kime söylendiğine göre bambaşka bir kılığa girer. **\\Gimme a sec\\**, **\\Just a moment, please\\** ve **\\We would appreciate your patience\\** üçü de beklemeyi ister, ama her biri başka bir ortama aittir. Resmî dil Latin kökenli kelimeleri, tam biçimleri ve edilgeni; gündelik dil kısaltmaları ve phrasal verb'leri sever. Asıl beceri, seçilen düzeyi metin boyunca tutarlı sürdürmektir.",
  testIntro:
    "Bu test, **İleri Dil Düzeyi ve Üslup** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "201-1",
        title: "İleri Dil Düzeyi ve Üslup",
        titleEn: "Advanced Register and Style",
        paragraphs: [
          "**İleri Dil Düzeyi ve Üslup** **\\Register\\**, **\\Style\\**, **\\Formal\\**, **\\Informal\\** sözcüğün bağlamdaki gerçek işlevini inceler; sözlük anlamı yetmez.",
          "**\\Pragmatics\\** ve **\\Context\\** konuşmacı niyetini belirler. **\\Speaker Meaning\\** bazen kelime kelime çeviriden farklıdır.",
          "**\\Implicature\\**, **\\Presupposition\\**, **\\Grice\\** ima teorisiyle ilişkilidir. **\\Register\\**, **\\Irony\\**, **\\Collocations\\** üslup seçimini etkiler.",
          "Kısa diyalog yaz: bir cümlede **\\Register\\**, birinde **\\Informal\\** farkını hissettir.",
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
            en: "Choose \\register\\ that matches your audience.",
            tr: "Kitlenle uyumlu register seç.",
            note: "Register",
          },
          {
            en: "Legal \\register\\ avoids casual idioms.",
            tr: "Hukuk register'ı gündelik deyimlerden kaçınır.",
            note: "Register",
          },
          {
            en: "\\Style\\ is choice, not accident.",
            tr: "Üslup kaza değil seçimdir.",
            note: "Style",
          },
          {
            en: "Match \\style\\ to genre and audience.",
            tr: "Üslubu tür ve kitleye uydur.",
            note: "Style",
          },
          {
            en: "\\Formal\\ emails avoid contractions.",
            tr: "Resmî e-postalar kısaltmalardan kaçınır.",
            note: "Formal",
          },
          {
            en: "\\Formal\\ style uses complete clauses.",
            tr: "Resmî üslup tam cümlecikler kullanır.",
            note: "Formal",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "201-mc-1",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hukuk register'ı gündelik deyimlerden kaçınır.",
        "Resmî üslup tam cümlecikler kullanır.",
        "Resmî e-postalar kısaltmalardan kaçınır.",
        "Üslup kaza değil seçimdir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üslup kaza değil seçimdir.**",
      speakText: "Style is choice, not accident.",
    },
    {
      id: "201-mc-2",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        '"Legal register avoids casual idioms." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kitlenle uyumlu register seç.",
        "Hukuk register'ı gündelik deyimlerden kaçınır.",
        "Üslubu tür ve kitleye uydur.",
        "Resmî üslup tam cümlecikler kullanır.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Hukuk register'ı gündelik deyimlerden kaçınır.**",
      speakText: "Legal register avoids casual idioms.",
    },
    {
      id: "201-mc-3",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi hangisidir?',
      options: [
        "Resmî e-postalar kısaltmalardan kaçınır.",
        "Üslubu tür ve kitleye uydur.",
        "Hukuk register'ı gündelik deyimlerden kaçınır.",
        "Kitlenle uyumlu register seç.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Üslubu tür ve kitleye uydur.**",
      speakText: "Match style to genre and audience.",
    },
    {
      id: "201-mc-4",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        '"Formal emails avoid contractions." ifadesinin Türkçesi hangisidir?',
      options: [
        "Resmî üslup tam cümlecikler kullanır.",
        "Hukuk register'ı gündelik deyimlerden kaçınır.",
        "Resmî e-postalar kısaltmalardan kaçınır.",
        "Üslubu tür ve kitleye uydur.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Resmî e-postalar kısaltmalardan kaçınır.**",
      speakText: "Formal emails avoid contractions.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "201-fb-1",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is choice, not accident.** ("Üslup kaza değil seçimdir.")',
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation:
        "Doğru cevap **Style**: Style is choice, not accident. (Style)",
      speakText: "Style is choice, not accident.",
    },
    {
      id: "201-fb-2",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Choose _____ that matches your audience.** ("Kitlenle uyumlu register seç.")',
      answer: "register",
      acceptedAnswers: ["register"],
      explanation:
        "Doğru cevap **register**: Choose register that matches your audience. (Register)",
      speakText: "Choose register that matches your audience.",
    },
    {
      id: "201-fb-3",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Legal _____ avoids casual idioms.** ("Hukuk register\'ı gündelik deyimlerden kaçınır.")',
      answer: "register",
      acceptedAnswers: ["register"],
      explanation:
        "Doğru cevap **register**: Legal register avoids casual idioms. (Register)",
      speakText: "Legal register avoids casual idioms.",
    },
    {
      id: "201-fb-4",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ emails avoid contractions.** ("Resmî e-postalar kısaltmalardan kaçınır.")',
      answer: "Formal",
      acceptedAnswers: ["Formal"],
      explanation:
        "Doğru cevap **Formal**: Formal emails avoid contractions. (Formal)",
      speakText: "Formal emails avoid contractions.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "201-tf-1",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"Formal style uses complete clauses." cümlesi ("Resmî üslup tam cümlecikler kullanır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Formal style uses complete clauses.** (Formal)",
      speakText: "Formal style uses complete clauses.",
    },
    {
      id: "201-tf-2",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." cümlesi ("Üslup kaza değil seçimdir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Style is choice, not accident.** (Style)",
      speakText: "Style is choice, not accident.",
    },
    {
      id: "201-tf-3",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." cümlesi ("Üslubu tür ve kitleye uydur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Match style to genre and audience.** (Style)",
      speakText: "Match style to genre and audience.",
    },
    {
      id: "201-tf-4",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"Legal register avoids casual idioms." cümlesi ("Hukuk register\'ı gündelik deyimlerden kaçınır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Legal register avoids casual idioms.** (Register)",
      speakText: "Legal register avoids casual idioms.",
    },
  ],
  exercisesMatching: [
    {
      id: "201-match-1",
      subtopicId: "201-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
      ],
    },
    {
      id: "201-match-2",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "201-match-3",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
      ],
    },
    {
      id: "201-match-4",
      subtopicId: "201-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
      ],
    },
    {
      id: "201-match-5",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
      ],
    },
    {
      id: "201-match-6",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
      ],
    },
    {
      id: "201-match-7",
      subtopicId: "201-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "201-match-8",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
      ],
    },
    {
      id: "201-match-9",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
      ],
    },
    {
      id: "201-match-10",
      subtopicId: "201-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
      ],
    },
    {
      id: "201-match-11",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
      ],
    },
    {
      id: "201-match-12",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
      ],
    },
    {
      id: "201-match-13",
      subtopicId: "201-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Legal register avoids casual idioms.",
          right: "Hukuk register'ı gündelik deyimlerden kaçınır.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
      ],
    },
    {
      id: "201-match-14",
      subtopicId: "201-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Formal emails avoid contractions.",
          right: "Resmî e-postalar kısaltmalardan kaçınır.",
        },
        {
          left: "Formal style uses complete clauses.",
          right: "Resmî üslup tam cümlecikler kullanır.",
        },
        {
          left: "Choose register that matches your audience.",
          right: "Kitlenle uyumlu register seç.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "201-cw-1",
      subtopicId: "201-1",
      type: "crossword",
      rows: 3,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Choose _____ that matches your audience. ("Kitlenle uyumlu register seç.")',
          answer: "REGISTER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ is choice, not accident. ("Üslup kaza değil seçimdir.")',
          answer: "STYLE",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ emails avoid contractions. ("Resmî e-postalar kısaltmalardan kaçınır.")',
          answer: "FORMAL",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "201-listen-1",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Formal style uses complete clauses.",
      answer: "Formal style uses complete clauses.",
      acceptedAnswers: [
        "Formal style uses complete clauses.",
        "Formal style uses complete clauses",
      ],
      explanation:
        'Duyulan cümle: **Formal style uses complete clauses.** ("Resmî üslup tam cümlecikler kullanır.")',
    },
    {
      id: "201-listen-2",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Match style to genre and audience.",
      answer: "Match style to genre and audience.",
      acceptedAnswers: [
        "Match style to genre and audience.",
        "Match style to genre and audience",
      ],
      explanation:
        'Duyulan cümle: **Match style to genre and audience.** ("Üslubu tür ve kitleye uydur.")',
    },
    {
      id: "201-listen-3",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Style is choice, not accident.",
      answer: "Style is choice, not accident.",
      acceptedAnswers: [
        "Style is choice, not accident.",
        "Style is choice not accident.",
        "Style is choice, not accident",
      ],
      explanation:
        'Duyulan cümle: **Style is choice, not accident.** ("Üslup kaza değil seçimdir.")',
    },
    {
      id: "201-listen-4",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Legal register avoids casual idioms.",
      answer: "Legal register avoids casual idioms.",
      acceptedAnswers: [
        "Legal register avoids casual idioms.",
        "Legal register avoids casual idioms",
      ],
      explanation:
        'Duyulan cümle: **Legal register avoids casual idioms.** ("Hukuk register\'ı gündelik deyimlerden kaçınır.")',
    },
  ],
  test: [
    {
      id: "test-201-mc-1",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        '"Choose register that matches your audience." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Resmî üslup tam cümlecikler kullanır.",
        "Kitlenle uyumlu register seç.",
        "Üslubu tür ve kitleye uydur.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Kitlenle uyumlu register seç.**",
      speakText: "Choose register that matches your audience.",
    },
    {
      id: "test-201-mc-2",
      subtopicId: "201-1",
      type: "multiple_choice",
      prompt:
        '"Formal style uses complete clauses." ifadesinin Türkçesi hangisidir?',
      options: [
        "Resmî e-postalar kısaltmalardan kaçınır.",
        "Kitlenle uyumlu register seç.",
        "Üslup kaza değil seçimdir.",
        "Resmî üslup tam cümlecikler kullanır.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Resmî üslup tam cümlecikler kullanır.**",
      speakText: "Formal style uses complete clauses.",
    },
    {
      id: "test-201-fb-1",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Match _____ to genre and audience.** ("Üslubu tür ve kitleye uydur.")',
      answer: "style",
      acceptedAnswers: ["style"],
      explanation:
        "Doğru cevap **style**: Match style to genre and audience. (Style)",
      speakText: "Match style to genre and audience.",
    },
    {
      id: "test-201-fb-2",
      subtopicId: "201-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ style uses complete clauses.** ("Resmî üslup tam cümlecikler kullanır.")',
      answer: "Formal",
      acceptedAnswers: ["Formal"],
      explanation:
        "Doğru cevap **Formal**: Formal style uses complete clauses. (Formal)",
      speakText: "Formal style uses complete clauses.",
    },
    {
      id: "test-201-tf-1",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"Formal emails avoid contractions." cümlesi ("Resmî e-postalar kısaltmalardan kaçınır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Formal emails avoid contractions.** (Formal)",
      speakText: "Formal emails avoid contractions.",
    },
    {
      id: "test-201-tf-2",
      subtopicId: "201-1",
      type: "true_false",
      prompt:
        '"Choose register that matches your audience." cümlesi ("Kitlenle uyumlu register seç.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Choose register that matches your audience.** (Register)",
      speakText: "Choose register that matches your audience.",
    },
    {
      id: "test-201-listen-1",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Choose register that matches your audience.",
      answer: "Choose register that matches your audience.",
      acceptedAnswers: [
        "Choose register that matches your audience.",
        "Choose register that matches your audience",
      ],
      explanation:
        'Duyulan cümle: **Choose register that matches your audience.** ("Kitlenle uyumlu register seç.")',
    },
    {
      id: "test-201-listen-2",
      subtopicId: "201-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Formal emails avoid contractions.",
      answer: "Formal emails avoid contractions.",
      acceptedAnswers: [
        "Formal emails avoid contractions.",
        "Formal emails avoid contractions",
      ],
      explanation:
        'Duyulan cümle: **Formal emails avoid contractions.** ("Resmî e-postalar kısaltmalardan kaçınır.")',
    },
  ],
};
