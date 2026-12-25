import type { TopicContent } from "@/data/grammar/types";

export const topicContent160: TopicContent = {
  topicId: "160",
  level: "C1",
  title: "Kısaltılmış Zarf Cümlecikleri",
  titleEng: "Reduced Adverbial Clauses",
  titleEx: "While Walking, If Asked, Reduced Adverbials",
  intro:
    "Zarf cümleciğinin öznesi ana cümleninkiyle aynıysa özne ve **\\be\\** atılabilir: **\\While I was walking home\\** yerine **\\While walking home\\**, **\\If you are asked\\** yerine **\\If asked\\** denir. **\\When, while, if, although, once, unless\\** bu kısaltmaya uygundur: **\\Although tired, she kept working.\\** Etken anlam **\\-ing\\**, edilgen anlam **V3** ile verilir. Özneler farklıysa kısaltma yapılmaz.",
  testIntro:
    "Bu test, **Kısaltılmış Zarf Cümlecikleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "160-1",
        title: "Kısaltılmış Zarf Cümlecikleri",
        titleEn: "Reduced Adverbial Clauses",
        paragraphs: [
          "**Kısaltılmış Zarf Cümlecikleri** **\\While Walking\\**, **\\If Asked\\**, **\\Reduced Adverbials\\** zaman, neden, sonuç ve taviz ilişkisini yan cümlede gösterir.",
          "**\\While Walking\\** / **\\If Asked\\** kısaltılmış zarf cümlecikleridir. **\\Reduced Adverbials\\** bağlaç düşürür.",
          "**\\Concession\\**, **\\Purpose\\**, **\\Result Clauses\\** farklı bağlaçlarla gelir; anlam kayması için biçime dikkat et.",
          "Ana cümleye iki zarf cümleciği ekle: biri **\\While Walking\\**, biri **\\Purpose\\**.",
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
            en: "\\While walking\\ home, I noticed the streetlights were out.",
            tr: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
            note: "While Walking",
          },
          {
            en: "She tripped \\while walking\\ on the icy pavement.",
            tr: "Buzlu kaldırımda yürürken tökezledi.",
            note: "While Walking",
          },
          {
            en: "\\If asked\\, I would support the new policy.",
            tr: "Sorulursa yeni politikayı desteklerdim.",
            note: "If Asked",
          },
          {
            en: "\\If asked\\ directly, most staff prefer flexible hours.",
            tr: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
            note: "If Asked",
          },
          {
            en: "When finished, the report must be filed.",
            tr: "Bitince rapor arşivlenmeli.",
            note: "reduced when-clause",
          },
          {
            en: "Though tired, she kept working.",
            tr: "Yorgun olmasına rağmen çalışmaya devam etti.",
            note: "Reduced Adverbials",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "160-mc-1",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"While walking home, I noticed the streetlights were out." ifadesinin Türkçesi hangisidir?',
      options: [
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Buzlu kaldırımda yürürken tökezledi.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Eve yürürken sokak lambalarının söndüğünü fark ettim.**",
      speakText: "While walking home, I noticed the streetlights were out.",
    },
    {
      id: "160-mc-2",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **When _____, the report must be filed.** ("Bitince rapor arşivlenmeli.")',
      options: ["finishing", "finish", "finished"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **finished**: When finished, the report must be filed. (reduced when-clause)",
      speakText: "When finished, the report must be filed.",
    },
    {
      id: "160-mc-3",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Bitince rapor arşivlenmeli." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "When finished, the report must be filed.",
        "When finishing, the report must be filed.",
        "If asked directly, most staff prefer flexible hours.",
        "When finish, the report must be filed.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **When finished, the report must be filed.** (reduced when-clause)",
    },
    {
      id: "160-mc-4",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Though tired, she kept working." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bitince rapor arşivlenmeli.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Yorgun olmasına rağmen çalışmaya devam etti.**",
      speakText: "Though tired, she kept working.",
    },
    {
      id: "160-mc-5",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"If asked directly, most staff prefer flexible hours." ifadesinin Türkçesi hangisidir?',
      options: [
        "Buzlu kaldırımda yürürken tökezledi.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.**",
      speakText: "If asked directly, most staff prefer flexible hours.",
    },
    {
      id: "160-mc-6",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"When finished, the report must be filed." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bitince rapor arşivlenmeli.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Bitince rapor arşivlenmeli.**",
      speakText: "When finished, the report must be filed.",
    },
    {
      id: "160-mc-7",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"She tripped while walking on the icy pavement." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yorgun olmasına rağmen çalışmaya devam etti.",
        "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        "Buzlu kaldırımda yürürken tökezledi.",
        "Bitince rapor arşivlenmeli.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Buzlu kaldırımda yürürken tökezledi.**",
      speakText: "She tripped while walking on the icy pavement.",
    },
    {
      id: "160-mc-8",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ directly, most staff prefer flexible hours.** ("Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.")',
      options: ["If ask", "If asking", "If asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **If asked**: If asked directly, most staff prefer flexible hours. (If Asked)",
      speakText: "If asked directly, most staff prefer flexible hours.",
    },
    {
      id: "160-mc-9",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____, I would support the new policy.** ("Sorulursa yeni politikayı desteklerdim.")',
      options: ["If ask", "If asking", "If asked"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **If asked**: If asked, I would support the new policy. (If Asked)",
      speakText: "If asked, I would support the new policy.",
    },
    {
      id: "160-mc-10",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"If asked, I would support the new policy." ifadesinin Türkçesi hangisidir?',
      options: [
        "Bitince rapor arşivlenmeli.",
        "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        "Sorulursa yeni politikayı desteklerdim.",
        "Yorgun olmasına rağmen çalışmaya devam etti.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Sorulursa yeni politikayı desteklerdim.**",
      speakText: "If asked, I would support the new policy.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "160-fb-1",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Though tired, she _____ (keep) working.** ("Yorgun olmasına rağmen çalışmaya devam etti.")',
      answer: "kept",
      acceptedAnswers: ["kept"],
      explanation:
        "Doğru cevap **kept**: Though tired, she kept working. (Reduced Adverbials)",
      speakText: "Though tired, she kept working.",
    },
    {
      id: "160-fb-2",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **When _____ (finish), the report must be filed.** ("Bitince rapor arşivlenmeli.")',
      answer: "finished",
      acceptedAnswers: ["finished"],
      explanation:
        "Doğru cevap **finished**: When finished, the report must be filed. (reduced when-clause)",
      speakText: "When finished, the report must be filed.",
    },
    {
      id: "160-fb-3",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She tripped _____ (walk) on the icy pavement.** ("Buzlu kaldırımda yürürken tökezledi.")',
      answer: "while walking",
      acceptedAnswers: ["while walking"],
      explanation:
        "Doğru cevap **while walking**: She tripped while walking on the icy pavement. (While Walking)",
      speakText: "She tripped while walking on the icy pavement.",
    },
    {
      id: "160-fb-4",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (walk) home, I noticed the streetlights were out.** ("Eve yürürken sokak lambalarının söndüğünü fark ettim.")',
      answer: "While walking",
      acceptedAnswers: ["While walking"],
      explanation:
        "Doğru cevap **While walking**: While walking home, I noticed the streetlights were out. (While Walking)",
      speakText: "While walking home, I noticed the streetlights were out.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "160-tf-1",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"When finished, the report must be filed." cümlesi ("Bitince rapor arşivlenmeli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **When finished, the report must be filed.** (reduced when-clause)",
      speakText: "When finished, the report must be filed.",
    },
    {
      id: "160-tf-2",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"She tripped while walking on the icy pavement." cümlesi ("Buzlu kaldırımda yürürken tökezledi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She tripped while walking on the icy pavement.** (While Walking)",
      speakText: "She tripped while walking on the icy pavement.",
    },
    {
      id: "160-tf-3",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asking directly, most staff prefer flexible hours." cümlesi ("Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If asking** yerine **If asked** gelmeli: If asked directly, most staff prefer flexible hours.",
    },
    {
      id: "160-tf-4",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Though tired, she kept working." cümlesi ("Yorgun olmasına rağmen çalışmaya devam etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Though tired, she kept working.** (Reduced Adverbials)",
      speakText: "Though tired, she kept working.",
    },
    {
      id: "160-tf-5",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked directly, most staff prefer flexible hours." cümlesi ("Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If asked directly, most staff prefer flexible hours.** (If Asked)",
      speakText: "If asked directly, most staff prefer flexible hours.",
    },
    {
      id: "160-tf-6",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"Though tired, she keeped working." cümlesi ("Yorgun olmasına rağmen çalışmaya devam etti.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **keeped** yerine **kept** gelmeli: Though tired, she kept working.",
    },
    {
      id: "160-tf-7",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"While walking home, I noticed the streetlights were out." cümlesi ("Eve yürürken sokak lambalarının söndüğünü fark ettim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **While walking home, I noticed the streetlights were out.** (While Walking)",
      speakText: "While walking home, I noticed the streetlights were out.",
    },
  ],
  exercisesMatching: [
    {
      id: "160-match-1",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
      ],
    },
    {
      id: "160-match-2",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
      ],
    },
    {
      id: "160-match-3",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
      ],
    },
    {
      id: "160-match-4",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
      ],
    },
    {
      id: "160-match-5",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
      ],
    },
    {
      id: "160-match-6",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
      ],
    },
    {
      id: "160-match-7",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
      ],
    },
    {
      id: "160-match-8",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
      ],
    },
    {
      id: "160-match-9",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
      ],
    },
    {
      id: "160-match-10",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
      ],
    },
    {
      id: "160-match-11",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
      ],
    },
    {
      id: "160-match-12",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
      ],
    },
    {
      id: "160-match-13",
      subtopicId: "160-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "When finished, the report must be filed.",
          right: "Bitince rapor arşivlenmeli.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
      ],
    },
    {
      id: "160-match-14",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
        {
          left: "If asked directly, most staff prefer flexible hours.",
          right: "Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.",
        },
      ],
    },
    {
      id: "160-match-15",
      subtopicId: "160-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "If asked, I would support the new policy.",
          right: "Sorulursa yeni politikayı desteklerdim.",
        },
        {
          left: "Though tired, she kept working.",
          right: "Yorgun olmasına rağmen çalışmaya devam etti.",
        },
        {
          left: "While walking home, I noticed the streetlights were out.",
          right: "Eve yürürken sokak lambalarının söndüğünü fark ettim.",
        },
        {
          left: "She tripped while walking on the icy pavement.",
          right: "Buzlu kaldırımda yürürken tökezledi.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "160-listen-1",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "While walking home, I noticed the streetlights were out.",
      answer: "While walking home, I noticed the streetlights were out.",
      acceptedAnswers: [
        "While walking home, I noticed the streetlights were out.",
        "While walking home I noticed the streetlights were out.",
        "While walking home, I noticed the streetlights were out",
      ],
      explanation:
        'Duyulan cümle: **While walking home, I noticed the streetlights were out.** ("Eve yürürken sokak lambalarının söndüğünü fark ettim.")',
    },
    {
      id: "160-listen-2",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "When finished, the report must be filed.",
      answer: "When finished, the report must be filed.",
      acceptedAnswers: [
        "When finished, the report must be filed.",
        "When finished the report must be filed.",
        "When finished, the report must be filed",
      ],
      explanation:
        'Duyulan cümle: **When finished, the report must be filed.** ("Bitince rapor arşivlenmeli.")',
    },
    {
      id: "160-listen-3",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "If asked directly, most staff prefer flexible hours.",
      answer: "If asked directly, most staff prefer flexible hours.",
      acceptedAnswers: [
        "If asked directly, most staff prefer flexible hours.",
        "If asked directly most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours",
      ],
      explanation:
        'Duyulan cümle: **If asked directly, most staff prefer flexible hours.** ("Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.")',
    },
    {
      id: "160-listen-4",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Though tired, she kept working.",
      answer: "Though tired, she kept working.",
      acceptedAnswers: [
        "Though tired, she kept working.",
        "Though tired she kept working.",
        "Though tired, she kept working",
      ],
      explanation:
        'Duyulan cümle: **Though tired, she kept working.** ("Yorgun olmasına rağmen çalışmaya devam etti.")',
    },
  ],
  test: [
    {
      id: "test-160-mc-1",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Though tired, she _____ working.** ("Yorgun olmasına rağmen çalışmaya devam etti.")',
      options: ["keeped", "kept", "keeping", "keep"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **kept**: Though tired, she kept working. (Reduced Adverbials)",
      speakText: "Though tired, she kept working.",
    },
    {
      id: "test-160-mc-2",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Sorulursa yeni politikayı desteklerdim." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If asked, I would support the new policy.",
        "If asking, I would support the new policy.",
        "Though tired, she kept working.",
        "If ask, I would support the new policy.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **If asked, I would support the new policy.** (If Asked)",
    },
    {
      id: "test-160-mc-3",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Yorgun olmasına rağmen çalışmaya devam etti." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If asked directly, most staff prefer flexible hours.",
        "Though tired, she kept working.",
        "Though tired, she keeped working.",
        "Though tired, she keeping working.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Though tired, she kept working.** (Reduced Adverbials)",
    },
    {
      id: "test-160-mc-4",
      subtopicId: "160-1",
      type: "multiple_choice",
      prompt:
        '"Doğrudan sorulursa çoğu personel esnek saatleri tercih eder." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "If asking directly, most staff prefer flexible hours.",
        "If asked directly, most staff prefer flexible hours.",
        "If ask directly, most staff prefer flexible hours.",
        "When finished, the report must be filed.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **If asked directly, most staff prefer flexible hours.** (If Asked)",
    },
    {
      id: "test-160-fb-1",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (ask) directly, most staff prefer flexible hours.** ("Doğrudan sorulursa çoğu personel esnek saatleri tercih eder.")',
      answer: "If asked",
      acceptedAnswers: ["If asked"],
      explanation:
        "Doğru cevap **If asked**: If asked directly, most staff prefer flexible hours. (If Asked)",
      speakText: "If asked directly, most staff prefer flexible hours.",
    },
    {
      id: "test-160-fb-2",
      subtopicId: "160-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **_____ (ask), I would support the new policy.** ("Sorulursa yeni politikayı desteklerdim.")',
      answer: "If asked",
      acceptedAnswers: ["If asked"],
      explanation:
        "Doğru cevap **If asked**: If asked, I would support the new policy. (If Asked)",
      speakText: "If asked, I would support the new policy.",
    },
    {
      id: "test-160-tf-1",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asked, I would support the new policy." cümlesi ("Sorulursa yeni politikayı desteklerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **If asked, I would support the new policy.** (If Asked)",
      speakText: "If asked, I would support the new policy.",
    },
    {
      id: "test-160-tf-2",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"When finishing, the report must be filed." cümlesi ("Bitince rapor arşivlenmeli.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **finishing** yerine **finished** gelmeli: When finished, the report must be filed.",
    },
    {
      id: "test-160-tf-3",
      subtopicId: "160-1",
      type: "true_false",
      prompt:
        '"If asking, I would support the new policy." cümlesi ("Sorulursa yeni politikayı desteklerdim.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **If asking** yerine **If asked** gelmeli: If asked, I would support the new policy.",
    },
    {
      id: "test-160-listen-1",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "If asked, I would support the new policy.",
      answer: "If asked, I would support the new policy.",
      acceptedAnswers: [
        "If asked, I would support the new policy.",
        "If asked I would support the new policy.",
        "If asked, I would support the new policy",
        "If asked, I'd support the new policy.",
        "If asked I'd support the new policy.",
        "If asked, I'd support the new policy",
      ],
      explanation:
        'Duyulan cümle: **If asked, I would support the new policy.** ("Sorulursa yeni politikayı desteklerdim.")',
    },
    {
      id: "test-160-listen-2",
      subtopicId: "160-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She tripped while walking on the icy pavement.",
      answer: "She tripped while walking on the icy pavement.",
      acceptedAnswers: [
        "She tripped while walking on the icy pavement.",
        "She tripped while walking on the icy pavement",
      ],
      explanation:
        'Duyulan cümle: **She tripped while walking on the icy pavement.** ("Buzlu kaldırımda yürürken tökezledi.")',
    },
  ],
};
