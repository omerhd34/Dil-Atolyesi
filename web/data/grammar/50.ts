import type { TopicContent } from "@/data/grammar/types";

export const topicContent50: TopicContent = {
  topicId: "50",
  level: "A2",
  title: "Hareket Edatları",
  titleEng: "Prepositions of Movement",
  titleEx: "To, Into, Out Of, Across, Through, Along, Over",
  intro:
    "Hareket edatları bir yerden bir yere nasıl gidildiğini gösterir. **\\To\\** hedefi, **\\into\\** içeri girişi, **\\out of\\** dışarı çıkışı anlatır. **\\Across\\** bir yüzeyi karşıya geçmek, **\\through\\** bir şeyin içinden geçmek, **\\along\\** boyunca ilerlemek, **\\over\\** ise üzerinden aşmaktır: **\\walk across the street\\**, **\\drive through the tunnel\\**. Yol tariflerinde bu kelimeler sürekli karşına çıkar.",
  testIntro:
    "Bu test, **Hareket Edatları** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "50-1",
        title: "Hareket Edatları",
        titleEn: "Prepositions of Movement",
        paragraphs: [
          "**\\To\\** genel yön: **\\go to school\\**. **\\Into\\** içeri girme; **\\out of\\** dışarı çıkma.",
          "**\\Across\\** karşıdan karşıya; **\\through\\** bir şeyin içinden geçme; **\\along\\** boyunca; **\\over\\** üzerinden.",
          "Edat + isim; hareket fiili (**\\go\\**, **\\walk\\**, **\\run\\**) ile birlikte kullanılır.",
          "Evden okula gidişini tek paragrafta en az dört farklı hareket edatıyla anlat.",
        ],
        examplesTitle: "Movement prepositions",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "She walked \\into\\ the room.",
            tr: "Odaya girdi.",
            note: "into",
          },
          {
            en: "He ran \\out of\\ the house.",
            tr: "Evden koşarak çıktı.",
            note: "out of",
          },
          {
            en: "We swam \\across\\ the river.",
            tr: "Nehrin karşısına yüzdük.",
            note: "across",
          },
          {
            en: "They drove \\through\\ the tunnel.",
            tr: "Tünelden geçtiler.",
            note: "through",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "50-mc-1",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **They drove _____ the tunnel.** ("Tünelden geçtiler.")',
      options: ["through", "across", "past", "along"],
      correctIndex: 0,
      explanation:
        "Doğru cevap **through**: They drove through the tunnel. (through)",
      speakText: "They drove through the tunnel.",
    },
    {
      id: "50-mc-2",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"He ran out of the house." ifadesinin Türkçesi hangisidir?',
      options: [
        "Odaya girdi.",
        "Evden koşarak çıktı.",
        "Nehrin karşısına yüzdük.",
        "Tünelden geçtiler.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Evden koşarak çıktı.**",
      speakText: "He ran out of the house.",
    },
    {
      id: "50-mc-3",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"She walked into the room." ifadesinin Türkçesi hangisidir?',
      options: [
        "Tünelden geçtiler.",
        "Nehrin karşısına yüzdük.",
        "Evden koşarak çıktı.",
        "Odaya girdi.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Odaya girdi.**",
      speakText: "She walked into the room.",
    },
    {
      id: "50-mc-4",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"We swam across the river." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nehrin karşısına yüzdük.",
        "Tünelden geçtiler.",
        "Evden koşarak çıktı.",
        "Odaya girdi.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Nehrin karşısına yüzdük.**",
      speakText: "We swam across the river.",
    },
    {
      id: "50-mc-5",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Tünelden geçtiler." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "They drove across the tunnel.",
        "He ran out of the house.",
        "They drove through the tunnel.",
        "They drove along the tunnel.",
      ],
      correctIndex: 2,
      explanation: "Doğru cümle: **They drove through the tunnel.** (through)",
    },
    {
      id: "50-mc-6",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        '"Nehrin karşısına yüzdük." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "We swam along the river.",
        "We swam through the river.",
        "He ran out of the house.",
        "We swam across the river.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **We swam across the river.** (across)",
    },
    {
      id: "50-mc-7",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        '"They drove through the tunnel." ifadesinin Türkçesi hangisidir?',
      options: [
        "Nehrin karşısına yüzdük.",
        "Odaya girdi.",
        "Evden koşarak çıktı.",
        "Tünelden geçtiler.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Tünelden geçtiler.**",
      speakText: "They drove through the tunnel.",
    },
    {
      id: "50-mc-8",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We swam _____ the river.** ("Nehrin karşısına yüzdük.")',
      options: ["into", "through", "across", "along"],
      correctIndex: 2,
      explanation: "Doğru cevap **across**: We swam across the river. (across)",
      speakText: "We swam across the river.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "50-fb-1",
      subtopicId: "50-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He ran _____ the house.** ("Evden koşarak çıktı.")',
      answer: "out of",
      acceptedAnswers: ["out of"],
      explanation: "Doğru cevap **out of**: He ran out of the house. (out of)",
      speakText: "He ran out of the house.",
    },
    {
      id: "50-fb-2",
      subtopicId: "50-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **She walked _____ the room.** ("Odaya girdi.")',
      answer: "into",
      acceptedAnswers: ["into"],
      explanation: "Doğru cevap **into**: She walked into the room. (into)",
      speakText: "She walked into the room.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "50-tf-1",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"They drove across the tunnel." cümlesi ("Tünelden geçtiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **across** yerine **through** gelmeli: They drove through the tunnel.",
    },
    {
      id: "50-tf-2",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"They drove through the tunnel." cümlesi ("Tünelden geçtiler.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **They drove through the tunnel.** (through)",
      speakText: "They drove through the tunnel.",
    },
    {
      id: "50-tf-3",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"We swam through the river." cümlesi ("Nehrin karşısına yüzdük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **through** yerine **across** gelmeli: We swam across the river.",
    },
    {
      id: "50-tf-4",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"We swam across the river." cümlesi ("Nehrin karşısına yüzdük.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We swam across the river.** (across)",
      speakText: "We swam across the river.",
    },
    {
      id: "50-tf-5",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"She walked out of the room." cümlesi ("Odaya girdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **out of** yerine **into** gelmeli: She walked into the room.",
    },
    {
      id: "50-tf-6",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"He ran out of the house." cümlesi ("Evden koşarak çıktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **He ran out of the house.** (out of)",
      speakText: "He ran out of the house.",
    },
  ],
  exercisesMatching: [
    {
      id: "50-match-1",
      subtopicId: "50-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He ran out of the house.",
          right: "Evden koşarak çıktı.",
        },
        {
          left: "They drove through the tunnel.",
          right: "Tünelden geçtiler.",
        },
        {
          left: "She walked into the room.",
          right: "Odaya girdi.",
        },
        {
          left: "We swam across the river.",
          right: "Nehrin karşısına yüzdük.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "50-cw-1",
      subtopicId: "50-1",
      type: "crossword",
      rows: 3,
      cols: 7,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'She walked _____ the room. ("Odaya girdi.")',
          answer: "INTO",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'They drove _____ the tunnel. ("Tünelden geçtiler.")',
          answer: "THROUGH",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'We swam _____ the river. ("Nehrin karşısına yüzdük.")',
          answer: "ACROSS",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "50-listen-1",
      subtopicId: "50-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "We swam across the river.",
      answer: "We swam across the river.",
      acceptedAnswers: [
        "We swam across the river.",
        "We swam across the river",
      ],
      explanation:
        'Duyulan cümle: **We swam across the river.** ("Nehrin karşısına yüzdük.")',
    },
    {
      id: "50-listen-2",
      subtopicId: "50-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "She walked into the room.",
      answer: "She walked into the room.",
      acceptedAnswers: [
        "She walked into the room.",
        "She walked into the room",
      ],
      explanation:
        'Duyulan cümle: **She walked into the room.** ("Odaya girdi.")',
    },
  ],
  test: [
    {
      id: "test-50-mc-1",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He ran _____ the house.** ("Evden koşarak çıktı.")',
      options: ["off", "onto", "into", "out of"],
      correctIndex: 3,
      explanation: "Doğru cevap **out of**: He ran out of the house. (out of)",
      speakText: "He ran out of the house.",
    },
    {
      id: "test-50-mc-2",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Odaya girdi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "She walked onto the room.",
        "She walked into the room.",
        "She walked out of the room.",
        "He ran out of the house.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **She walked into the room.** (into)",
    },
    {
      id: "test-50-mc-3",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **She walked _____ the room.** ("Odaya girdi.")',
      options: ["into", "out of", "at", "onto"],
      correctIndex: 0,
      explanation: "Doğru cevap **into**: She walked into the room. (into)",
      speakText: "She walked into the room.",
    },
    {
      id: "test-50-mc-4",
      subtopicId: "50-1",
      type: "multiple_choice",
      prompt: '"Evden koşarak çıktı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He ran out of the house.",
        "He ran into the house.",
        "He ran onto the house.",
        "We swam across the river.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **He ran out of the house.** (out of)",
    },
    {
      id: "test-50-fb-1",
      subtopicId: "50-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We swam _____ the river.** ("Nehrin karşısına yüzdük.")',
      answer: "across",
      acceptedAnswers: ["across"],
      explanation: "Doğru cevap **across**: We swam across the river. (across)",
      speakText: "We swam across the river.",
    },
    {
      id: "test-50-fb-2",
      subtopicId: "50-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **They drove _____ the tunnel.** ("Tünelden geçtiler.")',
      answer: "through",
      acceptedAnswers: ["through"],
      explanation:
        "Doğru cevap **through**: They drove through the tunnel. (through)",
      speakText: "They drove through the tunnel.",
    },
    {
      id: "test-50-tf-1",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"He ran into the house." cümlesi ("Evden koşarak çıktı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **into** yerine **out of** gelmeli: He ran out of the house.",
    },
    {
      id: "test-50-tf-2",
      subtopicId: "50-1",
      type: "true_false",
      prompt:
        '"She walked into the room." cümlesi ("Odaya girdi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **She walked into the room.** (into)",
      speakText: "She walked into the room.",
    },
    {
      id: "test-50-listen-1",
      subtopicId: "50-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "They drove through the tunnel.",
      answer: "They drove through the tunnel.",
      acceptedAnswers: [
        "They drove through the tunnel.",
        "They drove through the tunnel",
      ],
      explanation:
        'Duyulan cümle: **They drove through the tunnel.** ("Tünelden geçtiler.")',
    },
    {
      id: "test-50-listen-2",
      subtopicId: "50-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "He ran out of the house.",
      answer: "He ran out of the house.",
      acceptedAnswers: ["He ran out of the house.", "He ran out of the house"],
      explanation:
        'Duyulan cümle: **He ran out of the house.** ("Evden koşarak çıktı.")',
    },
  ],
};
