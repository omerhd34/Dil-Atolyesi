import type { TopicContent } from "@/data/grammar/types";

export const topicContent103: TopicContent = {
  topicId: "103",
  level: "B2",
  title: "Gelecekte Tamamlanmış Zaman",
  titleEng: "Future Perfect",
  titleEx: "Will Have + V3, By June, By Then",
  intro:
    "**Future Perfect**, gelecekteki bir noktadan geriye bakar ve o ana kadar neyin bitmiş olacağını söyler: **\\By June, I will have finished the course.\\** (Haziran'a kadar kursu bitirmiş olacağım.) Kalıbı **\\will have\\** + **V3** şeklindedir ve bütün öznelerde aynıdır. **\\By\\**, **\\by then\\** ve **\\by the time\\** son sınırı çizer. **\\By the time\\** cümleciğinde **\\will\\** değil, geniş zaman kullanılır.",
  testIntro:
    "Bu test, **Gelecekte Tamamlanmış Zaman** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **17 soru** var: **Çoktan Seçmeli** (7), **Boşluk Doldurma** (4), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "103-1",
        title: "Gelecekte Tamamlanmış Zaman",
        titleEn: "Future Perfect",
        paragraphs: [
          "**\\Will have + V3\\** + **\\by\\** zaman: **\\By June, I will have finished university.\\**",
          "**\\By the time\\** + **\\Present\\**, ana cümle **\\will have\\**: **\\By the time you arrive, I will have left.\\**",
          "Planlama ve hedef takibinde sık kullanılır.",
          "Kariyer veya proje hedefini **\\by\\** ile **\\Future Perfect\\** cümlesi yaz.",
        ],
        examplesTitle: "Future Perfect",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\will have saved\\ enough \\by December\\.",
            tr: "Aralığa kadar yeterince biriktirmiş olacağım.",
            note: "by + ay",
          },
          {
            en: "\\By the time\\ we \\land\\, they \\will have closed\\.",
            tr: "İndiğimizde kapanmış olacaklar.",
            note: "by the time",
          },
          {
            en: "She \\will have worked\\ here \\for ten years\\ \\by next month\\.",
            tr: "Gelecek ay on yılı doldurmuş olacak.",
            note: "süre + by",
          },
          {
            en: "We \\won't have finished\\ \\by Friday\\.",
            tr: "Cumaya kadar bitirmiş olmayacağız.",
            note: "olumsuz",
          },
          {
            en: "\\By 2030\\, most people \\will have switched\\ to electric cars.",
            tr: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
            note: "tahmin",
          },
          {
            en: "He \\will have read\\ the book \\by tomorrow\\.",
            tr: "Yarına kadar kitabı okumuş olacak.",
            note: "tamamlanmış iş",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "103-mc-1",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ here for ten years by next month.** ("Gelecek ay on yılı doldurmuş olacak.")',
      options: [
        "wills have worked",
        "will have work",
        "will have working",
        "will have worked",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **will have worked**: She will have worked here for ten years by next month. (süre + by)",
      speakText: "She will have worked here for ten years by next month.",
    },
    {
      id: "103-mc-2",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"Gelecek ay on yılı doldurmuş olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She will have working here for ten years by next month.",
        "She will have worked here for ten year by next month.",
        "She will have worked here for ten years by next month.",
        "She will have work here for ten years by next month.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **She will have worked here for ten years by next month.** (süre + by)",
    },
    {
      id: "103-mc-3",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"We won\'t have finished by Friday." ifadesinin Türkçesi hangisidir?',
      options: [
        "Gelecek ay on yılı doldurmuş olacak.",
        "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        "Yarına kadar kitabı okumuş olacak.",
        "Cumaya kadar bitirmiş olmayacağız.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Cumaya kadar bitirmiş olmayacağız.**",
      speakText: "We won't have finished by Friday.",
    },
    {
      id: "103-mc-4",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"Aralığa kadar yeterince biriktirmiş olacağım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I will have saved enough by December.",
        "I will have save enough by December.",
        "We won't have finished by Friday.",
        "I will have saving enough by December.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I will have saved enough by December.** (by + ay)",
    },
    {
      id: "103-mc-5",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"She will have worked here for ten years by next month." ifadesinin Türkçesi hangisidir?',
      options: [
        "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        "Cumaya kadar bitirmiş olmayacağız.",
        "Gelecek ay on yılı doldurmuş olacak.",
        "İndiğimizde kapanmış olacaklar.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Gelecek ay on yılı doldurmuş olacak.**",
      speakText: "She will have worked here for ten years by next month.",
    },
    {
      id: "103-mc-6",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"By the time we land, they will have closed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Aralığa kadar yeterince biriktirmiş olacağım.",
        "İndiğimizde kapanmış olacaklar.",
        "Gelecek ay on yılı doldurmuş olacak.",
        "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **İndiğimizde kapanmış olacaklar.**",
      speakText: "By the time we land, they will have closed.",
    },
    {
      id: "103-mc-7",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"I will have saved enough by December." ifadesinin Türkçesi hangisidir?',
      options: [
        "Aralığa kadar yeterince biriktirmiş olacağım.",
        "İndiğimizde kapanmış olacaklar.",
        "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        "Cumaya kadar bitirmiş olmayacağız.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Aralığa kadar yeterince biriktirmiş olacağım.**",
      speakText: "I will have saved enough by December.",
    },
    {
      id: "103-mc-8",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By 2030, most people _____ to electric cars.** ("2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak.")',
      options: [
        "will to have switched",
        "will have switched",
        "will has switched",
        "wills have switched",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **will have switched**: By 2030, most people will have switched to electric cars. (tahmin)",
      speakText: "By 2030, most people will have switched to electric cars.",
    },
    {
      id: "103-mc-9",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"By 2030, most people will have switched to electric cars." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yarına kadar kitabı okumuş olacak.",
        "Gelecek ay on yılı doldurmuş olacak.",
        "Cumaya kadar bitirmiş olmayacağız.",
        "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.**",
      speakText: "By 2030, most people will have switched to electric cars.",
    },
    {
      id: "103-mc-10",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ by Friday.** ("Cumaya kadar bitirmiş olmayacağız.")',
      options: [
        "won't have finishing",
        "don't will have finished",
        "won't have finish",
        "won't have finished",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **won't have finished**: We won't have finished by Friday. (olumsuz)",
      speakText: "We won't have finished by Friday.",
    },
    {
      id: "103-mc-11",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"He will have read the book by tomorrow." ifadesinin Türkçesi hangisidir?',
      options: [
        "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        "Yarına kadar kitabı okumuş olacak.",
        "Aralığa kadar yeterince biriktirmiş olacağım.",
        "Cumaya kadar bitirmiş olmayacağız.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Yarına kadar kitabı okumuş olacak.**",
      speakText: "He will have read the book by tomorrow.",
    },
    {
      id: "103-mc-12",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ the book by tomorrow.** ("Yarına kadar kitabı okumuş olacak.")',
      options: [
        "will has read",
        "will to have read",
        "will have read",
        "wills have read",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will have read**: He will have read the book by tomorrow. (tamamlanmış iş)",
      speakText: "He will have read the book by tomorrow.",
    },
    {
      id: "103-mc-13",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **By the time we land, they _____.** ("İndiğimizde kapanmış olacaklar.")',
      options: [
        "will have closed",
        "will have close",
        "will have closing",
        "wills have closed",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **will have closed**: By the time we land, they will have closed. (by the time)",
      speakText: "By the time we land, they will have closed.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "103-fb-1",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I will have saved enough _____.** ("Aralığa kadar yeterince biriktirmiş olacağım.")',
      answer: "by December",
      acceptedAnswers: ["by December"],
      explanation:
        "Doğru cevap **by December**: I will have saved enough by December. (by + ay)",
      speakText: "I will have saved enough by December.",
    },
    {
      id: "103-fb-2",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (save) enough by December.** ("Aralığa kadar yeterince biriktirmiş olacağım.")',
      answer: "will have saved",
      acceptedAnswers: ["will have saved"],
      explanation:
        "Doğru cevap **will have saved**: I will have saved enough by December. (by + ay)",
      speakText: "I will have saved enough by December.",
    },
    {
      id: "103-fb-3",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (finish) by Friday.** ("Cumaya kadar bitirmiş olmayacağız.")',
      answer: "won't have finished",
      acceptedAnswers: ["won't have finished", "will not have finished"],
      explanation:
        "Doğru cevap **won't have finished**: We won't have finished by Friday. (olumsuz)",
      speakText: "We won't have finished by Friday.",
    },
    {
      id: "103-fb-4",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time we _____, they will have closed.** ("İndiğimizde kapanmış olacaklar.")',
      answer: "land",
      acceptedAnswers: ["land"],
      explanation:
        "Doğru cevap **land**: By the time we land, they will have closed. (by the time)",
      speakText: "By the time we land, they will have closed.",
    },
    {
      id: "103-fb-5",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We won\'t have finished _____.** ("Cumaya kadar bitirmiş olmayacağız.")',
      answer: "by Friday",
      acceptedAnswers: ["by Friday"],
      explanation:
        "Doğru cevap **by Friday**: We won't have finished by Friday. (olumsuz)",
      speakText: "We won't have finished by Friday.",
    },
    {
      id: "103-fb-6",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He will have read the book _____.** ("Yarına kadar kitabı okumuş olacak.")',
      answer: "by tomorrow",
      acceptedAnswers: ["by tomorrow"],
      explanation:
        "Doğru cevap **by tomorrow**: He will have read the book by tomorrow. (tamamlanmış iş)",
      speakText: "He will have read the book by tomorrow.",
    },
    {
      id: "103-fb-7",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (work) here for ten years by next month.** ("Gelecek ay on yılı doldurmuş olacak.")',
      answer: "will have worked",
      acceptedAnswers: ["will have worked"],
      explanation:
        "Doğru cevap **will have worked**: She will have worked here for ten years by next month. (süre + by)",
      speakText: "She will have worked here for ten years by next month.",
    },
    {
      id: "103-fb-8",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____, most people will have switched to electric cars.** ("2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak.")',
      answer: "By 2030",
      acceptedAnswers: ["By 2030"],
      explanation:
        "Doğru cevap **By 2030**: By 2030, most people will have switched to electric cars. (tahmin)",
      speakText: "By 2030, most people will have switched to electric cars.",
    },
    {
      id: "103-fb-9",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ we land, they will have closed.** ("İndiğimizde kapanmış olacaklar.")',
      answer: "By the time",
      acceptedAnswers: ["By the time"],
      explanation:
        "Doğru cevap **By the time**: By the time we land, they will have closed. (by the time)",
      speakText: "By the time we land, they will have closed.",
    },
    {
      id: "103-fb-10",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will have worked here for ten years _____.** ("Gelecek ay on yılı doldurmuş olacak.")',
      answer: "by next month",
      acceptedAnswers: ["by next month"],
      explanation:
        "Doğru cevap **by next month**: She will have worked here for ten years by next month. (süre + by)",
      speakText: "She will have worked here for ten years by next month.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "103-tf-1",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"By 2030, most people wills have switched to electric cars." cümlesi ("2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills have switched** yerine **will have switched** gelmeli: By 2030, most people will have switched to electric cars.",
    },
    {
      id: "103-tf-2",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"She will have work here for ten years by next month." cümlesi ("Gelecek ay on yılı doldurmuş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will have work** yerine **will have worked** gelmeli: She will have worked here for ten years by next month.",
    },
    {
      id: "103-tf-3",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"We won\'t have finished by Friday." cümlesi ("Cumaya kadar bitirmiş olmayacağız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We won't have finished by Friday.** (olumsuz)",
      speakText: "We won't have finished by Friday.",
    },
    {
      id: "103-tf-4",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"I will have saved enough by December." cümlesi ("Aralığa kadar yeterince biriktirmiş olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I will have saved enough by December.** (by + ay)",
      speakText: "I will have saved enough by December.",
    },
    {
      id: "103-tf-5",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"I will have save enough by December." cümlesi ("Aralığa kadar yeterince biriktirmiş olacağım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **will have save** yerine **will have saved** gelmeli: I will have saved enough by December.",
    },
    {
      id: "103-tf-6",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"By an time we land, they will have closed." cümlesi ("İndiğimizde kapanmış olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **By an time** yerine **By the time** gelmeli: By the time we land, they will have closed.",
    },
    {
      id: "103-tf-7",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"By the time we land, they will have closed." cümlesi ("İndiğimizde kapanmış olacaklar.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By the time we land, they will have closed.** (by the time)",
      speakText: "By the time we land, they will have closed.",
    },
    {
      id: "103-tf-8",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"She will have worked here for ten years by next month." cümlesi ("Gelecek ay on yılı doldurmuş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She will have worked here for ten years by next month.** (süre + by)",
      speakText: "She will have worked here for ten years by next month.",
    },
  ],
  exercisesMatching: [
    {
      id: "103-match-1",
      subtopicId: "103-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
      ],
    },
    {
      id: "103-match-2",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
      ],
    },
    {
      id: "103-match-3",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
      ],
    },
    {
      id: "103-match-4",
      subtopicId: "103-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
      ],
    },
    {
      id: "103-match-5",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
      ],
    },
    {
      id: "103-match-6",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
      ],
    },
    {
      id: "103-match-7",
      subtopicId: "103-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
      ],
    },
    {
      id: "103-match-8",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
      ],
    },
    {
      id: "103-match-9",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
      ],
    },
    {
      id: "103-match-10",
      subtopicId: "103-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
      ],
    },
    {
      id: "103-match-11",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
      ],
    },
    {
      id: "103-match-12",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
      ],
    },
    {
      id: "103-match-13",
      subtopicId: "103-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
      ],
    },
    {
      id: "103-match-14",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
        {
          left: "We won't have finished by Friday.",
          right: "Cumaya kadar bitirmiş olmayacağız.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "I will have saved enough by December.",
          right: "Aralığa kadar yeterince biriktirmiş olacağım.",
        },
      ],
    },
    {
      id: "103-match-15",
      subtopicId: "103-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "By 2030, most people will have switched to electric cars.",
          right: "2030'a kadar çoğu insan elektrikli arabaya geçmiş olacak.",
        },
        {
          left: "She will have worked here for ten years by next month.",
          right: "Gelecek ay on yılı doldurmuş olacak.",
        },
        {
          left: "He will have read the book by tomorrow.",
          right: "Yarına kadar kitabı okumuş olacak.",
        },
        {
          left: "By the time we land, they will have closed.",
          right: "İndiğimizde kapanmış olacaklar.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "103-listen-1",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We won't have finished by Friday.",
      answer: "We won't have finished by Friday.",
      acceptedAnswers: [
        "We won't have finished by Friday.",
        "We won't have finished by Friday",
        "We will not have finished by Friday.",
        "We will not have finished by Friday",
        "We'll not have finished by Friday.",
        "We'll not have finished by Friday",
      ],
      explanation:
        'Duyulan cümle: **We won\'t have finished by Friday.** ("Cumaya kadar bitirmiş olmayacağız.")',
    },
    {
      id: "103-listen-2",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I will have saved enough by December.",
      answer: "I will have saved enough by December.",
      acceptedAnswers: [
        "I will have saved enough by December.",
        "I will have saved enough by December",
        "I'll have saved enough by December.",
        "I'll have saved enough by December",
      ],
      explanation:
        'Duyulan cümle: **I will have saved enough by December.** ("Aralığa kadar yeterince biriktirmiş olacağım.")',
    },
    {
      id: "103-listen-3",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He will have read the book by tomorrow.",
      answer: "He will have read the book by tomorrow.",
      acceptedAnswers: [
        "He will have read the book by tomorrow.",
        "He will have read the book by tomorrow",
        "He'll have read the book by tomorrow.",
        "He'll have read the book by tomorrow",
      ],
      explanation:
        'Duyulan cümle: **He will have read the book by tomorrow.** ("Yarına kadar kitabı okumuş olacak.")',
    },
    {
      id: "103-listen-4",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She will have worked here for ten years by next month.",
      answer: "She will have worked here for ten years by next month.",
      acceptedAnswers: [
        "She will have worked here for ten years by next month.",
        "She will have worked here for ten years by next month",
        "She'll have worked here for ten years by next month.",
        "She'll have worked here for ten years by next month",
      ],
      explanation:
        'Duyulan cümle: **She will have worked here for ten years by next month.** ("Gelecek ay on yılı doldurmuş olacak.")',
    },
  ],
  test: [
    {
      id: "test-103-mc-1",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ enough by December.** ("Aralığa kadar yeterince biriktirmiş olacağım.")',
      options: [
        "will have saving",
        "will have save",
        "will have saved",
        "wills have saved",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cevap **will have saved**: I will have saved enough by December. (by + ay)",
      speakText: "I will have saved enough by December.",
    },
    {
      id: "test-103-mc-2",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By 2030, most people will have switched to electric cars.",
        "By 2030, most people wills have switched to electric cars.",
        "She will have worked here for ten years by next month.",
        "By 2030, most people will has switched to electric cars.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **By 2030, most people will have switched to electric cars.** (tahmin)",
    },
    {
      id: "test-103-mc-3",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ we land, they will have closed.** ("İndiğimizde kapanmış olacaklar.")',
      options: ["By an time", "By the time"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **By the time**: By the time we land, they will have closed. (by the time)",
      speakText: "By the time we land, they will have closed.",
    },
    {
      id: "test-103-mc-4",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"İndiğimizde kapanmış olacaklar." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "By the time we land, they will have close.",
        "By the time we land, they will have closing.",
        "By an time we land, they will have closed.",
        "By the time we land, they will have closed.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **By the time we land, they will have closed.** (by the time)",
    },
    {
      id: "test-103-mc-5",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"Cumaya kadar bitirmiş olmayacağız." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We won't have finish by Friday.",
        "We won't have finished by Friday.",
        "He will have read the book by tomorrow.",
        "We won't have finishing by Friday.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **We won't have finished by Friday.** (olumsuz)",
    },
    {
      id: "test-103-mc-6",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        '"Yarına kadar kitabı okumuş olacak." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He wills have read the book by tomorrow.",
        "She will have worked here for ten years by next month.",
        "He will has read the book by tomorrow.",
        "He will have read the book by tomorrow.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **He will have read the book by tomorrow.** (tamamlanmış iş)",
    },
    {
      id: "test-103-mc-7",
      subtopicId: "103-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She will have worked here _____ by next month.** ("Gelecek ay on yılı doldurmuş olacak.")',
      options: [
        "for ten years",
        "for ten year",
        "since ten years",
        "for ten yeares",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **for ten years**: She will have worked here for ten years by next month. (süre + by)",
      speakText: "She will have worked here for ten years by next month.",
    },
    {
      id: "test-103-fb-1",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (read) the book by tomorrow.** ("Yarına kadar kitabı okumuş olacak.")',
      answer: "will have read",
      acceptedAnswers: ["will have read"],
      explanation:
        "Doğru cevap **will have read**: He will have read the book by tomorrow. (tamamlanmış iş)",
      speakText: "He will have read the book by tomorrow.",
    },
    {
      id: "test-103-fb-2",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She will have worked here _____ by next month.** ("Gelecek ay on yılı doldurmuş olacak.")',
      answer: "for ten years",
      acceptedAnswers: ["for ten years"],
      explanation:
        "Doğru cevap **for ten years**: She will have worked here for ten years by next month. (süre + by)",
      speakText: "She will have worked here for ten years by next month.",
    },
    {
      id: "test-103-fb-3",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By the time we land, they _____ (close).** ("İndiğimizde kapanmış olacaklar.")',
      answer: "will have closed",
      acceptedAnswers: ["will have closed"],
      explanation:
        "Doğru cevap **will have closed**: By the time we land, they will have closed. (by the time)",
      speakText: "By the time we land, they will have closed.",
    },
    {
      id: "test-103-fb-4",
      subtopicId: "103-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **By 2030, most people _____ to electric cars.** ("2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak.")',
      answer: "will have switched",
      acceptedAnswers: ["will have switched"],
      explanation:
        "Doğru cevap **will have switched**: By 2030, most people will have switched to electric cars. (tahmin)",
      speakText: "By 2030, most people will have switched to electric cars.",
    },
    {
      id: "test-103-tf-1",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"He wills have read the book by tomorrow." cümlesi ("Yarına kadar kitabı okumuş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **wills have read** yerine **will have read** gelmeli: He will have read the book by tomorrow.",
    },
    {
      id: "test-103-tf-2",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"By 2030, most people will have switched to electric cars." cümlesi ("2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **By 2030, most people will have switched to electric cars.** (tahmin)",
      speakText: "By 2030, most people will have switched to electric cars.",
    },
    {
      id: "test-103-tf-3",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"We won\'t have finish by Friday." cümlesi ("Cumaya kadar bitirmiş olmayacağız.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **won't have finish** yerine **won't have finished** gelmeli: We won't have finished by Friday.",
    },
    {
      id: "test-103-tf-4",
      subtopicId: "103-1",
      type: "true_false",
      prompt:
        '"He will have read the book by tomorrow." cümlesi ("Yarına kadar kitabı okumuş olacak.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He will have read the book by tomorrow.** (tamamlanmış iş)",
      speakText: "He will have read the book by tomorrow.",
    },
    {
      id: "test-103-listen-1",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "By the time we land, they will have closed.",
      answer: "By the time we land, they will have closed.",
      acceptedAnswers: [
        "By the time we land, they will have closed.",
        "By the time we land they will have closed.",
        "By the time we land, they will have closed",
        "By the time we land, they'll have closed.",
        "By the time we land they'll have closed.",
        "By the time we land, they'll have closed",
      ],
      explanation:
        'Duyulan cümle: **By the time we land, they will have closed.** ("İndiğimizde kapanmış olacaklar.")',
    },
    {
      id: "test-103-listen-2",
      subtopicId: "103-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "By 2030, most people will have switched to electric cars.",
      answer: "By 2030, most people will have switched to electric cars.",
      acceptedAnswers: [
        "By 2030, most people will have switched to electric cars.",
        "By 2030 most people will have switched to electric cars.",
        "By 2030, most people will have switched to electric cars",
      ],
      explanation:
        'Duyulan cümle: **By 2030, most people will have switched to electric cars.** ("2030\'a kadar çoğu insan elektrikli arabaya geçmiş olacak.")',
    },
  ],
};
