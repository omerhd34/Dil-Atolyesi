import type { TopicContent } from "@/data/grammar/types";

export const topicContent134: TopicContent = {
  topicId: "134",
  level: "B2",
  title: "İleri Artikel Kullanımı",
  titleEng: "Advanced Articles",
  titleEx: "Zero Article, The, Generic, Geographical Names",
  intro:
    "Artikel seçimi, ismin dinleyen için belirli olup olmadığına bağlıdır. Genelleme yaparken çoğul ve sayılamayan isimler artikelsiz kalır: **\\Dogs are loyal.\\**, **\\Life is short.\\** Tür adı **\\the\\** ile de anlatılabilir: **\\The whale is a mammal.\\** Coğrafi adlarda ise yerleşik kurallar vardır: ülke, şehir ve tek dağlar çoğunlukla artikelsizdir; nehirler, okyanuslar ve sıradağlar **\\the\\** alır: **\\the Nile\\**, **\\the Alps\\**.",
  testIntro:
    "Bu test, **İleri Artikel Kullanımı** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "134-1",
        title: "İleri Artikel Kullanımı",
        titleEn: "Advanced Articles",
        paragraphs: [
          "**İleri Artikel Kullanımı** **\\Zero Article\\**, **\\The\\**, **\\Generic\\**, **\\Geographical Names\\** ile belirlilik, genellik ve özgüllük ayrımını yapar.",
          "**\\Zero Article\\** soyut ve genel kavramlarda sık görülür. **\\The\\** dinleyicinin bildiği nesneyi işaret eder. **\\Generic\\** tür anlatır.",
          "**\\Geographical Names\\** / **\\Unique Reference\\** kuralları istisna listesi ister; atlas örnekleriyle pekiştir.",
          "Beş isim seç: bazılarına **\\the\\**, bazılarına sıfır artikel uygula; **\\Zero Article\\** gerekçesini not et.",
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
            en: "\\Life\\ is unpredictable.",
            tr: "Hayat öngörülemezdir.",
            note: "soyut/genel → artikel yok",
          },
          {
            en: "\\The\\ sun rises in the east.",
            tr: "Güneş doğudan doğar.",
            note: "tekil/tekil tür → the",
          },
          {
            en: "\\A tiger\\ is a dangerous animal.",
            tr: "Kaplan tehlikeli bir hayvandır.",
            note: "türü temsil",
          },
          {
            en: "\\Mount Everest\\ is in Nepal.",
            tr: "Everest Dağı Nepal'dedir.",
            note: "dağ/lake → çoğu zaman artikel yok",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "134-mc-1",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt:
        '"A tiger is a dangerous animal." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kaplan tehlikeli bir hayvandır.",
        "Hayat öngörülemezdir.",
        "Everest Dağı Nepal'dedir.",
        "Güneş doğudan doğar.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Kaplan tehlikeli bir hayvandır.**",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "134-mc-2",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"Mount Everest is in Nepal." ifadesinin Türkçesi hangisidir?',
      options: [
        "Güneş doğudan doğar.",
        "Hayat öngörülemezdir.",
        "Everest Dağı Nepal'dedir.",
        "Kaplan tehlikeli bir hayvandır.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Everest Dağı Nepal'dedir.**",
      speakText: "Mount Everest is in Nepal.",
    },
    {
      id: "134-mc-3",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"The sun rises in the east." ifadesinin Türkçesi hangisidir?',
      options: [
        "Kaplan tehlikeli bir hayvandır.",
        "Güneş doğudan doğar.",
        "Everest Dağı Nepal'dedir.",
        "Hayat öngörülemezdir.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Güneş doğudan doğar.**",
      speakText: "The sun rises in the east.",
    },
    {
      id: "134-mc-4",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"Life is unpredictable." ifadesinin Türkçesi hangisidir?',
      options: [
        "Hayat öngörülemezdir.",
        "Kaplan tehlikeli bir hayvandır.",
        "Güneş doğudan doğar.",
        "Everest Dağı Nepal'dedir.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Hayat öngörülemezdir.**",
      speakText: "Life is unpredictable.",
    },
    {
      id: "134-mc-5",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt:
        '"Kaplan tehlikeli bir hayvandır." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The sun rises in the east.",
        "A tiger is a dangerous animal.",
        "Mount Everest is in Nepal.",
        "An tiger is a dangerous animal.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **A tiger is a dangerous animal.** (türü temsil)",
    },
    {
      id: "134-mc-6",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt: '"Güneş doğudan doğar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Life is unpredictable.",
        "The sun rises in the east.",
        "An sun rises in the east.",
        "A tiger is a dangerous animal.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **The sun rises in the east.** (tekil/tekil tür → the)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "134-fb-1",
      subtopicId: "134-1",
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
      id: "134-fb-2",
      subtopicId: "134-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ sun rises in the east.** ("Güneş doğudan doğar.")',
      answer: "The",
      acceptedAnswers: ["The"],
      explanation:
        "Doğru cevap **The**: The sun rises in the east. (tekil/tekil tür → the)",
      speakText: "The sun rises in the east.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "134-tf-1",
      subtopicId: "134-1",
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
      id: "134-tf-2",
      subtopicId: "134-1",
      type: "true_false",
      prompt:
        '"A tiger is a dangerous animal." cümlesi ("Kaplan tehlikeli bir hayvandır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **A tiger is a dangerous animal.** (türü temsil)",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "134-tf-3",
      subtopicId: "134-1",
      type: "true_false",
      prompt:
        '"An sun rises in the east." cümlesi ("Güneş doğudan doğar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **An** yerine **The** gelmeli: The sun rises in the east.",
    },
    {
      id: "134-tf-4",
      subtopicId: "134-1",
      type: "true_false",
      prompt:
        '"An tiger is a dangerous animal." cümlesi ("Kaplan tehlikeli bir hayvandır.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **An tiger** yerine **A tiger** gelmeli: A tiger is a dangerous animal.",
    },
  ],
  exercisesMatching: [
    {
      id: "134-match-1",
      subtopicId: "134-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The sun rises in the east.",
          right: "Güneş doğudan doğar.",
        },
        {
          left: "Life is unpredictable.",
          right: "Hayat öngörülemezdir.",
        },
        {
          left: "Mount Everest is in Nepal.",
          right: "Everest Dağı Nepal'dedir.",
        },
        {
          left: "A tiger is a dangerous animal.",
          right: "Kaplan tehlikeli bir hayvandır.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "134-listen-1",
      subtopicId: "134-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Life is unpredictable.",
      answer: "Life is unpredictable.",
      acceptedAnswers: ["Life is unpredictable.", "Life is unpredictable"],
      explanation:
        'Duyulan cümle: **Life is unpredictable.** ("Hayat öngörülemezdir.")',
    },
    {
      id: "134-listen-2",
      subtopicId: "134-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The sun rises in the east.",
      answer: "The sun rises in the east.",
      acceptedAnswers: [
        "The sun rises in the east.",
        "The sun rises in the east",
      ],
      explanation:
        'Duyulan cümle: **The sun rises in the east.** ("Güneş doğudan doğar.")',
    },
  ],
  test: [
    {
      id: "test-134-mc-1",
      subtopicId: "134-1",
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
      id: "test-134-mc-2",
      subtopicId: "134-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ is a dangerous animal.** ("Kaplan tehlikeli bir hayvandır.")',
      options: ["A tiger", "An tiger"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **A tiger**: A tiger is a dangerous animal. (türü temsil)",
      speakText: "A tiger is a dangerous animal.",
    },
    {
      id: "test-134-fb-1",
      subtopicId: "134-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is unpredictable.** ("Hayat öngörülemezdir.")',
      answer: "Life",
      acceptedAnswers: ["Life"],
      explanation:
        "Doğru cevap **Life**: Life is unpredictable. (soyut/genel → artikel yok)",
      speakText: "Life is unpredictable.",
    },
    {
      id: "test-134-fb-2",
      subtopicId: "134-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ is in Nepal.** ("Everest Dağı Nepal\'dedir.")',
      answer: "Mount Everest",
      acceptedAnswers: ["Mount Everest"],
      explanation:
        "Doğru cevap **Mount Everest**: Mount Everest is in Nepal. (dağ/lake → çoğu zaman artikel yok)",
      speakText: "Mount Everest is in Nepal.",
    },
    {
      id: "test-134-tf-1",
      subtopicId: "134-1",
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
      id: "test-134-tf-2",
      subtopicId: "134-1",
      type: "true_false",
      prompt:
        '"Mount Everest is in Nepal." cümlesi ("Everest Dağı Nepal\'dedir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Mount Everest is in Nepal.** (dağ/lake → çoğu zaman artikel yok)",
      speakText: "Mount Everest is in Nepal.",
    },
    {
      id: "test-134-listen-1",
      subtopicId: "134-1",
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
    {
      id: "test-134-listen-2",
      subtopicId: "134-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Mount Everest is in Nepal.",
      answer: "Mount Everest is in Nepal.",
      acceptedAnswers: [
        "Mount Everest is in Nepal.",
        "Mount Everest is in Nepal",
      ],
      explanation:
        'Duyulan cümle: **Mount Everest is in Nepal.** ("Everest Dağı Nepal\'dedir.")',
    },
  ],
};
