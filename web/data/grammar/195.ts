import type { TopicContent } from "@/data/grammar/types";

export const topicContent195: TopicContent = {
  topicId: "195",
  level: "C2",
  title: "Karmaşık Sözdizimsel Yapılar",
  titleEng: "Complex Syntactic Structures",
  titleEx: "Syntax, Density, Embedded Structure",
  intro:
    "Karmaşık sözdizimi, çok sayıda bilgiyi tek ve düzenli bir cümlede toplar. Uzun isim öbekleri, gömülü cümlecikler ve ara sözler üst üste gelebilir: **\\The claim that the policy, which few had read, was flawed proved true.\\** Omurga aslında kısadır: **\\The claim proved true.\\** Okurken bu omurgayı bulmak, yazarken de özne ile fiili çok uzaklaştırmamak gerekir.",
  testIntro:
    "Bu test, **Karmaşık Sözdizimsel Yapılar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "195-1",
        title: "Karmaşık Sözdizimsel Yapılar",
        titleEn: "Complex Syntactic Structures",
        paragraphs: [
          "**Karmaşık Sözdizimsel Yapılar** **\\Syntax\\**, **\\Density\\**, **\\Embedded Structure\\** cümle içine birden fazla yan bilgi katmanı ekler.",
          "**\\Embedded\\** / **\\Nested Clauses\\** okuma yükünü artırır. **\\Sentence Structure\\** ve **\\Complexity\\** denge ister.",
          "**\\Syntax\\** ve **\\Density\\** metnin hedef kitlesine göre ayarlanır.",
          "Basit cümleyi iki kez genişlet: her seferinde bir **\\Syntax\\** katman ekle.",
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
            en: "English \\syntax\\ favours subject before verb in statements.",
            tr: "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
            note: "Syntax",
          },
          {
            en: "\\Syntax\\ errors often come from literal translation.",
            tr: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
            note: "Syntax",
          },
          {
            en: "Lexical \\density\\ rises when verbs become nouns.",
            tr: "Fiiller isimleşince sözcük yoğunluğu artar.",
            note: "Density",
          },
          {
            en: "Edit for \\density\\: keep one idea per sentence.",
            tr: "Yoğunluk için düzenle: cümle başına tek fikir.",
            note: "Density",
          },
          {
            en: "\\Embedded structure\\ increases reading time.",
            tr: "Gömülü yapı okuma süresini artırır.",
            note: "Embedded Structure",
          },
          {
            en: "Map \\embedded structure\\ on paper before writing.",
            tr: "Yazmadan önce gömülü yapıyı kağıda çiz.",
            note: "Embedded Structure",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "195-mc-1",
      subtopicId: "195-1",
      type: "multiple_choice",
      prompt:
        '"Lexical density rises when verbs become nouns." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiiller isimleşince sözcük yoğunluğu artar.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Yoğunluk için düzenle: cümle başına tek fikir.",
        "Gömülü yapı okuma süresini artırır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Fiiller isimleşince sözcük yoğunluğu artar.**",
      speakText: "Lexical density rises when verbs become nouns.",
    },
    {
      id: "195-mc-2",
      subtopicId: "195-1",
      type: "multiple_choice",
      prompt:
        '"Syntax errors often come from literal translation." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiiller isimleşince sözcük yoğunluğu artar.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Gömülü yapı okuma süresini artırır.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.**",
      speakText: "Syntax errors often come from literal translation.",
    },
    {
      id: "195-mc-3",
      subtopicId: "195-1",
      type: "multiple_choice",
      prompt:
        '"Map embedded structure on paper before writing." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gömülü yapı okuma süresini artırır.",
        "Yazmadan önce gömülü yapıyı kağıda çiz.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yazmadan önce gömülü yapıyı kağıda çiz.**",
      speakText: "Map embedded structure on paper before writing.",
    },
    {
      id: "195-mc-4",
      subtopicId: "195-1",
      type: "multiple_choice",
      prompt:
        '"Embedded structure increases reading time." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gömülü yapı okuma süresini artırır.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Fiiller isimleşince sözcük yoğunluğu artar.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Gömülü yapı okuma süresini artırır.**",
      speakText: "Embedded structure increases reading time.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "195-fb-1",
      subtopicId: "195-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Map _____ on paper before writing.** ("Yazmadan önce gömülü yapıyı kağıda çiz.")',
      answer: "embedded structure",
      acceptedAnswers: ["embedded structure"],
      explanation:
        "Doğru cevap **embedded structure**: Map embedded structure on paper before writing. (Embedded Structure)",
      speakText: "Map embedded structure on paper before writing.",
    },
    {
      id: "195-fb-2",
      subtopicId: "195-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Lexical _____ rises when verbs become nouns.** ("Fiiller isimleşince sözcük yoğunluğu artar.")',
      answer: "density",
      acceptedAnswers: ["density"],
      explanation:
        "Doğru cevap **density**: Lexical density rises when verbs become nouns. (Density)",
      speakText: "Lexical density rises when verbs become nouns.",
    },
    {
      id: "195-fb-3",
      subtopicId: "195-1",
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
      id: "195-fb-4",
      subtopicId: "195-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Edit for _____: keep one idea per sentence.** ("Yoğunluk için düzenle: cümle başına tek fikir.")',
      answer: "density",
      acceptedAnswers: ["density"],
      explanation:
        "Doğru cevap **density**: Edit for density: keep one idea per sentence. (Density)",
      speakText: "Edit for density: keep one idea per sentence.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "195-tf-1",
      subtopicId: "195-1",
      type: "true_false",
      prompt:
        '"Lexical density rises when verbs become nouns." cümlesi ("Fiiller isimleşince sözcük yoğunluğu artar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Lexical density rises when verbs become nouns.** (Density)",
      speakText: "Lexical density rises when verbs become nouns.",
    },
    {
      id: "195-tf-2",
      subtopicId: "195-1",
      type: "true_false",
      prompt:
        '"Map embedded structure on paper before writing." cümlesi ("Yazmadan önce gömülü yapıyı kağıda çiz.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Map embedded structure on paper before writing.** (Embedded Structure)",
      speakText: "Map embedded structure on paper before writing.",
    },
    {
      id: "195-tf-3",
      subtopicId: "195-1",
      type: "true_false",
      prompt:
        '"English syntax favours subject before verb in statements." cümlesi ("İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **English syntax favours subject before verb in statements.** (Syntax)",
      speakText: "English syntax favours subject before verb in statements.",
    },
    {
      id: "195-tf-4",
      subtopicId: "195-1",
      type: "true_false",
      prompt:
        '"Embedded structure increases reading time." cümlesi ("Gömülü yapı okuma süresini artırır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Embedded structure increases reading time.** (Embedded Structure)",
      speakText: "Embedded structure increases reading time.",
    },
  ],
  exercisesMatching: [
    {
      id: "195-match-1",
      subtopicId: "195-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
      ],
    },
    {
      id: "195-match-2",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "195-match-3",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
    {
      id: "195-match-4",
      subtopicId: "195-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "195-match-5",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
    {
      id: "195-match-6",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
      ],
    },
    {
      id: "195-match-7",
      subtopicId: "195-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "195-match-8",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
      ],
    },
    {
      id: "195-match-9",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
      ],
    },
    {
      id: "195-match-10",
      subtopicId: "195-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "195-match-11",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
      ],
    },
    {
      id: "195-match-12",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
      ],
    },
    {
      id: "195-match-13",
      subtopicId: "195-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
      ],
    },
    {
      id: "195-match-14",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "English syntax favours subject before verb in statements.",
          right:
            "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Edit for density: keep one idea per sentence.",
          right: "Yoğunluk için düzenle: cümle başına tek fikir.",
        },
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
      ],
    },
    {
      id: "195-match-15",
      subtopicId: "195-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Lexical density rises when verbs become nouns.",
          right: "Fiiller isimleşince sözcük yoğunluğu artar.",
        },
        {
          left: "Syntax errors often come from literal translation.",
          right: "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        },
        {
          left: "Map embedded structure on paper before writing.",
          right: "Yazmadan önce gömülü yapıyı kağıda çiz.",
        },
        {
          left: "Embedded structure increases reading time.",
          right: "Gömülü yapı okuma süresini artırır.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "195-listen-1",
      subtopicId: "195-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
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
      id: "195-listen-2",
      subtopicId: "195-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Embedded structure increases reading time.",
      answer: "Embedded structure increases reading time.",
      acceptedAnswers: [
        "Embedded structure increases reading time.",
        "Embedded structure increases reading time",
      ],
      explanation:
        'Duyulan cümle: **Embedded structure increases reading time.** ("Gömülü yapı okuma süresini artırır.")',
    },
    {
      id: "195-listen-3",
      subtopicId: "195-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Map embedded structure on paper before writing.",
      answer: "Map embedded structure on paper before writing.",
      acceptedAnswers: [
        "Map embedded structure on paper before writing.",
        "Map embedded structure on paper before writing",
      ],
      explanation:
        'Duyulan cümle: **Map embedded structure on paper before writing.** ("Yazmadan önce gömülü yapıyı kağıda çiz.")',
    },
    {
      id: "195-listen-4",
      subtopicId: "195-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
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
      id: "test-195-mc-1",
      subtopicId: "195-1",
      type: "multiple_choice",
      prompt:
        '"Edit for density: keep one idea per sentence." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fiiller isimleşince sözcük yoğunluğu artar.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
        "Gömülü yapı okuma süresini artırır.",
        "Yoğunluk için düzenle: cümle başına tek fikir.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Yoğunluk için düzenle: cümle başına tek fikir.**",
      speakText: "Edit for density: keep one idea per sentence.",
    },
    {
      id: "test-195-mc-2",
      subtopicId: "195-1",
      type: "multiple_choice",
      prompt:
        '"English syntax favours subject before verb in statements." ifadesinin Türkçesi hangisidir?',
      options: [
        "İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.",
        "Fiiller isimleşince sözcük yoğunluğu artar.",
        "Yoğunluk için düzenle: cümle başına tek fikir.",
        "Sözdizimi hataları çoğu zaman kelime kelime çeviriden gelir.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **İngilizce sözdizimi olumlularda özneden önce fiili tercih eder.**",
      speakText: "English syntax favours subject before verb in statements.",
    },
    {
      id: "test-195-fb-1",
      subtopicId: "195-1",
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
      id: "test-195-fb-2",
      subtopicId: "195-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ increases reading time.** ("Gömülü yapı okuma süresini artırır.")',
      answer: "Embedded structure",
      acceptedAnswers: ["Embedded structure"],
      explanation:
        "Doğru cevap **Embedded structure**: Embedded structure increases reading time. (Embedded Structure)",
      speakText: "Embedded structure increases reading time.",
    },
    {
      id: "test-195-tf-1",
      subtopicId: "195-1",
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
      id: "test-195-tf-2",
      subtopicId: "195-1",
      type: "true_false",
      prompt:
        '"Edit for density: keep one idea per sentence." cümlesi ("Yoğunluk için düzenle: cümle başına tek fikir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Edit for density: keep one idea per sentence.** (Density)",
      speakText: "Edit for density: keep one idea per sentence.",
    },
    {
      id: "test-195-listen-1",
      subtopicId: "195-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Lexical density rises when verbs become nouns.",
      answer: "Lexical density rises when verbs become nouns.",
      acceptedAnswers: [
        "Lexical density rises when verbs become nouns.",
        "Lexical density rises when verbs become nouns",
      ],
      explanation:
        'Duyulan cümle: **Lexical density rises when verbs become nouns.** ("Fiiller isimleşince sözcük yoğunluğu artar.")',
    },
    {
      id: "test-195-listen-2",
      subtopicId: "195-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Edit for density: keep one idea per sentence.",
      answer: "Edit for density: keep one idea per sentence.",
      acceptedAnswers: [
        "Edit for density: keep one idea per sentence.",
        "Edit for density keep one idea per sentence.",
        "Edit for density: keep one idea per sentence",
      ],
      explanation:
        'Duyulan cümle: **Edit for density: keep one idea per sentence.** ("Yoğunluk için düzenle: cümle başına tek fikir.")',
    },
  ],
};
