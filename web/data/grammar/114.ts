import type { TopicContent } from "@/data/grammar/types";

export const topicContent114: TopicContent = {
  topicId: "114",
  level: "B2",
  title: "Needn't Have ve Didn't Need To",
  titleEng: "Needn't Have vs Didn't Need To",
  titleEx: "Needn't Have, Didn't Need To",
  intro:
    "Bu iki yapı Türkçeye benzer çevrilir, ama gerçekte ne olduğunu farklı anlatır. **\\I needn't have cooked\\**: yemek yaptım, meğer gerek yokmuş. **\\I didn't need to cook\\**: gerek yoktu ve çoğu zaman yapmadım da. İlkinde emek boşa gitmiştir; ikincisinde ise yalnızca zorunluluğun olmadığı söylenir, işin yapılıp yapılmadığını bağlam belirler.",
  testIntro:
    "Bu test, **Needn't Have ve Didn't Need To** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **14 soru** var: **Çoktan Seçmeli** (6), **Boşluk Doldurma** (2), **Doğru / Yanlış** (4) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "114-1",
        title: "Needn't Have ve Didn't Need To",
        titleEn: "Needn't Have vs Didn't Need To",
        paragraphs: [
          "**\\Didn't need to\\** yapmak zorunda değildim (yapmadım veya yaptım, önemli değil): **\\I didn't need to cook — we ordered pizza.\\**",
          "**\\Needn't have\\** yaptım ama gereksizdi (pişmanlık): **\\I needn't have bought so much food.\\** (çok aldım, gerek yoktu)",
          "İkisi de «gerek yoktu» ama ikincisi gereksiz yapılmış eylemi vurgular.",
          "Aynı durumu iki yapıyla yorumla.",
        ],
        examplesTitle: "Needn't have / didn't need to",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I \\didn't need to\\ wake up early.",
            tr: "Erken kalkmak zorunda değildim.",
            note: "gerek yoktu",
          },
          {
            en: "I \\needn't have\\ woken up early.",
            tr: "Erken kalkmama gerek yoktu (yine de kalktım).",
            note: "gereksiz yaptım",
          },
          {
            en: "She \\didn't need to\\ pay; it \\was free\\.",
            tr: "Ödemek zorunda değildi; ücretsizdi.",
            note: "didn't need",
          },
          {
            en: "We \\needn't have taken\\ a taxi.",
            tr: "Taksi almamıza gerek yoktu.",
            note: "gereksiz harcama",
          },
          {
            en: "He \\didn't need to\\ ask permission.",
            tr: "İzin istemek zorunda değildi.",
            note: "zorunluluk yok",
          },
          {
            en: "You \\needn't have apologised\\.",
            tr: "Özür dilemene gerek yoktu.",
            note: "fazladan özür",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "114-mc-1",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"I needn\'t have woken up early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ödemek zorunda değildi; ücretsizdi.",
        "Erken kalkmama gerek yoktu (yine de kalktım).",
        "İzin istemek zorunda değildi.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru çeviri: **Erken kalkmama gerek yoktu (yine de kalktım).**",
      speakText: "I needn't have woken up early.",
    },
    {
      id: "114-mc-2",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"Özür dilemene gerek yoktu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You needn't have apologising.",
        "She didn't need to pay; it was free.",
        "You needn't have apologise.",
        "You needn't have apologised.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **You needn't have apologised.** (fazladan özür)",
    },
    {
      id: "114-mc-3",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She didn\'t need to pay; it _____.** ("Ödemek zorunda değildi; ücretsizdi.")',
      options: ["were free", "been free", "was free", "be free"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **was free**: She didn't need to pay; it was free. (didn't need)",
      speakText: "She didn't need to pay; it was free.",
    },
    {
      id: "114-mc-4",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ woken up early.** ("Erken kalkmama gerek yoktu (yine de kalktım).")',
      options: ["needn't is", "needn't has", "needn't have", "needn't having"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **needn't have**: I needn't have woken up early. (gereksiz yaptım)",
      speakText: "I needn't have woken up early.",
    },
    {
      id: "114-mc-5",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"She didn\'t need to pay; it was free." ifadesinin Türkçesi hangisidir?',
      options: [
        "Taksi almamıza gerek yoktu.",
        "Ödemek zorunda değildi; ücretsizdi.",
        "Erken kalkmama gerek yoktu (yine de kalktım).",
        "Özür dilemene gerek yoktu.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Ödemek zorunda değildi; ücretsizdi.**",
      speakText: "She didn't need to pay; it was free.",
    },
    {
      id: "114-mc-6",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We _____ a taxi.** ("Taksi almamıza gerek yoktu.")',
      options: [
        "needn't have take",
        "needn't have took",
        "needn't have taking",
        "needn't have taken",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **needn't have taken**: We needn't have taken a taxi. (gereksiz harcama)",
      speakText: "We needn't have taken a taxi.",
    },
    {
      id: "114-mc-7",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"We needn\'t have taken a taxi." ifadesinin Türkçesi hangisidir?',
      options: [
        "Erken kalkmak zorunda değildim.",
        "İzin istemek zorunda değildi.",
        "Ödemek zorunda değildi; ücretsizdi.",
        "Taksi almamıza gerek yoktu.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Taksi almamıza gerek yoktu.**",
      speakText: "We needn't have taken a taxi.",
    },
    {
      id: "114-mc-8",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"I didn\'t need to wake up early." ifadesinin Türkçesi hangisidir?',
      options: [
        "Taksi almamıza gerek yoktu.",
        "Özür dilemene gerek yoktu.",
        "Erken kalkmak zorunda değildim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Erken kalkmak zorunda değildim.**",
      speakText: "I didn't need to wake up early.",
    },
    {
      id: "114-mc-9",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt: '"You needn\'t have apologised." ifadesinin Türkçesi hangisidir?',
      options: [
        "Ödemek zorunda değildi; ücretsizdi.",
        "İzin istemek zorunda değildi.",
        "Özür dilemene gerek yoktu.",
        "Erken kalkmak zorunda değildim.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Özür dilemene gerek yoktu.**",
      speakText: "You needn't have apologised.",
    },
    {
      id: "114-mc-10",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She _____ pay; it was free.** ("Ödemek zorunda değildi; ücretsizdi.")',
      options: [
        "don't need to",
        "didn't need to",
        "didn't needs to",
        "doesn't need to",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cevap **didn't need to**: She didn't need to pay; it was free. (didn't need)",
      speakText: "She didn't need to pay; it was free.",
    },
    {
      id: "114-mc-11",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"Ödemek zorunda değildi; ücretsizdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She didn't need to pay; it were free.",
        "She didn't need to pay; it be free.",
        "She didn't needs to pay; it was free.",
        "She didn't need to pay; it was free.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cümle: **She didn't need to pay; it was free.** (didn't need)",
    },
    {
      id: "114-mc-12",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"He didn\'t need to ask permission." ifadesinin Türkçesi hangisidir?',
      options: [
        "Taksi almamıza gerek yoktu.",
        "Erken kalkmama gerek yoktu (yine de kalktım).",
        "İzin istemek zorunda değildi.",
        "Özür dilemene gerek yoktu.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İzin istemek zorunda değildi.**",
      speakText: "He didn't need to ask permission.",
    },
    {
      id: "114-mc-13",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"Erken kalkmak zorunda değildim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "You needn't have apologised.",
        "I doesn't need to wake up early.",
        "I didn't need to wake up early.",
        "I didn't needs to wake up early.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **I didn't need to wake up early.** (gerek yoktu)",
    },
  ],
  exercisesFillBlank: [
    {
      id: "114-fb-1",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **You _____ (apologise).** ("Özür dilemene gerek yoktu.")',
      answer: "needn't have apologised",
      acceptedAnswers: ["needn't have apologised", "need not have apologised"],
      explanation:
        "Doğru cevap **needn't have apologised**: You needn't have apologised. (fazladan özür)",
      speakText: "You needn't have apologised.",
    },
    {
      id: "114-fb-2",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She _____ (need) pay; it was free.** ("Ödemek zorunda değildi; ücretsizdi.")',
      answer: "didn't need to",
      acceptedAnswers: ["didn't need to", "did not need to"],
      explanation:
        "Doğru cevap **didn't need to**: She didn't need to pay; it was free. (didn't need)",
      speakText: "She didn't need to pay; it was free.",
    },
    {
      id: "114-fb-3",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ woken up early.** ("Erken kalkmama gerek yoktu (yine de kalktım).")',
      answer: "needn't have",
      acceptedAnswers: ["needn't have", "need not have"],
      explanation:
        "Doğru cevap **needn't have**: I needn't have woken up early. (gereksiz yaptım)",
      speakText: "I needn't have woken up early.",
    },
    {
      id: "114-fb-4",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She didn\'t need to pay; it _____.** ("Ödemek zorunda değildi; ücretsizdi.")',
      answer: "was free",
      acceptedAnswers: ["was free"],
      explanation:
        "Doğru cevap **was free**: She didn't need to pay; it was free. (didn't need)",
      speakText: "She didn't need to pay; it was free.",
    },
    {
      id: "114-fb-5",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ (need) wake up early.** ("Erken kalkmak zorunda değildim.")',
      answer: "didn't need to",
      acceptedAnswers: ["didn't need to", "did not need to"],
      explanation:
        "Doğru cevap **didn't need to**: I didn't need to wake up early. (gerek yoktu)",
      speakText: "I didn't need to wake up early.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "114-tf-1",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"We needn\'t have took a taxi." cümlesi ("Taksi almamıza gerek yoktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needn't have took** yerine **needn't have taken** gelmeli: We needn't have taken a taxi.",
    },
    {
      id: "114-tf-2",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"You needn\'t have apologise." cümlesi ("Özür dilemene gerek yoktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needn't have apologise** yerine **needn't have apologised** gelmeli: You needn't have apologised.",
    },
    {
      id: "114-tf-3",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"He didn\'t need to ask permission." cümlesi ("İzin istemek zorunda değildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He didn't need to ask permission.** (zorunluluk yok)",
      speakText: "He didn't need to ask permission.",
    },
    {
      id: "114-tf-4",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"He doesn\'t need to ask permission." cümlesi ("İzin istemek zorunda değildi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't need to** yerine **didn't need to** gelmeli: He didn't need to ask permission.",
    },
    {
      id: "114-tf-5",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"We needn\'t have taken a taxi." cümlesi ("Taksi almamıza gerek yoktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **We needn't have taken a taxi.** (gereksiz harcama)",
      speakText: "We needn't have taken a taxi.",
    },
    {
      id: "114-tf-6",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"I needn\'t have woken up early." cümlesi ("Erken kalkmama gerek yoktu (yine de kalktım).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I needn't have woken up early.** (gereksiz yaptım)",
      speakText: "I needn't have woken up early.",
    },
    {
      id: "114-tf-7",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"I needn\'t has woken up early." cümlesi ("Erken kalkmama gerek yoktu (yine de kalktım).") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **needn't has** yerine **needn't have** gelmeli: I needn't have woken up early.",
    },
    {
      id: "114-tf-8",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"I doesn\'t need to wake up early." cümlesi ("Erken kalkmak zorunda değildim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **doesn't need to** yerine **didn't need to** gelmeli: I didn't need to wake up early.",
    },
  ],
  exercisesMatching: [
    {
      id: "114-match-1",
      subtopicId: "114-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
      ],
    },
    {
      id: "114-match-2",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
      ],
    },
    {
      id: "114-match-3",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
      ],
    },
    {
      id: "114-match-4",
      subtopicId: "114-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
      ],
    },
    {
      id: "114-match-5",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
      ],
    },
    {
      id: "114-match-6",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
      ],
    },
    {
      id: "114-match-7",
      subtopicId: "114-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
      ],
    },
    {
      id: "114-match-8",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
      ],
    },
    {
      id: "114-match-9",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
      ],
    },
    {
      id: "114-match-10",
      subtopicId: "114-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
      ],
    },
    {
      id: "114-match-11",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
      ],
    },
    {
      id: "114-match-12",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
      ],
    },
    {
      id: "114-match-13",
      subtopicId: "114-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "He didn't need to ask permission.",
          right: "İzin istemek zorunda değildi.",
        },
      ],
    },
    {
      id: "114-match-14",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "I didn't need to wake up early.",
          right: "Erken kalkmak zorunda değildim.",
        },
      ],
    },
    {
      id: "114-match-15",
      subtopicId: "114-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She didn't need to pay; it was free.",
          right: "Ödemek zorunda değildi; ücretsizdi.",
        },
        {
          left: "We needn't have taken a taxi.",
          right: "Taksi almamıza gerek yoktu.",
        },
        {
          left: "You needn't have apologised.",
          right: "Özür dilemene gerek yoktu.",
        },
        {
          left: "I needn't have woken up early.",
          right: "Erken kalkmama gerek yoktu (yine de kalktım).",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "114-listen-1",
      subtopicId: "114-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "She didn't need to pay; it was free.",
      answer: "She didn't need to pay; it was free.",
      acceptedAnswers: [
        "She didn't need to pay; it was free.",
        "She didn't need to pay it was free.",
        "She didn't need to pay; it was free",
        "She did not need to pay; it was free.",
        "She did not need to pay it was free.",
        "She did not need to pay; it was free",
      ],
      explanation:
        'Duyulan cümle: **She didn\'t need to pay; it was free.** ("Ödemek zorunda değildi; ücretsizdi.")',
    },
    {
      id: "114-listen-2",
      subtopicId: "114-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I needn't have woken up early.",
      answer: "I needn't have woken up early.",
      acceptedAnswers: [
        "I needn't have woken up early.",
        "I needn't have woken up early",
        "I need not have woken up early.",
        "I need not have woken up early",
      ],
      explanation:
        'Duyulan cümle: **I needn\'t have woken up early.** ("Erken kalkmama gerek yoktu (yine de kalktım).")',
    },
    {
      id: "114-listen-3",
      subtopicId: "114-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "You needn't have apologised.",
      answer: "You needn't have apologised.",
      acceptedAnswers: [
        "You needn't have apologised.",
        "You needn't have apologised",
        "You need not have apologised.",
        "You need not have apologised",
      ],
      explanation:
        'Duyulan cümle: **You needn\'t have apologised.** ("Özür dilemene gerek yoktu.")',
    },
    {
      id: "114-listen-4",
      subtopicId: "114-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I didn't need to wake up early.",
      answer: "I didn't need to wake up early.",
      acceptedAnswers: [
        "I didn't need to wake up early.",
        "I didn't need to wake up early",
        "I did not need to wake up early.",
        "I did not need to wake up early",
      ],
      explanation:
        'Duyulan cümle: **I didn\'t need to wake up early.** ("Erken kalkmak zorunda değildim.")',
    },
  ],
  test: [
    {
      id: "test-114-mc-1",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"Taksi almamıza gerek yoktu." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We needn't have take a taxi.",
        "We needn't have taken a taxi.",
        "We needn't have took a taxi.",
        "He didn't need to ask permission.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **We needn't have taken a taxi.** (gereksiz harcama)",
    },
    {
      id: "test-114-mc-2",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **You _____.** ("Özür dilemene gerek yoktu.")',
      options: [
        "needn't have apologised",
        "needn't has apologised",
        "needn't have apologise",
        "needn't have apologising",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **needn't have apologised**: You needn't have apologised. (fazladan özür)",
      speakText: "You needn't have apologised.",
    },
    {
      id: "test-114-mc-3",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"İzin istemek zorunda değildi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He didn't need to ask permission.",
        "You needn't have apologised.",
        "He doesn't need to ask permission.",
        "He didn't needs to ask permission.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **He didn't need to ask permission.** (zorunluluk yok)",
    },
    {
      id: "test-114-mc-4",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ ask permission.** ("İzin istemek zorunda değildi.")',
      options: [
        "didn't need to",
        "doesn't need to",
        "don't need to",
        "didn't needs to",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cevap **didn't need to**: He didn't need to ask permission. (zorunluluk yok)",
      speakText: "He didn't need to ask permission.",
    },
    {
      id: "test-114-mc-5",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        '"Erken kalkmama gerek yoktu (yine de kalktım)." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He didn't need to ask permission.",
        "I needn't have woken up early.",
        "I needn't has woken up early.",
        "I needn't having woken up early.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **I needn't have woken up early.** (gereksiz yaptım)",
    },
    {
      id: "test-114-mc-6",
      subtopicId: "114-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ wake up early.** ("Erken kalkmak zorunda değildim.")',
      options: [
        "doesn't need to",
        "didn't needs to",
        "don't need to",
        "didn't need to",
      ],
      correctIndex: 3,
      explanation:
        "Doğru cevap **didn't need to**: I didn't need to wake up early. (gerek yoktu)",
      speakText: "I didn't need to wake up early.",
    },
    {
      id: "test-114-fb-1",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We _____ (take) a taxi.** ("Taksi almamıza gerek yoktu.")',
      answer: "needn't have taken",
      acceptedAnswers: ["needn't have taken", "need not have taken"],
      explanation:
        "Doğru cevap **needn't have taken**: We needn't have taken a taxi. (gereksiz harcama)",
      speakText: "We needn't have taken a taxi.",
    },
    {
      id: "test-114-fb-2",
      subtopicId: "114-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (need) ask permission.** ("İzin istemek zorunda değildi.")',
      answer: "didn't need to",
      acceptedAnswers: ["didn't need to", "did not need to"],
      explanation:
        "Doğru cevap **didn't need to**: He didn't need to ask permission. (zorunluluk yok)",
      speakText: "He didn't need to ask permission.",
    },
    {
      id: "test-114-tf-1",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"You needn\'t have apologised." cümlesi ("Özür dilemene gerek yoktu.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **You needn't have apologised.** (fazladan özür)",
      speakText: "You needn't have apologised.",
    },
    {
      id: "test-114-tf-2",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"She didn\'t need to pay; it was free." cümlesi ("Ödemek zorunda değildi; ücretsizdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She didn't need to pay; it was free.** (didn't need)",
      speakText: "She didn't need to pay; it was free.",
    },
    {
      id: "test-114-tf-3",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"She didn\'t need to pay; it were free." cümlesi ("Ödemek zorunda değildi; ücretsizdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **were free** yerine **was free** gelmeli: She didn't need to pay; it was free.",
    },
    {
      id: "test-114-tf-4",
      subtopicId: "114-1",
      type: "true_false",
      prompt:
        '"I didn\'t need to wake up early." cümlesi ("Erken kalkmak zorunda değildim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I didn't need to wake up early.** (gerek yoktu)",
      speakText: "I didn't need to wake up early.",
    },
    {
      id: "test-114-listen-1",
      subtopicId: "114-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We needn't have taken a taxi.",
      answer: "We needn't have taken a taxi.",
      acceptedAnswers: [
        "We needn't have taken a taxi.",
        "We needn't have taken a taxi",
        "We need not have taken a taxi.",
        "We need not have taken a taxi",
      ],
      explanation:
        'Duyulan cümle: **We needn\'t have taken a taxi.** ("Taksi almamıza gerek yoktu.")',
    },
    {
      id: "test-114-listen-2",
      subtopicId: "114-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He didn't need to ask permission.",
      answer: "He didn't need to ask permission.",
      acceptedAnswers: [
        "He didn't need to ask permission.",
        "He didn't need to ask permission",
        "He did not need to ask permission.",
        "He did not need to ask permission",
      ],
      explanation:
        'Duyulan cümle: **He didn\'t need to ask permission.** ("İzin istemek zorunda değildi.")',
    },
  ],
};
