import type { TopicContent } from "@/data/grammar/types";

export const topicContent178: TopicContent = {
  topicId: "178",
  level: "C1",
  title: "İleri Artikel Kullanımı",
  titleEng: "Advanced Article Usage",
  titleEx: "The, Zero Article, Generic, Unique Reference",
  intro:
    "İleri düzeyde artikel, dilbilgisinden çok bakış açısı meselesidir. **\\The\\** tek olanı ya da bağlamın belirlediğini gösterir: **\\the sun\\**, **\\the first time\\**. Kurumlar asıl amacıyla anıldığında artikel düşer: **\\in hospital\\** hasta olarak, **\\in the hospital\\** bina olarak anlaşılır. Soyut isimler genelde artikelsizdir, ama sınırlandığında **\\the\\** alır: **\\the happiness of children\\**.",
  testIntro:
    "Bu test, **İleri Artikel Kullanımı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **9 soru** var: **Çoktan Seçmeli** (3), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "178-1",
        title: "İleri Artikel Kullanımı",
        titleEn: "Advanced Article Usage",
        paragraphs: [
          "**İleri Artikel Kullanımı** **\\The\\**, **\\Zero Article\\**, **\\Generic\\**, **\\Unique Reference\\** ile belirlilik, genellik ve özgüllük ayrımını yapar.",
          "**\\Zero Article\\** soyut ve genel kavramlarda sık görülür. **\\The\\** dinleyicinin bildiği nesneyi işaret eder. **\\Generic\\** tür anlatır.",
          "**\\Geographical Names\\** / **\\Unique Reference\\** kuralları istisna listesi ister; atlas örnekleriyle pekiştir.",
          "Beş isim seç: bazılarına **\\the\\**, bazılarına sıfır artikel uygula; **\\The\\** gerekçesini not et.",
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
            en: "\\The\\ sun rises in the east.",
            tr: "Güneş doğudan doğar.",
            note: "tekil/tekil tür → the",
          },
          {
            en: "\\Life\\ is unpredictable.",
            tr: "Hayat öngörülemezdir.",
            note: "soyut/genel → artikel yok",
          },
          {
            en: "\\A tiger\\ is a dangerous animal.",
            tr: "Kaplan tehlikeli bir hayvandır.",
            note: "türü temsil",
          },
          {
            en: "The sun has \\unique reference\\ in our solar system.",
            tr: "Güneşin güneş sistemimizde tek bir referansı vardır.",
            note: "Unique Reference",
          },
          {
            en: "Use the for \\unique reference\\, like the president.",
            tr: "Başkan gibi tek referans için the kullan.",
            note: "Unique Reference",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "178-mc-1",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt:
        '"A tiger is a dangerous animal." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kaplan tehlikeli bir hayvandır.",
        "Hayat öngörülemezdir.",
        "Güneş doğudan doğar.",
        "Başkan gibi tek referans için the kullan.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kaplan tehlikeli bir hayvandır.**",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "178-mc-2",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt:
        '"The sun has unique reference in our solar system." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hayat öngörülemezdir.",
        "Güneşin güneş sistemimizde tek bir referansı vardır.",
        "Başkan gibi tek referans için the kullan.",
        "Güneş doğudan doğar.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Güneşin güneş sistemimizde tek bir referansı vardır.**",
      speakText: "The sun has unique reference in our solar system.",
    },
    {
      id: "178-mc-3",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt: '"Life is unpredictable." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güneş doğudan doğar.",
        "Güneşin güneş sistemimizde tek bir referansı vardır.",
        "Hayat öngörülemezdir.",
        "Başkan gibi tek referans için the kullan.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Hayat öngörülemezdir.**",
      speakText: "Life is unpredictable.",
    },
    {
      id: "178-mc-4",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt: '"The sun rises in the east." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kaplan tehlikeli bir hayvandır.",
        "Güneşin güneş sistemimizde tek bir referansı vardır.",
        "Başkan gibi tek referans için the kullan.",
        "Güneş doğudan doğar.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Güneş doğudan doğar.**",
      speakText: "The sun rises in the east.",
    },
    {
      id: "178-mc-5",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ is a dangerous animal.** ("Kaplan tehlikeli bir hayvandır.")',
      options: ["An tiger", "A tiger"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **A tiger**: A tiger is a dangerous animal. (türü temsil)",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "178-mc-6",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt:
        '"Use the for unique reference, like the president." ifadesinin Türkçesi hangisidir?',
      options: [
        "Başkan gibi tek referans için the kullan.",
        "Güneş doğudan doğar.",
        "Hayat öngörülemezdir.",
        "Kaplan tehlikeli bir hayvandır.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Başkan gibi tek referans için the kullan.**",
      speakText: "Use the for unique reference, like the president.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "178-fb-1",
      subtopicId: "178-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is a dangerous animal.** ("Kaplan tehlikeli bir hayvandır.")',
      answer: "A tiger",
      acceptedAnswers: ["A tiger"],
      explanation:
        "Doğru cevap **A tiger**: A tiger is a dangerous animal. (türü temsil)",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "178-fb-2",
      subtopicId: "178-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Use the for _____, like the president.** ("Başkan gibi tek referans için the kullan.")',
      answer: "unique reference",
      acceptedAnswers: ["unique reference"],
      explanation:
        "Doğru cevap **unique reference**: Use the for unique reference, like the president. (Unique Reference)",
      speakText: "Use the for unique reference, like the president.",
    },
    {
      id: "178-fb-3",
      subtopicId: "178-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is unpredictable.** ("Hayat öngörülemezdir.")',
      answer: "Life",
      acceptedAnswers: ["Life"],
      explanation:
        "Doğru cevap **Life**: Life is unpredictable. (soyut/genel → artikel yok)",
      speakText: "Life is unpredictable.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "178-tf-1",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"A tiger is a dangerous animal." cümlesi ("Kaplan tehlikeli bir hayvandır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **A tiger is a dangerous animal.** (türü temsil)",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "178-tf-2",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"An tiger is a dangerous animal." cümlesi ("Kaplan tehlikeli bir hayvandır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **An tiger** yerine **A tiger** gelmeli: A tiger is a dangerous animal.",
    },
    {
      id: "178-tf-3",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"An sun rises in the east." cümlesi ("Güneş doğudan doğar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **An** yerine **The** gelmeli: The sun rises in the east.",
    },
    {
      id: "178-tf-4",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"Use the for unique reference, like the president." cümlesi ("Başkan gibi tek referans için the kullan.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Use the for unique reference, like the president.** (Unique Reference)",
      speakText: "Use the for unique reference, like the president.",
    },
    {
      id: "178-tf-5",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"The sun has unique reference in our solar system." cümlesi ("Güneşin güneş sistemimizde tek bir referansı vardır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The sun has unique reference in our solar system.** (Unique Reference)",
      speakText: "The sun has unique reference in our solar system.",
    },
  ],
  exercisesMatching: [
    {
      id: "178-match-1",
      subtopicId: "178-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Use the for unique reference, like the president.",
          right: "Başkan gibi tek referans için the kullan.",
        },
        {
          left: "Life is unpredictable.",
          right: "Hayat öngörülemezdir.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "A tiger is a dangerous animal.",
          right: "Kaplan tehlikeli bir hayvandır.",
        },
      ],
    },
    {
      id: "178-match-2",
      subtopicId: "178-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Life is unpredictable.",
          right: "Hayat öngörülemezdir.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "A tiger is a dangerous animal.",
          right: "Kaplan tehlikeli bir hayvandır.",
        },
        {
          left: "The sun has unique reference in our solar system.",
          right: "Güneşin güneş sistemimizde tek bir referansı vardır.",
        },
      ],
    },
    {
      id: "178-match-3",
      subtopicId: "178-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "A tiger is a dangerous animal.",
          right: "Kaplan tehlikeli bir hayvandır.",
        },
        {
          left: "Use the for unique reference, like the president.",
          right: "Başkan gibi tek referans için the kullan.",
        },
        {
          left: "The sun has unique reference in our solar system.",
          right: "Güneşin güneş sistemimizde tek bir referansı vardır.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
      ],
    },
    {
      id: "178-match-4",
      subtopicId: "178-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The sun has unique reference in our solar system.",
          right: "Güneşin güneş sistemimizde tek bir referansı vardır.",
        },
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "Use the for unique reference, like the president.",
          right: "Başkan gibi tek referans için the kullan.",
        },
        {
          left: "Life is unpredictable.",
          right: "Hayat öngörülemezdir.",
        },
      ],
    },
    {
      id: "178-match-5",
      subtopicId: "178-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "A tiger is a dangerous animal.",
          right: "Kaplan tehlikeli bir hayvandır.",
        },
        {
          left: "Life is unpredictable.",
          right: "Hayat öngörülemezdir.",
        },
        {
          left: "The sun has unique reference in our solar system.",
          right: "Güneşin güneş sistemimizde tek bir referansı vardır.",
        },
        {
          left: "Use the for unique reference, like the president.",
          right: "Başkan gibi tek referans için the kullan.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "178-listen-1",
      subtopicId: "178-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Life is unpredictable.",
      answer: "Life is unpredictable.",
      acceptedAnswers: ["Life is unpredictable.", "Life is unpredictable"],
      explanation:
        'Duyulan cümle: **Life is unpredictable.** ("Hayat öngörülemezdir.")',
    },
    {
      id: "178-listen-2",
      subtopicId: "178-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The sun has unique reference in our solar system.",
      answer: "The sun has unique reference in our solar system.",
      acceptedAnswers: [
        "The sun has unique reference in our solar system.",
        "The sun has unique reference in our solar system",
      ],
      explanation:
        'Duyulan cümle: **The sun has unique reference in our solar system.** ("Güneşin güneş sistemimizde tek bir referansı vardır.")',
    },
    {
      id: "178-listen-3",
      subtopicId: "178-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "A tiger is a dangerous animal.",
      answer: "A tiger is a dangerous animal.",
      acceptedAnswers: [
        "A tiger is a dangerous animal.",
        "A tiger is a dangerous animal",
      ],
      explanation:
        'Duyulan cümle: **A tiger is a dangerous animal.** ("Kaplan tehlikeli bir hayvandır.")',
    },
  ],
  test: [
    {
      id: "test-178-mc-1",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt:
        '"Kaplan tehlikeli bir hayvandır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The sun rises in the east.",
        "A tiger is a dangerous animal.",
        "Use the for unique reference, like the president.",
        "An tiger is a dangerous animal.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **A tiger is a dangerous animal.** (türü temsil)",
    },
    {
      id: "test-178-mc-2",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ sun rises in the east.** ("Güneş doğudan doğar.")',
      options: ["The", "An"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **The**: The sun rises in the east. (tekil/tekil tür → the)",
      speakText: "The sun rises in the east.",
    },
    {
      id: "test-178-mc-3",
      subtopicId: "178-1",
      type: "multiple_choice",
      prompt: '"Güneş doğudan doğar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "An sun rises in the east.",
        "Use the for unique reference, like the president.",
        "The sun rises in the east.",
        "Life is unpredictable.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The sun rises in the east.** (tekil/tekil tür → the)",
    },
    {
      id: "test-178-fb-1",
      subtopicId: "178-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ sun rises in the east.** ("Güneş doğudan doğar.")',
      answer: "The",
      acceptedAnswers: ["The"],
      explanation:
        "Doğru cevap **The**: The sun rises in the east. (tekil/tekil tür → the)",
      speakText: "The sun rises in the east.",
    },
    {
      id: "test-178-fb-2",
      subtopicId: "178-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The sun has _____ in our solar system.** ("Güneşin güneş sistemimizde tek bir referansı vardır.")',
      answer: "unique reference",
      acceptedAnswers: ["unique reference"],
      explanation:
        "Doğru cevap **unique reference**: The sun has unique reference in our solar system. (Unique Reference)",
      speakText: "The sun has unique reference in our solar system.",
    },
    {
      id: "test-178-tf-1",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"Life is unpredictable." cümlesi ("Hayat öngörülemezdir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Life is unpredictable.** (soyut/genel → artikel yok)",
      speakText: "Life is unpredictable.",
    },
    {
      id: "test-178-tf-2",
      subtopicId: "178-1",
      type: "true_false",
      prompt:
        '"The sun rises in the east." cümlesi ("Güneş doğudan doğar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The sun rises in the east.** (tekil/tekil tür → the)",
      speakText: "The sun rises in the east.",
    },
    {
      id: "test-178-listen-1",
      subtopicId: "178-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The sun rises in the east.",
      answer: "The sun rises in the east.",
      acceptedAnswers: [
        "The sun rises in the east.",
        "The sun rises in the east",
      ],
      explanation:
        'Duyulan cümle: **The sun rises in the east.** ("Güneş doğudan doğar.")',
    },
    {
      id: "test-178-listen-2",
      subtopicId: "178-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "Use the for unique reference, like the president.",
      answer: "Use the for unique reference, like the president.",
      acceptedAnswers: [
        "Use the for unique reference, like the president.",
        "Use the for unique reference like the president.",
        "Use the for unique reference, like the president",
      ],
      explanation:
        'Duyulan cümle: **Use the for unique reference, like the president.** ("Başkan gibi tek referans için the kullan.")',
    },
  ],
};
