import type { TopicContent } from "@/data/grammar/types";

export const topicContent140: TopicContent = {
  topicId: "140",
  level: "B2",
  title: "İleri Bağlayıcı İfadeler",
  titleEng: "Advanced Linking Words",
  titleEx: "Nevertheless, Moreover, Conversely, Hence",
  intro:
    "İleri bağlayıcılar düşünceler arasındaki ilişkiyi daha kesin çizer. **\\Nevertheless\\** «yine de», **\\moreover\\** «dahası», **\\conversely\\** «tersine», **\\hence\\** ise «bu nedenle» anlamı verir. **\\Hence\\** ardından cümle kurulmadan yalnızca isim de gelebilir: **\\He grew up in Paris, hence his accent.\\** Cümleleri virgülle değil, nokta ya da noktalı virgülle ayırırlar; akademik ve resmî yazının vazgeçilmezleridir.",
  testIntro:
    "Bu test, **İleri Bağlayıcı İfadeler** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **8 soru** var: **Çoktan Seçmeli** (2), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "140-1",
        title: "İleri Bağlayıcı İfadeler",
        titleEn: "Advanced Linking Words",
        paragraphs: [
          "**İleri Bağlayıcı İfadeler** **\\Nevertheless\\**, **\\Moreover\\**, **\\Conversely\\**, **\\Hence\\** paragraf ve konuşma geçişlerini yönetir; dinleyiciyi yeni bilgiye taşır.",
          "**\\Anyway\\** ve **\\Besides\\** konu değiştirir veya ekler. **\\In Conclusion\\** yazılı kapanış sağlar. **\\Mind You\\** uyarı ekler.",
          "**\\Nevertheless\\** / **\\Moreover\\** / **\\Conversely\\** / **\\Hence\\** argüman akışını netleştirir. **\\Cohesion\\** ve **\\Coherence\\** zamir ve tekrar zinciriyle sağlanır.",
          "İki paragraf yaz: girişte **\\Nevertheless\\**, sonuçta **\\Hence\\** kullan.",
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
            en: "It was expensive. \\Nevertheless\\, we bought it.",
            tr: "Pahalıydı. Buna rağmen satın aldık.",
            note: "zıtlık",
          },
          {
            en: "She is talented. \\Moreover\\, she works hard.",
            tr: "Yetenekli. Üstelik çok çalışıyor.",
            note: "ek argüman",
          },
          {
            en: "Urban life is noisy. \\Conversely\\, villages are quiet.",
            tr: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
            note: "karşıt yön",
          },
          {
            en: "Demand rose; \\hence\\ the price increase.",
            tr: "Talep arttı; bu yüzden fiyat yükseldi.",
            note: "resmî sonuç",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "140-mc-1",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Demand rose; hence the price increase." ifadesinin Türkçesi hangisidir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Talep arttı; bu yüzden fiyat yükseldi.**",
      speakText: "Demand rose; hence the price increase.",
    },
    {
      id: "140-mc-2",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"She is talented. Moreover, she works hard." ifadesinin Türkçesi hangisidir?',
      options: [
        "Yetenekli. Üstelik çok çalışıyor.",
        "Pahalıydı. Buna rağmen satın aldık.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Talep arttı; bu yüzden fiyat yükseldi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Yetenekli. Üstelik çok çalışıyor.**",
      speakText: "She is talented. Moreover, she works hard.",
    },
    {
      id: "140-mc-3",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"It was expensive. Nevertheless, we bought it." ifadesinin Türkçesi hangisidir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Pahalıydı. Buna rağmen satın aldık.**",
      speakText: "It was expensive. Nevertheless, we bought it.",
    },
    {
      id: "140-mc-4",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." ifadesinin Türkçesi hangisidir?',
      options: [
        "Talep arttı; bu yüzden fiyat yükseldi.",
        "Yetenekli. Üstelik çok çalışıyor.",
        "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        "Pahalıydı. Buna rağmen satın aldık.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Şehir hayatı gürültülü. Aksine köyler sakindir.**",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "140-fb-1",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **It was expensive. _____, we bought it.** ("Pahalıydı. Buna rağmen satın aldık.")',
      answer: "Nevertheless",
      acceptedAnswers: ["Nevertheless"],
      explanation:
        "Doğru cevap **Nevertheless**: It was expensive. Nevertheless, we bought it. (zıtlık)",
      speakText: "It was expensive. Nevertheless, we bought it.",
    },
    {
      id: "140-fb-2",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Urban life is noisy. _____, villages are quiet.** ("Şehir hayatı gürültülü. Aksine köyler sakindir.")',
      answer: "Conversely",
      acceptedAnswers: ["Conversely"],
      explanation:
        "Doğru cevap **Conversely**: Urban life is noisy. Conversely, villages are quiet. (karşıt yön)",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "140-tf-1",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"It was expensive. Nevertheless, we bought it." cümlesi ("Pahalıydı. Buna rağmen satın aldık.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **It was expensive. Nevertheless, we bought it.** (zıtlık)",
      speakText: "It was expensive. Nevertheless, we bought it.",
    },
    {
      id: "140-tf-2",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Converse, villages are quiet." cümlesi ("Şehir hayatı gürültülü. Aksine köyler sakindir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Converse** yerine **Conversely** gelmeli: Urban life is noisy. Conversely, villages are quiet.",
    },
    {
      id: "140-tf-3",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Urban life is noisy. Conversely, villages are quiet." cümlesi ("Şehir hayatı gürültülü. Aksine köyler sakindir.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Urban life is noisy. Conversely, villages are quiet.** (karşıt yön)",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
    },
  ],
  exercisesMatching: [
    {
      id: "140-match-1",
      subtopicId: "140-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "Demand rose; hence the price increase.",
          right: "Talep arttı; bu yüzden fiyat yükseldi.",
        },
        {
          left: "It was expensive. Nevertheless, we bought it.",
          right: "Pahalıydı. Buna rağmen satın aldık.",
        },
        {
          left: "Urban life is noisy. Conversely, villages are quiet.",
          right: "Şehir hayatı gürültülü. Aksine köyler sakindir.",
        },
        {
          left: "She is talented. Moreover, she works hard.",
          right: "Yetenekli. Üstelik çok çalışıyor.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "140-cw-1",
      subtopicId: "140-1",
      type: "crossword",
      rows: 4,
      cols: 12,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'Urban life is noisy. _____, villages are quiet. ("Şehir hayatı gürültülü. Aksine köyler sakindir.")',
          answer: "CONVERSELY",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'It was expensive. _____, we bought it. ("Pahalıydı. Buna rağmen satın aldık.")',
          answer: "NEVERTHELESS",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'She is talented. _____, she works hard. ("Yetenekli. Üstelik çok çalışıyor.")',
          answer: "MOREOVER",
          row: 2,
          col: 0,
        },
        {
          number: 4,
          direction: "across",
          text: 'Demand rose; _____ the price increase. ("Talep arttı; bu yüzden fiyat yükseldi.")',
          answer: "HENCE",
          row: 3,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "140-listen-1",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
      answer: "Urban life is noisy. Conversely, villages are quiet.",
      acceptedAnswers: [
        "Urban life is noisy. Conversely, villages are quiet.",
        "Urban life is noisy. Conversely villages are quiet.",
        "Urban life is noisy. Conversely, villages are quiet",
      ],
      explanation:
        'Duyulan cümle: **Urban life is noisy. Conversely, villages are quiet.** ("Şehir hayatı gürültülü. Aksine köyler sakindir.")',
    },
    {
      id: "140-listen-2",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "She is talented. Moreover, she works hard.",
      answer: "She is talented. Moreover, she works hard.",
      acceptedAnswers: [
        "She is talented. Moreover, she works hard.",
        "She is talented. Moreover she works hard.",
        "She is talented. Moreover, she works hard",
        "She's talented. Moreover, she works hard.",
        "She's talented. Moreover she works hard.",
        "She's talented. Moreover, she works hard",
      ],
      explanation:
        'Duyulan cümle: **She is talented. Moreover, she works hard.** ("Yetenekli. Üstelik çok çalışıyor.")',
    },
  ],
  test: [
    {
      id: "test-140-mc-1",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **Urban life is noisy. _____, villages are quiet.** ("Şehir hayatı gürültülü. Aksine köyler sakindir.")',
      options: ["Conversely", "Converse"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **Conversely**: Urban life is noisy. Conversely, villages are quiet. (karşıt yön)",
      speakText: "Urban life is noisy. Conversely, villages are quiet.",
    },
    {
      id: "test-140-mc-2",
      subtopicId: "140-1",
      type: "multiple_choice",
      prompt:
        '"Şehir hayatı gürültülü. Aksine köyler sakindir." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She is talented. Moreover, she works hard.",
        "Urban life is noisy. Conversely, villages are quiet.",
        "Demand rose; hence the price increase.",
        "Urban life is noisy. Converse, villages are quiet.",
      ],
      correctIndex: 1,
      explanation:
        "Doğru cümle: **Urban life is noisy. Conversely, villages are quiet.** (karşıt yön)",
    },
    {
      id: "test-140-fb-1",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Demand rose; _____ the price increase.** ("Talep arttı; bu yüzden fiyat yükseldi.")',
      answer: "hence",
      acceptedAnswers: ["hence"],
      explanation:
        "Doğru cevap **hence**: Demand rose; hence the price increase. (resmî sonuç)",
      speakText: "Demand rose; hence the price increase.",
    },
    {
      id: "test-140-fb-2",
      subtopicId: "140-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **She is talented. _____, she works hard.** ("Yetenekli. Üstelik çok çalışıyor.")',
      answer: "Moreover",
      acceptedAnswers: ["Moreover"],
      explanation:
        "Doğru cevap **Moreover**: She is talented. Moreover, she works hard. (ek argüman)",
      speakText: "She is talented. Moreover, she works hard.",
    },
    {
      id: "test-140-tf-1",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"Demand rose; hence the price increase." cümlesi ("Talep arttı; bu yüzden fiyat yükseldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Demand rose; hence the price increase.** (resmî sonuç)",
      speakText: "Demand rose; hence the price increase.",
    },
    {
      id: "test-140-tf-2",
      subtopicId: "140-1",
      type: "true_false",
      prompt:
        '"She is talented. Moreover, she works hard." cümlesi ("Yetenekli. Üstelik çok çalışıyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **She is talented. Moreover, she works hard.** (ek argüman)",
      speakText: "She is talented. Moreover, she works hard.",
    },
    {
      id: "test-140-listen-1",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "Demand rose; hence the price increase.",
      answer: "Demand rose; hence the price increase.",
      acceptedAnswers: [
        "Demand rose; hence the price increase.",
        "Demand rose hence the price increase.",
        "Demand rose; hence the price increase",
      ],
      explanation:
        'Duyulan cümle: **Demand rose; hence the price increase.** ("Talep arttı; bu yüzden fiyat yükseldi.")',
    },
    {
      id: "test-140-listen-2",
      subtopicId: "140-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "It was expensive. Nevertheless, we bought it.",
      answer: "It was expensive. Nevertheless, we bought it.",
      acceptedAnswers: [
        "It was expensive. Nevertheless, we bought it.",
        "It was expensive. Nevertheless we bought it.",
        "It was expensive. Nevertheless, we bought it",
      ],
      explanation:
        'Duyulan cümle: **It was expensive. Nevertheless, we bought it.** ("Pahalıydı. Buna rağmen satın aldık.")',
    },
  ],
};
