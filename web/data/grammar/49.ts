import type { TopicContent } from "@/data/grammar/types";

export const topicContent49: TopicContent = {
  topicId: "49",
  level: "A2",
  title: "İleri Miktar Belirteçleri",
  titleEng: "Advanced Quantity Specifiers",
  titleEx: "A Few, Few, A Little, Little, Too Much, Too Many, Enough",
  intro:
    "Küçük bir **\\a\\** anlamı tersine çevirebilir. **\\A few\\** ve **\\a little\\** «az ama yeterli», **\\few\\** ve **\\little\\** ise «yok denecek kadar az» demektir: **\\I have a few friends\\** olumlu, **\\I have few friends\\** üzgün bir cümledir. **\\Few\\** ailesi sayılabilen, **\\little\\** ailesi sayılamayan isimlerle kullanılır. **\\Too many\\** ve **\\too much\\** fazlalığı, **\\enough\\** ise yeterli miktarı anlatır.",
  testIntro:
    "Bu test, **İleri Miktar Belirteçleri** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **10 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (2) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "49-1",
        title: "İleri Miktar Belirteçleri",
        titleEn: "Advanced Quantity Specifiers",
        paragraphs: [
          "**\\A few\\** + çoğul sayılabilir = «biraz, yeterli kadar»; **\\few\\** = «çok az, yetersiz». **\\A little\\** + sayılamayan; **\\little\\** «çok az».",
          "**\\Too many\\** + çoğul; **\\too much\\** + sayılamayan: **\\too much sugar\\**.",
          "**\\Enough\\** yeterlilik: **\\enough friends\\**, **\\enough water\\**.",
          "Buzdolabı veya harcama listenden **a few / a little / too much** ile üç cümle kur.",
        ],
        examplesTitle: "Quantity",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "I have \\a few\\ friends here.",
            tr: "Burada birkaç arkadaşım var.",
            note: "a few",
          },
          {
            en: "There is \\little\\ time left.",
            tr: "Çok az zaman kaldı.",
            note: "little",
          },
          {
            en: "\\Too many\\ people came.",
            tr: "Fazla insan geldi.",
            note: "too many",
          },
          {
            en: "We need \\enough\\ chairs.",
            tr: "Yeterli sandalye lazım.",
            note: "enough",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "49-mc-1",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt: '"I have a few friends here." ifadesinin Türkçesi hangisidir?',
      options: [
        "Fazla insan geldi.",
        "Yeterli sandalye lazım.",
        "Burada birkaç arkadaşım var.",
        "Çok az zaman kaldı.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Burada birkaç arkadaşım var.**",
      speakText: "I have a few friends here.",
    },
    {
      id: "49-mc-2",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt: '"There is little time left." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada birkaç arkadaşım var.",
        "Fazla insan geldi.",
        "Çok az zaman kaldı.",
        "Yeterli sandalye lazım.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Çok az zaman kaldı.**",
      speakText: "There is little time left.",
    },
    {
      id: "49-mc-3",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **We need _____ chairs.** ("Yeterli sandalye lazım.")',
      options: ["enough", "too"],
      correctIndex: 0,
      explanation: "Doğru cevap **enough**: We need enough chairs. (enough)",
      speakText: "We need enough chairs.",
    },
    {
      id: "49-mc-4",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **_____ people came.** ("Fazla insan geldi.")',
      options: ["Too much", "Enough many", "Too many"],
      correctIndex: 2,
      explanation: "Doğru cevap **Too many**: Too many people came. (too many)",
      speakText: "Too many people came.",
    },
    {
      id: "49-mc-5",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt: '"Çok az zaman kaldı." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "There is few time left.",
        "There is little time left.",
        "Too many people came.",
        "I have a few friends here.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **There is little time left.** (little)",
    },
    {
      id: "49-mc-6",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt:
        '"Yeterli sandalye lazım." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Too many people came.",
        "We need enough chairs.",
        "I have a few friends here.",
        "We need too chairs.",
      ],
      correctIndex: 1,
      explanation: "Doğru cümle: **We need enough chairs.** (enough)",
    },
    {
      id: "49-mc-7",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt: '"We need enough chairs." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada birkaç arkadaşım var.",
        "Çok az zaman kaldı.",
        "Fazla insan geldi.",
        "Yeterli sandalye lazım.",
      ],
      correctIndex: 3,
      explanation: "Doğru çeviri: **Yeterli sandalye lazım.**",
      speakText: "We need enough chairs.",
    },
    {
      id: "49-mc-8",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt: '"Too many people came." ifadesinin Türkçesi hangisidir?',
      options: [
        "Burada birkaç arkadaşım var.",
        "Fazla insan geldi.",
        "Çok az zaman kaldı.",
        "Yeterli sandalye lazım.",
      ],
      correctIndex: 1,
      explanation: "Doğru çeviri: **Fazla insan geldi.**",
      speakText: "Too many people came.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "49-fb-1",
      subtopicId: "49-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **We need _____ chairs.** ("Yeterli sandalye lazım.")',
      answer: "enough",
      acceptedAnswers: ["enough"],
      explanation: "Doğru cevap **enough**: We need enough chairs. (enough)",
      speakText: "We need enough chairs.",
    },
    {
      id: "49-fb-2",
      subtopicId: "49-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I have _____ friends here.** ("Burada birkaç arkadaşım var.")',
      answer: "a few",
      acceptedAnswers: ["a few"],
      explanation: "Doğru cevap **a few**: I have a few friends here. (a few)",
      speakText: "I have a few friends here.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "49-tf-1",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"There is few time left." cümlesi ("Çok az zaman kaldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **few** yerine **little** gelmeli: There is little time left.",
    },
    {
      id: "49-tf-2",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"We need too chairs." cümlesi ("Yeterli sandalye lazım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **too** yerine **enough** gelmeli: We need enough chairs.",
    },
    {
      id: "49-tf-3",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"I have a little friends here." cümlesi ("Burada birkaç arkadaşım var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **a little** yerine **a few** gelmeli: I have a few friends here.",
    },
    {
      id: "49-tf-4",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"Too much people came." cümlesi ("Fazla insan geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **Too much** yerine **Too many** gelmeli: Too many people came.",
    },
    {
      id: "49-tf-5",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"Too many people came." cümlesi ("Fazla insan geldi.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **Too many people came.** (too many)",
      speakText: "Too many people came.",
    },
    {
      id: "49-tf-6",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"There is little time left." cümlesi ("Çok az zaman kaldı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **There is little time left.** (little)",
      speakText: "There is little time left.",
    },
  ],
  exercisesMatching: [
    {
      id: "49-match-1",
      subtopicId: "49-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There is little time left.",
          right: "Çok az zaman kaldı.",
        },
        {
          left: "I have a few friends here.",
          right: "Burada birkaç arkadaşım var.",
        },
        {
          left: "Too many people came.",
          right: "Fazla insan geldi.",
        },
        {
          left: "We need enough chairs.",
          right: "Yeterli sandalye lazım.",
        },
      ],
    },
  ],
  exercisesCrossword: [],
  exercisesListening: [
    {
      id: "49-listen-1",
      subtopicId: "49-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "I have a few friends here.",
      answer: "I have a few friends here.",
      acceptedAnswers: [
        "I have a few friends here.",
        "I have a few friends here",
        "I've a few friends here.",
        "I've a few friends here",
      ],
      explanation:
        'Duyulan cümle: **I have a few friends here.** ("Burada birkaç arkadaşım var.")',
    },
    {
      id: "49-listen-2",
      subtopicId: "49-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "There is little time left.",
      answer: "There is little time left.",
      acceptedAnswers: [
        "There is little time left.",
        "There is little time left",
      ],
      explanation:
        'Duyulan cümle: **There is little time left.** ("Çok az zaman kaldı.")',
    },
  ],
  test: [
    {
      id: "test-49-mc-1",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt:
        '"Burada birkaç arkadaşım var." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I have a few friends here.",
        "Too many people came.",
        "I have a little friends here.",
        "I have an few friends here.",
      ],
      correctIndex: 0,
      explanation: "Doğru cümle: **I have a few friends here.** (a few)",
    },
    {
      id: "test-49-mc-2",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt: '"Fazla insan geldi." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "Too much people came.",
        "Enough many people came.",
        "We need enough chairs.",
        "Too many people came.",
      ],
      correctIndex: 3,
      explanation: "Doğru cümle: **Too many people came.** (too many)",
    },
    {
      id: "test-49-mc-3",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I have _____ friends here.** ("Burada birkaç arkadaşım var.")',
      options: ["a little", "a few", "an few"],
      correctIndex: 1,
      explanation: "Doğru cevap **a few**: I have a few friends here. (a few)",
      speakText: "I have a few friends here.",
    },
    {
      id: "test-49-mc-4",
      subtopicId: "49-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **There is _____ time left.** ("Çok az zaman kaldı.")',
      options: ["few", "little"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **little**: There is little time left. (little)",
      speakText: "There is little time left.",
    },
    {
      id: "test-49-fb-1",
      subtopicId: "49-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **There is _____ time left.** ("Çok az zaman kaldı.")',
      answer: "little",
      acceptedAnswers: ["little"],
      explanation:
        "Doğru cevap **little**: There is little time left. (little)",
      speakText: "There is little time left.",
    },
    {
      id: "test-49-fb-2",
      subtopicId: "49-1",
      type: "fill_blank",
      prompt: 'Boşluğu doldur: **_____ people came.** ("Fazla insan geldi.")',
      answer: "Too many",
      acceptedAnswers: ["Too many"],
      explanation: "Doğru cevap **Too many**: Too many people came. (too many)",
      speakText: "Too many people came.",
    },
    {
      id: "test-49-tf-1",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"We need enough chairs." cümlesi ("Yeterli sandalye lazım.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **We need enough chairs.** (enough)",
      speakText: "We need enough chairs.",
    },
    {
      id: "test-49-tf-2",
      subtopicId: "49-1",
      type: "true_false",
      prompt:
        '"I have a few friends here." cümlesi ("Burada birkaç arkadaşım var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation: "Doğru: **I have a few friends here.** (a few)",
      speakText: "I have a few friends here.",
    },
    {
      id: "test-49-listen-1",
      subtopicId: "49-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Too many people came.",
      answer: "Too many people came.",
      acceptedAnswers: ["Too many people came.", "Too many people came"],
      explanation:
        'Duyulan cümle: **Too many people came.** ("Fazla insan geldi.")',
    },
    {
      id: "test-49-listen-2",
      subtopicId: "49-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "We need enough chairs.",
      answer: "We need enough chairs.",
      acceptedAnswers: ["We need enough chairs.", "We need enough chairs"],
      explanation:
        'Duyulan cümle: **We need enough chairs.** ("Yeterli sandalye lazım.")',
    },
  ],
};
