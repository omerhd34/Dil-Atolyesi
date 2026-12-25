import type { TopicContent } from "@/data/grammar/types";

export const topicContent20: TopicContent = {
  topicId: "20",
  level: "A1",
  title: "Sıfatlar",
  titleEng: "Adjectives",
  titleEx: "Big, Small, Happy, Old, New, Adjective Order",
  intro:
    "Sıfatlar isimlerin nasıl olduğunu anlatır: **\\a big house\\**, **\\an old car\\**. Türkçedeki gibi isimden önce gelirler ve isim çoğul olsa bile değişmezler: **\\big houses\\**. **\\To be\\** fiilinden sonra da kullanılabilirler: **\\The house is big.\\** Birden fazla sıfat yan yana geldiğinde belli bir sıra izlenir; genellikle önce görüş, sonra büyüklük, yaş ve renk söylenir: **\\a beautiful small old house\\**.",
  testIntro:
    "Bu test, **Sıfatlar** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "20-1",
        title: "Sıfatlar",
        titleEn: "Adjectives",
        paragraphs: [
          "Sıfatlar isimleri **nitelendirir**; boyut, duygu, yaş, renk gibi özellikler verir. İngilizcede sıfat çoğu zaman isimden **hemen önce** gelir: **\\a big house\\**, **\\happy children\\**. **\\To be\\** ile de kullanılır: **\\The house is big.\\**",
          "Temel karşıt çiftler: **\\big\\** / **\\small\\**, **\\old\\** / **\\new\\**, **\\happy\\** / **\\sad\\**. Sıfat tekil ve çoğul isimle **aynı** kalır; çoğul eki sıfata eklenmez: **\\big cars\\** ( **\\bigs car\\** değil).",
          "Birden fazla sıfat bir arada kullanıldığında İngilizcede **belirli bir sıra** vardır; A1'de yaygın düzen: **boyut → yaş / görünüm → renk → isim**: **\\a small old red car\\**. Türkçe sırası farklı olabilir; İngilizceyi ezber kalıp olarak dinle.",
          "Önce ismi düşün, sonra onu tanımlayan bir veya iki sıfat ekle. Çevrendeki nesneleri (**\\my new phone\\**, **\\an old book\\**) tarif ederek pekiştir.",
        ],
        examplesTitle: "Sıfatlar",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "A \\big\\ city",
            tr: "Büyük bir şehir",
            note: "big",
          },
          {
            en: "A \\small\\ room",
            tr: "Küçük bir oda",
            note: "small",
          },
          {
            en: "She is \\happy\\.",
            tr: "Mutlu.",
            note: "happy + be",
          },
          {
            en: "An \\old\\ building",
            tr: "Eski bir bina",
            note: "old",
          },
          {
            en: "My \\new\\ laptop",
            tr: "Yeni dizüstüm",
            note: "new",
          },
          {
            en: "A \\small\\ \\new\\ car",
            tr: "Küçük yeni bir araba",
            note: "sıra: boyut → new",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "20-mc-1",
      subtopicId: "20-1",
      type: "multiple_choice",
      prompt: '"My new laptop" ifadesinin Türkçesi hangisidir?',
      options: ["Küçük bir oda", "Mutlu.", "Eski bir bina", "Yeni dizüstüm"],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yeni dizüstüm**",
      speakText: "My new laptop",
    },
    {
      id: "20-mc-2",
      subtopicId: "20-1",
      type: "multiple_choice",
      prompt: '"A big city" ifadesinin Türkçesi hangisidir?',
      options: [
        "Büyük bir şehir",
        "Yeni dizüstüm",
        "Küçük bir oda",
        "Eski bir bina",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Büyük bir şehir**",
      speakText: "A big city",
    },
    {
      id: "20-mc-3",
      subtopicId: "20-1",
      type: "multiple_choice",
      prompt: '"A small new car" ifadesinin Türkçesi hangisidir?',
      options: [
        "Mutlu.",
        "Küçük yeni bir araba",
        "Eski bir bina",
        "Büyük bir şehir",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Küçük yeni bir araba**",
      speakText: "A small new car",
    },
    {
      id: "20-mc-4",
      subtopicId: "20-1",
      type: "multiple_choice",
      prompt: '"She is happy." ifadesinin Türkçesi hangisidir?',
      options: [
        "Mutlu.",
        "Eski bir bina",
        "Küçük yeni bir araba",
        "Büyük bir şehir",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Mutlu.**",
      speakText: "She is happy.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "20-fb-1",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She is _____.** ("Mutlu.")',
      answer: "happy",
      acceptedAnswers: ["happy"],
      explanation: "Doğru cevap **happy**: She is happy. (happy + be)",
      speakText: "She is happy.",
    },
    {
      id: "20-fb-2",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **My _____ laptop** ("Yeni dizüstüm")',
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Doğru cevap **new**: My new laptop (new)",
      speakText: "My new laptop",
    },
    {
      id: "20-fb-3",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **A _____ new car** ("Küçük yeni bir araba")',
      answer: "small",
      acceptedAnswers: ["small"],
      explanation: "Doğru cevap **small**: A small new car (sıra: boyut → new)",
      speakText: "A small new car",
    },
    {
      id: "20-fb-4",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **An _____ building** ("Eski bir bina")',
      answer: "old",
      acceptedAnswers: ["old"],
      explanation: "Doğru cevap **old**: An old building (old)",
      speakText: "An old building",
    },
    {
      id: "20-fb-5",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **A small _____ car** ("Küçük yeni bir araba")',
      answer: "new",
      acceptedAnswers: ["new"],
      explanation: "Doğru cevap **new**: A small new car (sıra: boyut → new)",
      speakText: "A small new car",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "20-tf-1",
      subtopicId: "20-1",
      type: "true_false",
      prompt:
        '"A small room" cümlesi ("Küçük bir oda") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **A small room** (small)",
      speakText: "A small room",
    },
    {
      id: "20-tf-2",
      subtopicId: "20-1",
      type: "true_false",
      prompt:
        '"An old building" cümlesi ("Eski bir bina") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **An old building** (old)",
      speakText: "An old building",
    },
    {
      id: "20-tf-3",
      subtopicId: "20-1",
      type: "true_false",
      prompt:
        '"My new laptop" cümlesi ("Yeni dizüstüm") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **My new laptop** (new)",
      speakText: "My new laptop",
    },
    {
      id: "20-tf-4",
      subtopicId: "20-1",
      type: "true_false",
      prompt:
        '"A big city" cümlesi ("Büyük bir şehir") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **A big city** (big)",
      speakText: "A big city",
    },
  ],
  exercisesMatching: [
    {
      id: "20-match-1",
      subtopicId: "20-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
      ],
    },
    {
      id: "20-match-2",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "An old building",
          right: "Eski bir bina",
        },
      ],
    },
    {
      id: "20-match-3",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
      ],
    },
    {
      id: "20-match-4",
      subtopicId: "20-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
      ],
    },
    {
      id: "20-match-5",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
      ],
    },
    {
      id: "20-match-6",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
      ],
    },
    {
      id: "20-match-7",
      subtopicId: "20-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
      ],
    },
    {
      id: "20-match-8",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
      ],
    },
    {
      id: "20-match-9",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
      ],
    },
    {
      id: "20-match-10",
      subtopicId: "20-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "An old building",
          right: "Eski bir bina",
        },
      ],
    },
    {
      id: "20-match-11",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
      ],
    },
    {
      id: "20-match-12",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
      ],
    },
    {
      id: "20-match-13",
      subtopicId: "20-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
      ],
    },
    {
      id: "20-match-14",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "A small new car",
          right: "Küçük yeni bir araba",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
        {
          left: "A big city",
          right: "Büyük bir şehir",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
      ],
    },
    {
      id: "20-match-15",
      subtopicId: "20-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "An old building",
          right: "Eski bir bina",
        },
        {
          left: "She is happy.",
          right: "Mutlu.",
        },
        {
          left: "A small room",
          right: "Küçük bir oda",
        },
        {
          left: "My new laptop",
          right: "Yeni dizüstüm",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "20-cw-1",
      subtopicId: "20-1",
      type: "crossword",
      rows: 5,
      cols: 5,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She is _____. ("Mutlu.")',
          answer: "HAPPY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'My _____ laptop ("Yeni dizüstüm")',
          answer: "NEW",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'A _____ city ("Büyük bir şehir")',
          answer: "BIG",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'An _____ building ("Eski bir bina")',
          answer: "OLD",
          row: 3,
          col: 0,
        },
        {
          number: 5,
          direction: "across",
          text: 'A _____ room ("Küçük bir oda")',
          answer: "SMALL",
          row: 4,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "20-listen-1",
      subtopicId: "20-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She is happy.",
      answer: "She is happy.",
      acceptedAnswers: [
        "She is happy.",
        "She is happy",
        "She's happy.",
        "She's happy",
      ],
      explanation: 'Duyulan cümle: **She is happy.** ("Mutlu.")',
    },
    {
      id: "20-listen-2",
      subtopicId: "20-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "A small room",
      answer: "A small room",
      acceptedAnswers: ["A small room"],
      explanation: 'Duyulan cümle: **A small room** ("Küçük bir oda")',
    },
    {
      id: "20-listen-3",
      subtopicId: "20-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "A big city",
      answer: "A big city",
      acceptedAnswers: ["A big city"],
      explanation: 'Duyulan cümle: **A big city** ("Büyük bir şehir")',
    },
    {
      id: "20-listen-4",
      subtopicId: "20-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "An old building",
      answer: "An old building",
      acceptedAnswers: ["An old building"],
      explanation: 'Duyulan cümle: **An old building** ("Eski bir bina")',
    },
  ],
  test: [
    {
      id: "test-20-mc-1",
      subtopicId: "20-1",
      type: "multiple_choice",
      prompt: '"A small room" ifadesinin Türkçesi hangisidir?',
      options: ["Yeni dizüstüm", "Mutlu.", "Eski bir bina", "Küçük bir oda"],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Küçük bir oda**",
      speakText: "A small room",
    },
    {
      id: "test-20-mc-2",
      subtopicId: "20-1",
      type: "multiple_choice",
      prompt: '"An old building" ifadesinin Türkçesi hangisidir?',
      options: ["Mutlu.", "Eski bir bina", "Küçük bir oda", "Büyük bir şehir"],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Eski bir bina**",
      speakText: "An old building",
    },
    {
      id: "test-20-fb-1",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **A _____ city** ("Büyük bir şehir")',
      answer: "big",
      acceptedAnswers: ["big"],
      explanation: "Doğru cevap **big**: A big city (big)",
      speakText: "A big city",
    },
    {
      id: "test-20-fb-2",
      subtopicId: "20-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **A _____ room** ("Küçük bir oda")',
      answer: "small",
      acceptedAnswers: ["small"],
      explanation: "Doğru cevap **small**: A small room (small)",
      speakText: "A small room",
    },
    {
      id: "test-20-tf-1",
      subtopicId: "20-1",
      type: "true_false",
      prompt:
        '"A small new car" cümlesi ("Küçük yeni bir araba") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **A small new car** (sıra: boyut → new)",
      speakText: "A small new car",
    },
    {
      id: "test-20-tf-2",
      subtopicId: "20-1",
      type: "true_false",
      prompt:
        '"She is happy." cümlesi ("Mutlu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She is happy.** (happy + be)",
      speakText: "She is happy.",
    },
    {
      id: "test-20-listen-1",
      subtopicId: "20-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "My new laptop",
      answer: "My new laptop",
      acceptedAnswers: ["My new laptop"],
      explanation: 'Duyulan cümle: **My new laptop** ("Yeni dizüstüm")',
    },
    {
      id: "test-20-listen-2",
      subtopicId: "20-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "A small new car",
      answer: "A small new car",
      acceptedAnswers: ["A small new car"],
      explanation:
        'Duyulan cümle: **A small new car** ("Küçük yeni bir araba")',
    },
  ],
};
