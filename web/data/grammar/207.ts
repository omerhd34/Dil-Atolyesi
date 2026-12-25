import type { TopicContent } from "@/data/grammar/types";

export const topicContent207: TopicContent = {
  topicId: "207",
  level: "C2",
  title: "İleri Noktalama ve Üslup",
  titleEng: "Advanced Punctuation and Style",
  titleEx: "Punctuation, Style, Typography",
  intro:
    "Kurallar noktalamanın nerede zorunlu olduğunu, üslup ise nerede seçim olduğunu söyler. Kısa cümleler ve noktalar gerilim yaratır, noktalı virgül düşünceleri dengeler, uzun çizgi okuru şaşırtır. **\\Let's eat, Grandma\\** ile **\\Let's eat Grandma\\** arasındaki tek virgül ise her şeyi değiştirir. İtalik, tırnak ve büyük harf gibi tipografik seçimler de tonu etkiler; önemli olan metin boyunca tutarlı kalmaktır.",
  testIntro:
    "Bu test, **İleri Noktalama ve Üslup** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "207-1",
        title: "İleri Noktalama ve Üslup",
        titleEn: "Advanced Punctuation and Style",
        paragraphs: [
          "**İleri Noktalama ve Üslup** **\\Punctuation\\**, **\\Style\\**, **\\Typography\\** anlamı netleştiren işaretlerle cümle ritmini kurar.",
          "**\\Semicolon\\** yakın cümleleri bağlar. **\\Colon\\** liste ve açıklama açar. **\\Dash\\** ara düşünce ekler.",
          "**\\Parentheses\\** yan bilgi verir. **\\Typography\\** ve **\\Style\\** yazı tipi ile birlikte okunabilirliği etkiler.",
          "Aynı paragrafı üç kez düzenle: biri **\\Punctuation\\**, biri **\\colon\\**, biri **\\dash\\** ile.",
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
            en: "\\Punctuation\\ guides the reader's breathing.",
            tr: "Noktalama okuyucunun nefesini yönetir.",
            note: "Punctuation",
          },
          {
            en: "Wrong \\punctuation\\ can change legal meaning.",
            tr: "Yanlış noktalama hukuki anlamı değiştirebilir.",
            note: "Punctuation",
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
            en: "\\Typography\\ affects how formal a page feels.",
            tr: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
            note: "Typography",
          },
          {
            en: "Consistent \\typography\\ improves readability.",
            tr: "Tutarlı tipografi okunabilirliği artırır.",
            note: "Typography",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "207-mc-1",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Style is choice, not accident." ifadesinin Türkçesi hangisidir?',
      options: [
        "Noktalama okuyucunun nefesini yönetir.",
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        "Üslubu tür ve kitleye uydur.",
        "Üslup kaza değil seçimdir.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üslup kaza değil seçimdir.**",
      speakText: "Style is choice, not accident.",
    },
    {
      id: "207-mc-2",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Consistent typography improves readability." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tutarlı tipografi okunabilirliği artırır.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslubu tür ve kitleye uydur.",
        "Noktalama okuyucunun nefesini yönetir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Tutarlı tipografi okunabilirliği artırır.**",
      speakText: "Consistent typography improves readability.",
    },
    {
      id: "207-mc-3",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Match style to genre and audience." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        "Üslup kaza değil seçimdir.",
        "Üslubu tür ve kitleye uydur.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Üslubu tür ve kitleye uydur.**",
      speakText: "Match style to genre and audience.",
    },
    {
      id: "207-mc-4",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Wrong punctuation can change legal meaning." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Üslup kaza değil seçimdir.",
        "Tutarlı tipografi okunabilirliği artırır.",
        "Noktalama okuyucunun nefesini yönetir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Yanlış noktalama hukuki anlamı değiştirebilir.**",
      speakText: "Wrong punctuation can change legal meaning.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "207-fb-1",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ guides the reader\'s breathing.** ("Noktalama okuyucunun nefesini yönetir.")',
      answer: "Punctuation",
      acceptedAnswers: ["Punctuation"],
      explanation:
        "Doğru cevap **Punctuation**: Punctuation guides the reader's breathing. (Punctuation)",
      speakText: "Punctuation guides the reader's breathing.",
    },
    {
      id: "207-fb-2",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ affects how formal a page feels.** ("Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.")',
      answer: "Typography",
      acceptedAnswers: ["Typography"],
      explanation:
        "Doğru cevap **Typography**: Typography affects how formal a page feels. (Typography)",
      speakText: "Typography affects how formal a page feels.",
    },
    {
      id: "207-fb-3",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Wrong _____ can change legal meaning.** ("Yanlış noktalama hukuki anlamı değiştirebilir.")',
      answer: "punctuation",
      acceptedAnswers: ["punctuation"],
      explanation:
        "Doğru cevap **punctuation**: Wrong punctuation can change legal meaning. (Punctuation)",
      speakText: "Wrong punctuation can change legal meaning.",
    },
    {
      id: "207-fb-4",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is choice, not accident.** ("Üslup kaza değil seçimdir.")',
      answer: "Style",
      acceptedAnswers: ["Style"],
      explanation:
        "Doğru cevap **Style**: Style is choice, not accident. (Style)",
      speakText: "Style is choice, not accident.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "207-tf-1",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Punctuation guides the reader\'s breathing." cümlesi ("Noktalama okuyucunun nefesini yönetir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Punctuation guides the reader's breathing.** (Punctuation)",
      speakText: "Punctuation guides the reader's breathing.",
    },
    {
      id: "207-tf-2",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Typography affects how formal a page feels." cümlesi ("Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Typography affects how formal a page feels.** (Typography)",
      speakText: "Typography affects how formal a page feels.",
    },
    {
      id: "207-tf-3",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Wrong punctuation can change legal meaning." cümlesi ("Yanlış noktalama hukuki anlamı değiştirebilir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Wrong punctuation can change legal meaning.** (Punctuation)",
      speakText: "Wrong punctuation can change legal meaning.",
    },
    {
      id: "207-tf-4",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Style is choice, not accident." cümlesi ("Üslup kaza değil seçimdir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Style is choice, not accident.** (Style)",
      speakText: "Style is choice, not accident.",
    },
  ],
  exercisesMatching: [
    {
      id: "207-match-1",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "207-match-2",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
    {
      id: "207-match-3",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
      ],
    },
    {
      id: "207-match-4",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
      ],
    },
    {
      id: "207-match-5",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "207-match-6",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
    {
      id: "207-match-7",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
      ],
    },
    {
      id: "207-match-8",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
      ],
    },
    {
      id: "207-match-9",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
      ],
    },
    {
      id: "207-match-10",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
      ],
    },
    {
      id: "207-match-11",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
    {
      id: "207-match-12",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
    {
      id: "207-match-13",
      subtopicId: "207-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
        {
          left: "Punctuation guides the reader's breathing.",
          right: "Noktalama okuyucunun nefesini yönetir.",
        },
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Match style to genre and audience.",
          right: "Üslubu tür ve kitleye uydur.",
        },
      ],
    },
    {
      id: "207-match-14",
      subtopicId: "207-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Consistent typography improves readability.",
          right: "Tutarlı tipografi okunabilirliği artırır.",
        },
        {
          left: "Style is choice, not accident.",
          right: "Üslup kaza değil seçimdir.",
        },
        {
          left: "Typography affects how formal a page feels.",
          right: "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        },
        {
          left: "Wrong punctuation can change legal meaning.",
          right: "Yanlış noktalama hukuki anlamı değiştirebilir.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "207-cw-1",
      subtopicId: "207-1",
      type: "crossword",
      rows: 3,
      cols: 11,
      clues: [
        {
          number: 1,
          direction: "across",
          text: '_____ is choice, not accident. ("Üslup kaza değil seçimdir.")',
          answer: "STYLE",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: '_____ guides the reader\'s breathing. ("Noktalama okuyucunun nefesini yönetir.")',
          answer: "PUNCTUATION",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: '_____ affects how formal a page feels. ("Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.")',
          answer: "TYPOGRAPHY",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "207-listen-1",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Wrong punctuation can change legal meaning.",
      answer: "Wrong punctuation can change legal meaning.",
      acceptedAnswers: [
        "Wrong punctuation can change legal meaning.",
        "Wrong punctuation can change legal meaning",
      ],
      explanation:
        'Duyulan cümle: **Wrong punctuation can change legal meaning.** ("Yanlış noktalama hukuki anlamı değiştirebilir.")',
    },
    {
      id: "207-listen-2",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Typography affects how formal a page feels.",
      answer: "Typography affects how formal a page feels.",
      acceptedAnswers: [
        "Typography affects how formal a page feels.",
        "Typography affects how formal a page feels",
      ],
      explanation:
        'Duyulan cümle: **Typography affects how formal a page feels.** ("Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.")',
    },
    {
      id: "207-listen-3",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Consistent typography improves readability.",
      answer: "Consistent typography improves readability.",
      acceptedAnswers: [
        "Consistent typography improves readability.",
        "Consistent typography improves readability",
      ],
      explanation:
        'Duyulan cümle: **Consistent typography improves readability.** ("Tutarlı tipografi okunabilirliği artırır.")',
    },
    {
      id: "207-listen-4",
      subtopicId: "207-1",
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
  ],
  test: [
    {
      id: "test-207-mc-1",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Typography affects how formal a page feels." ifadesinin Türkçesi hangisidir?',
      options: [
        "Üslup kaza değil seçimdir.",
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        "Yanlış noktalama hukuki anlamı değiştirebilir.",
        "Noktalama okuyucunun nefesini yönetir.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.**",
      speakText: "Typography affects how formal a page feels.",
    },
    {
      id: "test-207-mc-2",
      subtopicId: "207-1",
      type: "multiple_choice",
      prompt:
        '"Punctuation guides the reader\'s breathing." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tipografi sayfanın ne kadar resmî hissettirdiğini etkiler.",
        "Üslubu tür ve kitleye uydur.",
        "Noktalama okuyucunun nefesini yönetir.",
        "Üslup kaza değil seçimdir.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Noktalama okuyucunun nefesini yönetir.**",
      speakText: "Punctuation guides the reader's breathing.",
    },
    {
      id: "test-207-fb-1",
      subtopicId: "207-1",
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
      id: "test-207-fb-2",
      subtopicId: "207-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Consistent _____ improves readability.** ("Tutarlı tipografi okunabilirliği artırır.")',
      answer: "typography",
      acceptedAnswers: ["typography"],
      explanation:
        "Doğru cevap **typography**: Consistent typography improves readability. (Typography)",
      speakText: "Consistent typography improves readability.",
    },
    {
      id: "test-207-tf-1",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Consistent typography improves readability." cümlesi ("Tutarlı tipografi okunabilirliği artırır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Consistent typography improves readability.** (Typography)",
      speakText: "Consistent typography improves readability.",
    },
    {
      id: "test-207-tf-2",
      subtopicId: "207-1",
      type: "true_false",
      prompt:
        '"Match style to genre and audience." cümlesi ("Üslubu tür ve kitleye uydur.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Match style to genre and audience.** (Style)",
      speakText: "Match style to genre and audience.",
    },
    {
      id: "test-207-listen-1",
      subtopicId: "207-1",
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
      id: "test-207-listen-2",
      subtopicId: "207-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Punctuation guides the reader's breathing.",
      answer: "Punctuation guides the reader's breathing.",
      acceptedAnswers: [
        "Punctuation guides the reader's breathing.",
        "Punctuation guides the reader's breathing",
      ],
      explanation:
        'Duyulan cümle: **Punctuation guides the reader\'s breathing.** ("Noktalama okuyucunun nefesini yönetir.")',
    },
  ],
};
